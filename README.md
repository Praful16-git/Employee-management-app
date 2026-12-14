# Employee Management Application

A sample three-tier application for a DevOps implementation and learning project.

## Architecture

- **Presentation tier:** React + Vite frontend
- **Application tier:** Node.js + Express REST API
- **Data tier:** PostgreSQL database

The frontend calls the backend through `/api`. The backend reads and writes employee records in PostgreSQL.

## Features

- List employees
- Add an employee
- Delete an employee
- API/database health endpoint at `/health`
- PostgreSQL schema and sample records in `database/init.sql`

## Prerequisites

- Node.js 18 or later
- npm
- PostgreSQL 14 or later

## 1. Create the database

Create a PostgreSQL database and user, then run the schema file:

```bash
createdb employee_db
psql -d employee_db -f database/init.sql
```

For a local development database, create a user named `app_user` and grant it access to `employee_db`. Use a strong local password.

## 2. Start the backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` with your PostgreSQL connection details, then:

```bash
npm run dev
```

The API listens on `http://localhost:5000`.

Check the API and database connection:

```bash
curl http://localhost:5000/health
curl http://localhost:5000/api/employees
```

## 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

Vite proxies `/api` requests to `http://localhost:5000` during local development.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API and database health |
| GET | `/api/employees` | List employees |
| POST | `/api/employees` | Add an employee |
| DELETE | `/api/employees/:id` | Delete an employee |

Example POST body:

```json
{
  "name": "Meera Rao",
  "email": "meera.rao@example.com",
  "department": "Engineering"
}
```

## GitHub handover

This repository is the application source-code handover. The DevOps implementation (Terraform, Ansible, Dockerfiles, Jenkins pipeline, ECR publishing, Kubernetes/Helm, Prometheus and Grafana) will be added in later project stages.

Do not commit `.env`, passwords, access keys, database credentials, or other secrets.

## Production notes

This is a learning/demo application, not a production-hardened HR system. Before production use, add authentication and authorization, stronger input validation, rate limiting, security headers, TLS, database migrations, backups, audit logging, and automated tests.
