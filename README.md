# React + FastAPI + PostgreSQL Docker Boilerplate

A full-stack application boilerplate with React frontend, FastAPI backend, and PostgreSQL database, all orchestrated with Docker Compose.

## Prerequisites

- Docker
- Docker Compose

## Quick Start

### Run All Services Together

```bash
docker-compose up --build
```

### Run Services Separately

Run only the database:
```bash
docker-compose up db
```

Run only the backend:
```bash
docker-compose up backend
```

Run only the frontend:
```bash
docker-compose up frontend
```

Run specific services together:
```bash
docker-compose up db backend
```

### Access Points
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- PostgreSQL: localhost:5432

## Project Structure

```
.
├── docker-compose.yml
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── public/
│   └── src/
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── main.py
│   ├── database.py
│   └── models.py
└── README.md
```

## Services

### Frontend (React)
- Port: 3000
- Hot reload enabled with volume mounting

### Backend (FastAPI)
- Port: 8000
- Auto-reload enabled
- API documentation at /docs

### Database (PostgreSQL)
- Port: 5432
- User: postgres
- Password: postgres
- Database: appdb

## Development

### Stop Services

Stop all services:
```bash
docker-compose down
```

Stop specific service:
```bash
docker-compose stop frontend
docker-compose stop backend
docker-compose stop db
```

### Rebuild Services

Rebuild all:
```bash
docker-compose up --build
```

Rebuild specific service:
```bash
docker-compose up --build frontend
docker-compose up --build backend
```

### View Logs

All services:
```bash
docker-compose logs -f
```

Specific service:
```bash
docker-compose logs -f frontend
docker-compose logs -f backend
docker-compose logs -f db
```

### Restart Services

Restart specific service:
```bash
docker-compose restart frontend
docker-compose restart backend
docker-compose restart db
```

## API Endpoints

- GET `/api/health` - Health check
- GET `/api/items` - Get all items
- POST `/api/items?name=<item_name>` - Create new item
