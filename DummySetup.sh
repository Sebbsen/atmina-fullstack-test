#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")"

export POSTGRES_PASSWORD=atmina-dummy-local
export ConnectionStrings__Postgres="Host=127.0.0.1;Port=5432;Database=atmina;Username=atmina;Password=$POSTGRES_PASSWORD"

compose=(docker compose --project-name atmina-dummy)
"${compose[@]}" up -d db

for ((attempt = 0; attempt < 30; attempt++)); do
  if "${compose[@]}" exec -T db pg_isready -h 127.0.0.1 -U atmina -d atmina >/dev/null 2>&1; then
    break
  fi
  sleep 1
done
if ((attempt == 30)); then
  echo "PostgreSQL ist nicht bereit. Logs: docker logs atmina-dummy-db-1" >&2
  exit 1
fi

dotnet tool restore
dotnet restore backend/backend.csproj
dotnet ef database update --project backend
npm --prefix frontend ci

# Give each server its own process group so its child processes stop too.
set -m
backend_pid=
frontend_pid=
cleanup() {
  for pid in "$backend_pid" "$frontend_pid"; do
    if [[ -n "$pid" ]]; then
      kill -TERM -- "-$pid" 2>/dev/null || true
    fi
  done
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

dotnet run --project backend --launch-profile http &
backend_pid=$!
npm --prefix frontend run dev &
frontend_pid=$!

while kill -0 "$backend_pid" 2>/dev/null && kill -0 "$frontend_pid" 2>/dev/null; do
  sleep 1
done
if kill -0 "$backend_pid" 2>/dev/null; then
  wait "$frontend_pid"
else
  wait "$backend_pid"
fi
