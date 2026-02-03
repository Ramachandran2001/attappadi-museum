# Attappady Museum Project

A full-stack digital museum website for the Attappady tribal heritage.

## Project Architecture
- **Frontend**: Next.js (App Router), Tailwind CSS (Earthy/Tribal Theme)
- **Backend**: Django, Django REST Framework
- **Database**: SQLite (Dev), PostgreSQL (Prod ready)
- **Media**: Local (Dev), AWS S3 (Prod ready)

## Prerequisites
- Node.js & npm
- Python 3.8+

## Setup & Run Instructions

### 1. Backend (Django)
Open a terminal in the root directory:

```bash
# Create and activate virtual environment (if not already done)
# Windows:
python -m venv venv
.\venv\Scripts\activate
# Mac/Linux:
# python3 -m venv venv
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run Migrations
cd backend
python manage.py makemigrations
python manage.py migrate

# Create Superuser (for Admin panel)
python manage.py createsuperuser

# Run Server
python manage.py runserver
```

The backend API will be available at `http://127.0.0.1:8000/api/`.
Django Admin: `http://127.0.0.1:8000/admin/`.

### 2. Frontend (Next.js)
Open a new terminal in the root directory:

```bash
# Install dependencies
npm install

# Run Development Server
npm run dev
```

The website will be available at `http://localhost:3000`.

## Environment Variables
Create a `.env` file in `backend/` for production keys (SECRET_KEY, DB credentials, AWS keys).
Create a `.env.local` in root for Frontend: `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000`.

## Features
- **Tribal Info**: Dynamic content from Django Admin.
- **Gallery**: Image upload via Admin, Grid view in Frontend.
- **Contact Form**: Saves messages to Django Database.
