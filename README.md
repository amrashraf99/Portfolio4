# Amr Ashraf — Personal Portfolio

A bilingual (English / Arabic with full RTL) personal portfolio for **Amr Ashraf** — Financial Accountant, UI/UX enthusiast and frontend tinkerer based in Jeddah, Saudi Arabia.

Built as a modern full-stack app: **React (CRA + Tailwind + shadcn UI)** on the frontend, **FastAPI + MongoDB (Motor)** on the backend.

---

## Features

- Bilingual EN / AR with persistent toggle and full RTL layout
- Light theme — warm ivory + bronze accent, Fraunces / Inter / Amiri / Cairo typography
- Sticky blurred navbar with smooth scroll & active-section highlight
- Hero with monogram card, status badge, stats strip, "Download CV" CTA
- About section with education, certifications, languages
- Skills grid — 4 categories (Accounting / Frontend / Design / Tools) with animated bars
- Experience timeline (current role highlighted)
- Projects with category filter (All / Accounting / Design / Frontend)
- Services grid (6 offerings)
- Testimonials
- Working contact form — POSTs to FastAPI, persists in MongoDB
- Mobile-first responsive
- IntersectionObserver-driven reveal animations
- Sonner toasts for form feedback

---

## Tech Stack

**Frontend**
- React 19 (Create React App + CRACO)
- Tailwind CSS 3 + shadcn/ui components
- React Router v7, Axios, Lucide-react icons
- Sonner (toasts), Google Fonts (Fraunces, Inter, JetBrains Mono, Cairo, Amiri)

**Backend**
- FastAPI 0.110 + Uvicorn
- Motor (async MongoDB driver)
- Pydantic v2 with `EmailStr` validation
- python-dotenv

**Database**
- MongoDB (collection: `contact_messages`)

---

## Project structure

```
.
├── backend/
│   ├── server.py            # FastAPI app + /api routes
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/      # Hero, About, Skills, Experience, Projects,
│   │   │                    # Services, Testimonials, Contact, Footer, Navbar
│   │   ├── components/ui/   # shadcn primitives
│   │   ├── context/         # LanguageContext (EN/AR + RTL)
│   │   ├── data/mock.js     # Static portfolio content
│   │   ├── i18n/            # UI string translations
│   │   ├── pages/Portfolio.jsx
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── .env.example
├── contracts.md             # API contracts
└── README.md
```

---

## Getting started (local)

### Prerequisites
- Node.js 18+ and Yarn
- Python 3.10+
- A running MongoDB instance (local or Atlas)

### 1. Clone

```bash
git clone https://github.com/<your-username>/amr-ashraf-portfolio.git
cd amr-ashraf-portfolio
```

### 2. Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# edit .env and set MONGO_URL + DB_NAME

uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

Backend will be live at http://localhost:8001 with API base http://localhost:8001/api.

### 3. Frontend

In a second terminal:

```bash
cd frontend
yarn install

cp .env.example .env
# set REACT_APP_BACKEND_URL=http://localhost:8001

yarn start
```

Open http://localhost:3000.

---

## API

All routes are prefixed with `/api`.

| Method | Path             | Description                          |
| ------ | ---------------- | ------------------------------------ |
| GET    | `/api/`          | Hello message                         |
| GET    | `/api/health`    | Service + Mongo ping                  |
| POST   | `/api/contact`   | Submit a contact message (validated)  |
| GET    | `/api/contact`   | List recent messages, sorted desc     |

### `POST /api/contact` body
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Hello",
  "message": "Loved your portfolio!"
}
```

Returns `201` with the stored message (`id`, `created_at`, …).

---

## Environment variables

### `backend/.env`
```
MONGO_URL="mongodb://localhost:27017"
DB_NAME="amr_portfolio"
```

### `frontend/.env`
```
REACT_APP_BACKEND_URL="http://localhost:8001"
WDS_SOCKET_PORT=443
```

> The frontend always calls the backend via `${REACT_APP_BACKEND_URL}/api/...` — never hard-code URLs.

---

## Customising the content

All static portfolio data lives in **`frontend/src/data/mock.js`**:

- `profile`, `aboutText`, `stats`
- `skills` (4 groups, levels)
- `experiences` (timeline)
- `projects` (with `category` for the filter)
- `services`
- `testimonials`

UI strings (nav, buttons, eyebrows, …) are in **`frontend/src/i18n/translations.js`**.

To swap the CV PDF, change `profile.cvUrl` in `mock.js`.

---

## Build for production

### Frontend
```bash
cd frontend
yarn build
```
Outputs to `frontend/build/`. Serve it with any static host (Vercel, Netlify, Nginx, …).

### Backend
Use any ASGI host (Uvicorn / Gunicorn-uvicorn-worker / Fly.io / Render / Railway / …).
```bash
uvicorn server:app --host 0.0.0.0 --port 8001
```

---

## License

MIT — feel free to fork and adapt for your own portfolio.

---

## Author

**Amr Ashraf Ahmed Abdelaziz**
Financial Accountant · Jeddah, Saudi Arabia
amrashraf631@gmail.com · https://linkedin.com/in/amr-ashraf-450901155
