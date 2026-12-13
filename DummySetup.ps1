$ErrorActionPreference = 'Stop'

function Invoke-Checked {
    param([string]$Command, [string[]]$Arguments)

    & $Command @Arguments
    if ($LASTEXITCODE -ne 0) {
        throw "$Command ist mit Exitcode $LASTEXITCODE fehlgeschlagen."
    }
}

$previousPassword = $env:POSTGRES_PASSWORD
$previousConnection = $env:ConnectionStrings__Postgres
$servers = @()
Push-Location $PSScriptRoot

try {
    $env:POSTGRES_PASSWORD = 'atmina-dummy-local'
    $env:ConnectionStrings__Postgres = "Host=127.0.0.1;Port=5432;Database=atmina;Username=atmina;Password=$env:POSTGRES_PASSWORD"

    Invoke-Checked 'docker' @('compose', '-p', 'atmina-dummy', 'up', '-d', 'db')

    $databaseReady = $false
    for ($attempt = 0; $attempt -lt 30; $attempt++) {
        docker compose -p atmina-dummy exec -T db pg_isready -q -h 127.0.0.1 -U atmina -d atmina
        if ($LASTEXITCODE -eq 0) {
            $databaseReady = $true
            break
        }
        Start-Sleep -Seconds 1
    }
    if (-not $databaseReady) {
        throw 'PostgreSQL ist nicht bereit. Logs: docker logs atmina-dummy-db-1'
    }

    Invoke-Checked 'dotnet' @('tool', 'restore')
    Invoke-Checked 'dotnet' @('ef', 'database', 'update', '--project', 'backend')
    Invoke-Checked 'npm.cmd' @('--prefix', 'frontend', 'ci')

    $servers += Start-Process -FilePath 'dotnet.exe' -ArgumentList 'run --project backend --launch-profile http' -NoNewWindow -PassThru
    $servers += Start-Process -FilePath $env:ComSpec -ArgumentList '/d /c npm.cmd --prefix frontend run dev' -NoNewWindow -PassThru

    while ($true) {
        foreach ($server in $servers) {
            if ($server.HasExited) {
                if ($server.ExitCode -ne 0) {
                    throw "Serverprozess $($server.Id) ist mit Exitcode $($server.ExitCode) beendet worden."
                }
                return
            }
        }
        Start-Sleep -Milliseconds 500
    }
}
finally {
    foreach ($server in $servers) {
        if (-not $server.HasExited) {
            taskkill.exe /PID $server.Id /T /F | Out-Null
        }
    }
    $env:POSTGRES_PASSWORD = $previousPassword
    $env:ConnectionStrings__Postgres = $previousConnection
    Pop-Location
}
