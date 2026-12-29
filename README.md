# StudyShare — Student Notes Sharing Community

**StudyShare** is a full-stack Django web application where students can upload, discover, download, bookmark, and review PDF study notes, and collaborate through academic discussions.

> **Your Knowledge. Your Community.** — Designed with a clean, modern, responsive interface inspired by Notion and Linear.

---

## Features

- **Modern Responsive UI** — Clean design system with deep forest green (`#176B50`) accents, soft mint highlights, Plus Jakarta Sans & Inter typography, reusable card components, custom SVG illustrations, and mobile-friendly navigation.
- **Student Authentication** — Registration (username, name, email, department, semester), login, logout, and student profile dashboard with uploaded notes, saved notes, and activity tabs.
- **Notes Library & Discovery** — Browse approved PDF study notes with keyword search, department filtering, semester filtering, active filter chips, and clear empty states.
- **PDF Upload & Download** — Drag-and-drop PDF upload form with file size/type guidance (PDF only, 10 MB limit) and authenticated download tracking.
- **Bookmarks & Reviews** — Save favorite notes for quick revision, rate resources from 1 to 5 stars with an interactive star picker, and write/update reviews.
- **Academic Discussions** — Create discussion threads, browse peer questions, expand/collapse comment threads, and post replies.
- **Django Admin Panel** — Manage users, approve/filter uploaded notes, and moderate discussions and comments.

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| **Backend** | Python 3.12+, Django 5.2 |
| **Database** | PostgreSQL (default, via `psycopg[binary]`) or SQLite (optional local toggle) |
| **Frontend** | Django Templates, HTML5, CSS3 (custom design tokens), JavaScript (ES6) |
| **UI Libraries** | Bootstrap 5.3 (grid/collapse/dropdowns), Bootstrap Icons 1.11, Google Fonts |
| **Media & Imaging** | Pillow, Django `FileField` (PDF uploads up to 10 MB) |

---

## Project Structure

```text
studyshare/
├── accounts/          # Custom User model, auth views, registration, profile
├── notes/             # Note uploads, search/filter, downloads, bookmarks, reviews
├── community/         # Academic discussions and comment threads
├── config/            # Project settings, URLs, WSGI/ASGI entrypoints
├── static/
│   ├── css/           # Design tokens (tokens.css) and components (style.css)
│   └── js/            # Progressive enhancements (app.js)
├── templates/
│   ├── base.html      # Shared layout, navbar, alerts, footer
│   ├── home.html      # Landing page
│   ├── includes/      # Reusable partials (note_card.html)
│   ├── accounts/      # Login, register, profile templates
│   ├── notes/         # Explore, detail, upload, bookmarks templates
│   └── community/     # Discussion feed and creation form templates
├── manage.py
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

---

## Getting Started (Local Development)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Create and activate a virtual environment

**Windows (PowerShell):**
```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

**macOS / Linux:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Choose your database

#### Option A: Quick start with SQLite (no database install required)

**Windows (PowerShell):**
```powershell
$env:DJANGO_USE_SQLITE="1"
```

**macOS / Linux:**
```bash
export DJANGO_USE_SQLITE=1
```

#### Option B: PostgreSQL (default project configuration)

1. Install PostgreSQL and create a database:
   ```sql
   CREATE DATABASE student_notes_db;
   ```
2. Set your PostgreSQL environment variables (`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`) — see [`.env.example`](.env.example).

### 5. Run migrations and verify setup

```bash
python manage.py check
python manage.py migrate
```

### 6. (Optional) Create an admin superuser

```bash
python manage.py createsuperuser
```

### 7. Start the development server

```bash
python manage.py runserver
```

Open **http://127.0.0.1:8000/** in your browser.  
The Django admin panel is available at **http://127.0.0.1:8000/admin/**.

---

## Environment Variables

See [`.env.example`](.env.example) for the list of configuration keys:

- `DJANGO_SECRET_KEY` — Django cryptographic signing key (required when `DJANGO_DEBUG=0`)
- `DJANGO_DEBUG` — `"1"` for local development, `"0"` for production
- `DJANGO_ALLOWED_HOSTS` — Comma-separated allowed hostnames (defaults to `127.0.0.1,localhost`)
- `DJANGO_USE_SQLITE` — Set to `"1"` to use built-in SQLite (`db.sqlite3`) instead of PostgreSQL
- `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` — PostgreSQL connection settings (used when `DJANGO_USE_SQLITE` is not `"1"`)

---

## Security Before Deploying or Publishing

Before pushing this project to a public repository or deploying it online:

- **Keep database credentials in environment variables** (`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`) — never commit real values.
- **Set a strong, unique `DJANGO_SECRET_KEY`** via environment variable and set `DJANGO_DEBUG=0` (Django will refuse to start in production mode without it).
- **Set `DJANGO_ALLOWED_HOSTS`** to your real domain(s) (comma-separated).
- **Never commit** `.env`, `db.sqlite3`, virtual environments (`.venv/`, `venv/`), or uploaded user files (`media/`). These are already excluded in `.gitignore`.
- **Use HTTPS** and a production WSGI/ASGI server (e.g., Gunicorn + Nginx) in production.
- **Validate uploaded files strictly** (add content/malware scanning before accepting untrusted public PDFs).

---

## License

Add your preferred license here (e.g., MIT) before publishing if you want others to know how they may use the project.
