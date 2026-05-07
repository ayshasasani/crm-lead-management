# CRM Lead Management System

A full-stack CRM application for managing sales leads, tracking pipeline status, recording notes, and viewing dashboard metrics. This project was built for the Intern Developer Full-Stack CRM assessment.

## Tech Stack

- Frontend: React, TypeScript, Vite, React Router, Axios, CSS
- Backend: Django, Django REST Framework, Simple JWT
- Database: SQLite
- Authentication: JWT email/password login using Django user accounts

## Features

- Login-protected CRM interface
- JWT-protected backend APIs
- Create, view, edit, and delete leads
- Update lead status from the lead list
- Lead detail page
- Add and view notes for each lead
- Dashboard metrics from `/api/dashboard/`
- Search by lead name, company name, or email
- Filter by status, lead source, and assigned salesperson
- Persistent storage with SQLite

## Test Login

Use these credentials:

```text
Email: admin@example.com
Password: password123
```

Note: the frontend labels this as email, but the backend JWT endpoint receives it as Django's `username` field.

## Project Structure

```text
CRM-Project/
  backend/
    crm_backend/
    leads/
    requirements.txt
    .env.example
  frontend/
    src/
      components/
      context/
      pages/
      services/
      styles/
      types/
      utils/
    package.json
    .env.example
```

## Backend Setup

From the project root:

```powershell
cd backend
python -m venv venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
```

Create the required test user:

```powershell
python manage.py shell -c "from django.contrib.auth import get_user_model; User=get_user_model(); user, created = User.objects.get_or_create(username='admin@example.com', defaults={'email':'admin@example.com', 'is_staff': True, 'is_superuser': True}); user.email='admin@example.com'; user.is_staff=True; user.is_superuser=True; user.set_password('password123'); user.save(); print('created' if created else 'updated')"
```

Run the backend:

```powershell
python manage.py runserver
```

Backend runs at:

```text
http://127.0.0.1:8000
```

## Frontend Setup

Open a second terminal from the project root:

```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Environment Variables

Backend `.env`:

```env
SECRET_KEY=change-me
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Frontend `.env`:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Do not commit real `.env` files. Use `.env.example` for setup reference.

## API Overview

```text
POST   /api/token/
POST   /api/token/refresh/

GET    /api/dashboard/

GET    /api/leads/
POST   /api/leads/
GET    /api/leads/:id/
PUT    /api/leads/:id/
PATCH  /api/leads/:id/
DELETE /api/leads/:id/

GET    /api/leads/:id/notes/
POST   /api/leads/:id/notes/
```

## Database Setup

The project uses SQLite for local development. Database tables are created with:

```powershell
python manage.py migrate
```

The SQLite database file is ignored by Git, so each reviewer should run migrations locally.

## Demo Video

Demo video link: To be added before submission.

The demo should show:

- Running the backend and frontend
- Login flow
- Dashboard
- Creating a lead
- Editing a lead
- Updating lead status
- Adding notes
- Searching and filtering leads
- Brief backend and database explanation

## Deployment

Deployment link: Not deployed.

## Known Limitations

- The project is configured for local development, not production hosting.
- SQLite is used for simplicity; PostgreSQL would be better for production.
- The JWT login uses Django's default username field, with `admin@example.com` stored as the username.
- Notes can be added and viewed, but not edited or deleted.
- There are no automated tests yet.

## Reflection

This project helped me practice building a full-stack application with a separated React frontend and Django REST backend. I learned how to protect routes with JWT authentication, model CRM lead data, expose CRUD APIs, connect React to Django using Axios, and keep data persistent with SQLite.

The main tradeoff was using SQLite and a simple JWT setup to keep the project easy to run locally. With more time, I would add automated tests, better validation messages, note editing/deleting, pagination, and deployment.
