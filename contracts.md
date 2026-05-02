# Portfolio Backend Contracts — Amr Ashraf

## Scope
Backend supports **one** dynamic feature: contact form submissions. The rest of the portfolio (profile, skills, experience, projects, services, testimonials) stays static in `frontend/src/data/mock.js` because it is content the owner edits in code.

## Mocked vs Backend
| Data | Source | Notes |
|---|---|---|
| Profile, About, Stats | `mock.js` | static |
| Skills (4 groups) | `mock.js` | static |
| Experience timeline | `mock.js` | static |
| Projects (+ filter) | `mock.js` | static |
| Services | `mock.js` | static |
| Testimonials | `mock.js` | static |
| **Contact form submissions** | **MongoDB** | replace localStorage mock |

## API (all under `/api`)

### `POST /api/contact`
Submit a contact message.
- Body (JSON):
  ```json
  { "name": "string (1-120)", "email": "valid email", "subject": "string (0-200)", "message": "string (1-4000)" }
  ```
- Response 201:
  ```json
  { "id": "uuid", "name": "...", "email": "...", "subject": "...", "message": "...", "created_at": "ISO-8601" }
  ```
- Errors: 422 validation.

### `GET /api/contact`
List recent submissions (newest first, max 200). Returns `[ContactMessage, ...]`. Used for owner inspection (no auth in MVP — note for future).

### `GET /api/health`
`{ "status": "ok" }`

## MongoDB
- DB: `os.environ['DB_NAME']`
- Collection: `contact_messages`
- Document shape mirrors response (UUID `id` field, no Mongo `_id` leakage).

## Frontend integration
- File: `frontend/src/components/Contact.jsx`
- Replace localStorage `setItem` with `axios.post(${API}/contact, payload)`
- `BACKEND_URL = process.env.REACT_APP_BACKEND_URL`, `API = ${BACKEND_URL}/api`
- On success → existing `toast.success`. On axios error → `toast.error`.
- Keep client-side validation (name/email/message required).

## Out of scope (for now)
- Auth, rate-limiting, email notification (SMTP) — leave hooks/comments.
