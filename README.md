# System redystrybucji nadwyżek żywności

Projekt aplikacji wspierającej dobową redystrybucję żywności między lokalami gastronomicznymi i organizacjami pomocowymi.

## Struktura

- `backend/` — API w FastAPI; otwieraj ten folder w PyCharmie.
- `frontend/` — interfejs React + Vite; otwieraj ten folder w VS Code.
- `docker-compose.yml` — lokalna baza PostgreSQL.
- `.venv/` — istniejące środowisko Pythona w katalogu głównym; zachowane z dotychczasowego projektu.

## Wymagania lokalne

- Docker Desktop z Docker Compose
- Python 3.11 lub nowszy
- Node.js 22.12 lub nowszy

## Uruchomienie bazy danych

Skopiuj `.env.example` do `.env`, a następnie z katalogu głównego uruchom:

```powershell
docker compose up -d db
```

Baza będzie dostępna lokalnie pod `localhost:5432`. Dane pozostają w wolumenie Dockera `postgres_data`.

## Uruchomienie backendu

Jeśli klonujesz projekt po raz pierwszy, z katalogu głównego utwórz środowisko:

```powershell
py -3.12 -m venv .venv
```

W PyCharmie ustaw interpreter na `.venv\Scripts\python.exe` z katalogu głównego. Następnie, z katalogu `backend/`, zainstaluj zależności:

```powershell
..\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Polecenie wykonaj z katalogu `backend/`. Następnie uruchom API:

```powershell
..\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

Dokumentacja API: <http://127.0.0.1:8000/docs>

Kontrola połączenia z bazą: <http://127.0.0.1:8000/api/health/database>

## Uruchomienie frontendu

W VS Code otwórz folder `frontend/`, a następnie w terminalu zainstaluj dokładne wersje z pliku blokady:

```powershell
npm ci
npm run dev
```

Aplikacja będzie dostępna pod <http://127.0.0.1:5173>. Szkielet sprawdza połączenie z API pod `http://127.0.0.1:8000/api/health`.

## Zatrzymanie bazy

```powershell
docker compose down
```

Aby usunąć również dane bazy, używa się `docker compose down -v`; tej komendy nie należy uruchamiać, jeśli chcesz zachować lokalne dane.
