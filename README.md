# Registro de Usuarios

Aplicación fullstack para el registro y consulta de usuarios.

## Stack Tecnológico

- **Frontend:** React 18 + TypeScript + Vite + Tailwind CSS + Zustand
- **Backend:** Python 3.12 + FastAPI + SQLAlchemy + Pydantic + uv
- **Base de datos:** PostgreSQL 16
- **Infraestructura:** Docker + Docker Compose

## Estructura del Proyecto

```
├── backend/              # Aplicación FastAPI
│   ├── app/
│   │   ├── main.py       # Punto de entrada, CORS, registro de routers
│   │   ├── config.py     # Configuración (pydantic-settings)
│   │   ├── database.py   # Motor y sesión SQLAlchemy
│   │   ├── models/       # Modelos ORM
│   │   ├── schemas/      # Schemas Pydantic (request/response)
│   │   └── routers/      # Endpoints de la API
│   ├── Dockerfile
│   └── pyproject.toml
├── frontend/             # Aplicación React
│   ├── src/
│   │   ├── main.tsx      # Punto de entrada
│   │   ├── App.tsx       # Componente raíz (layout)
│   │   ├── index.css     # Directivas Tailwind
│   │   ├── components/   # Componentes UI (UserForm, UserList, ConfirmModal)
│   │   ├── store/        # Estado global (Zustand)
│   │   ├── services/     # Capa de comunicación con la API
│   │   └── types/        # Interfaces TypeScript
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .env.example
└── .gitignore
```

## Funcionalidades

- Registro de usuarios con formulario validado (nombre, email, edad, país)
- Listado de usuarios con búsqueda por nombre/email y filtro por país
- Eliminación de usuarios con modal de confirmación
- Validación de email único
- Estado global con Zustand
- Documentación API auto-generada (Swagger UI)
- Empty state cuando no hay usuarios registrados

## Inicio Rápido

### Requisitos previos

- Docker
- Docker Compose

### Instalación

1. Clonar el repositorio:

```bash
git clone <url-del-repositorio>
cd user-registry
```

2. Crear el archivo de entorno:

```bash
cp .env.example .env
```

3. Levantar los servicios:

```bash
docker compose up --build
```

### Accesos

| Servicio       | URL                          |
|----------------|------------------------------|
| Frontend       | http://localhost:5173         |
| Backend        | http://localhost:8000         |
| Documentación  | http://localhost:8000/docs    |
| Health Check   | http://localhost:8000/health  |

## Endpoints de la API

| Método | Ruta         | Descripción                              |
|--------|-------------|------------------------------------------|
| GET    | /health     | Verificación de estado                   |
| POST   | /users/     | Registrar un nuevo usuario               |
| GET    | /users/     | Listar usuarios (query: search, country) |
| DELETE | /users/{id} | Eliminar un usuario                      |

## Variables de Entorno

| Variable          | Descripción                | Valor por defecto       |
|-------------------|----------------------------|-------------------------|
| POSTGRES_USER     | Usuario de la base de datos| app_user                |
| POSTGRES_PASSWORD | Contraseña de la BD        | app_password            |
| POSTGRES_DB       | Nombre de la BD            | user_registry           |
| BACKEND_PORT      | Puerto expuesto del backend| 8000                    |
| FRONTEND_PORT     | Puerto expuesto del frontend| 5173                   |
| VITE_API_URL      | URL de la API para el frontend | http://localhost:8000|
