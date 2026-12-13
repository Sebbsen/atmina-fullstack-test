## wichtigsten Entscheidungen:

- .Net identity für auth benutzt
  - bringt vieles um das ich mich nicht kümmern muss
- Login per Cookie, eigener Register-Endpunkt fürs Namensfeld
  - .Net identity hatte keinen Namesfeld
- Postgres lokal mit Docker Compose, Migrationen mit EF Core
- Vite fürs Frontend gewählt
  - Setup super einfach & schnell
  - genrell sehr schnell, auch bei Hotreload etc.
- Frontend ruft das Backend lokal über den Vite-Proxy auf
  - Vereinfacht die Abfragen

## was ich anders machen würde:

- bessere git Commits, direkt nach Thema aufteilen
- Agent Workflow nicht optimal
  - Codex App neben dem Projekt offen
  - Integration in VS Code hatte nicht geklappt
  - klarer sagen, wann der Agent nur erklären soll
- besser kommentieren und dokumentieren
- ggf. Tests einbauen
