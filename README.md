# LeadDesk Frontend

LeadDesk is a React web app for collecting project enquiries and managing them through an admin dashboard.

**Live client:** [https://lead-desk-mini-frontend.vercel.app/](https://lead-desk-mini-frontend.vercel.app/)

## Features

- Public enquiry form for submitting a name, email, budget range, and message.
- Admin registration and login.
- Protected dashboard for reviewing, searching, and filtering leads.
- Lead status management (`New`, `Contacted`, or `Closed`) and deletion.
- Responsive layout for desktop and mobile.

## Tech stack

- React 19
- Vite
- React Router
- Axios
- Bootstrap 5

## Requirements

- Node.js
- npm
- A running LeadDesk API

## Getting started

From the `Client` directory, install dependencies:

```bash
npm install
```

Create a `.env` file in `Client` and set the API base URL:

```env
VITE_API_URL=http://localhost:7000/api
```

The app uses `http://localhost:7000/api` when `VITE_API_URL` is not set. Set `VITE_API_URL` to your API's base URL when running against a deployed backend. Vite reads environment variables at startup, so restart the dev server after changing `.env`.

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Routes

| Path | Description |
| --- | --- |
| `/` | Public enquiry form |
| `/login` | Admin login and registration |
| `/admin` | Protected lead management dashboard |

## API endpoints

The frontend sends requests to the API base URL configured by `VITE_API_URL` (default: `http://localhost:7000/api`). The backend routes are:

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| `POST` | `/admin/register` | Public | Register an admin |
| `POST` | `/admin/login` | Public | Log in as an admin; returns a bearer token |
| `POST` | `/leads` | Public | Submit a lead enquiry |
| `GET` | `/leads` | Bearer token | List leads |
| `GET` | `/leads/:id` | Bearer token | Get a lead by ID |
| `PATCH` | `/leads/:id` | Bearer token | Update a lead, including its status |
| `DELETE` | `/leads/:id` | Bearer token | Delete a lead |

### Request examples

Register an admin:

```json
{
  "username": "admin",
  "email": "admin@example.com",
  "password": "your-password"
}
```

Log in:

```json
{
  "username": "admin",
  "password": "your-password"
}
```

Submit a lead:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "budgetRange": "$1k-5k",
  "message": "I'm interested in discussing a project."
}
```

Update a lead's status:

```json
{
  "status": "Contacted"
}
```

For protected endpoints, send the login token in the `Authorization` header as `Bearer <token>`. Valid lead statuses are `New`, `Contacted`, and `Closed`; valid budget ranges are `<$1k`, `$1k-5k`, `$5k-10k`, and `$10k+`.

## Project structure

```text
src/
  api/          API client
  components/   Enquiry form, lead table, and shared controls
  context/      Authentication and lead state
  pages/        Home, login, and admin pages
  reducer/      Lead state reducer
```

## Deployment

The frontend is deployed at [https://lead-desk-mini-frontend.vercel.app/](https://lead-desk-mini-frontend.vercel.app/). For another deployment, build the app with `npm run build` and configure `VITE_API_URL` in the hosting provider's environment variables to point to the deployed API.