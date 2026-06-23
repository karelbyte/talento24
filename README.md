# User Registry

Fullstack application for user registration and listing.

## Tech Stack

- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS
- **Backend:** Python 3.12 + FastAPI + SQLAlchemy
- **Database:** PostgreSQL 16
- **Infrastructure:** Docker + Docker Compose

## Project Structure

```
├── backend/              # FastAPI application
│   ├── app/
│   │   ├── main.py       # Entry point
│   │   ├── config.py     # Settings (env vars)
│   │   └── database.py   # SQLAlchemy setup
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/             # React application
│   ├── src/
│   │   ├── main.tsx      # Entry point
│   │   ├── App.tsx       # Root component
│   │   └── index.css     # Tailwind directives
│   ├── Dockerfile
│   └── package.json
├── docker/
│   └── db/
│       └── init.sql      # DB initialization
├── docker-compose.yml
├── .env.example
└── .gitignore
```

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd user-registry
```

2. Create the environment file:

```bash
cp .env.example .env
```

3. Start all services:

```bash
docker compose up --build
```

### Access

| Service  | URL                     |
|----------|-------------------------|
| Frontend | http://localhost:5173    |
| Backend  | http://localhost:8000    |
| API Docs | http://localhost:8000/docs |
| Health   | http://localhost:8000/health |

## Environment Variables

| Variable          | Description              | Default         |
|-------------------|--------------------------|-----------------|
| POSTGRES_USER     | Database user            | app_user        |
| POSTGRES_PASSWORD | Database password        | app_password    |
| POSTGRES_DB       | Database name            | user_registry   |
| BACKEND_PORT      | Backend exposed port     | 8000            |
| FRONTEND_PORT     | Frontend exposed port    | 5173            |
| VITE_API_URL      | API URL for frontend     | http://localhost:8000 |
