# Atmina Fullstack

Voraussetzungen sind Node.js 24 mit npm, das .NET 11 SDK und Docker Compose.

## macOS

```sh
bash DummySetup.sh
```

## Windows (PowerShell)

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\DummySetup.ps1
```

Die Befehle im Projektordner ausführen.

[App öffnen](http://localhost:5173). Das Skript verwendet eine eigene lokale PostgreSQL-Datenbank mit Dummy-Passwort. Port 5432 muss frei sein.

Strg+C stoppt Frontend und Backend. Die Datenbank lässt sich mit `docker stop atmina-dummy-db-1` stoppen.

## Manuell starten

Im Projektordner eine `.env` mit `POSTGRES_PASSWORD=mein-lokales-passwort` anlegen oder das vorhandene Passwort verwenden. Im Verbindungsstring dasselbe Passwort eintragen.

```sh
docker compose up -d db
dotnet user-secrets set --project backend "ConnectionStrings:Postgres" "Host=localhost;Port=5432;Database=atmina;Username=atmina;Password=mein-lokales-passwort"
dotnet tool restore
dotnet ef database update --project backend
dotnet run --project backend --launch-profile http
```

In einem zweiten Terminal vom Projektordner aus:

```sh
cd frontend
npm ci
npm run dev
```

[App öffnen](http://localhost:5173)
