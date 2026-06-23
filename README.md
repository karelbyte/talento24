# Registro de Usuarios

App fullstack para registrar y consultar usuarios. Hecha con React + FastAPI + PostgreSQL, todo dockerizado.

## Stack

- Frontend: React 18, TypeScript, Vite, Tailwind CSS, Zustand
- Backend: Python 3.12, FastAPI, SQLAlchemy, Pydantic
- BD: PostgreSQL 16
- Docker Compose para levantar todo junto

## Como levantar el proyecto

Necesitas tener Docker y Docker Compose instalados.

```bash
# Clonar el repo
git clone <url-del-repo>
cd user-registry

# Crear archivo de entorno
cp .env.example .env

# Levantar todo
docker compose up --build
```

Una vez que termine de buildear:

- Frontend: http://localhost:5173
- Backend/API: http://localhost:8000
- Swagger: http://localhost:8000/docs

## Que hace

- Formulario para registrar usuarios (nombre, email, edad, país)
- Listado con búsqueda por nombre/email y filtro por país
- Eliminar usuarios con confirmación
- Validaciones tanto en frontend como en backend
- El email es único, no se puede repetir

## API

```
GET    /health       → verificar que el backend está vivo
POST   /users/       → crear usuario
GET    /users/       → listar usuarios (acepta query params: search, country)
DELETE /users/{id}   → eliminar usuario
```

## Variables de entorno

Están en `.env.example`. Las principales:

- `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DB` → config de la BD
- `VITE_API_URL` → URL del backend que usa el frontend (por defecto http://localhost:8000)

## Notas

- Las tablas se crean solas al arrancar el backend (SQLAlchemy se encarga)
- El frontend tiene hot reload montando el volumen de `src/`
- El backend también tiene reload con uvicorn en modo dev
- Se usa `uv` como gestor de paquetes en el backend (más rápido que pip)

## Tests

**Backend (PyTest):**
```bash
cd backend
uv pip install --system .[test]
pytest
```

**Frontend (Vitest):**
```bash
cd frontend
npm install
npm test
```

## Postman

Hay una colección en `postman_collection.json` lista para importar en Postman o Thunder Client.
