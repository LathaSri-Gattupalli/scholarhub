# ScholarHub — Full-Stack Scholarship Portal

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20ScholarHub-2563eb?style=for-the-badge)](https://scholarhub-1edi-isjmjfxkw-trend-hive.vercel.app/)
[![Repository](https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github)](https://github.com/LathaSri-Gattupalli/scholarhub)

**ScholarHub** is a full-stack scholarship discovery and tracking platform. It helps students explore scholarship opportunities, narrow them down using academic and eligibility filters, save opportunities, track application progress, and receive recommendations based on their profile. An admin area supports scholarship and user management.

> **Live application:** [https://scholarhub-1edi-isjmjfxkw-trend-hive.vercel.app/](https://scholarhub-1edi-isjmjfxkw-trend-hive.vercel.app/)

## Table of contents

- [Overview and features](#overview-and-features)
- [Screenshots](#screenshots)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Repository structure](#repository-structure)
- [Getting started](#getting-started)
- [Environment configuration](#environment-configuration)
- [API reference](#api-reference)
- [Authentication](#authentication)
- [Demo credentials](#demo-credentials)
- [Security notes](#security-notes)
- [Author](#author)

## Overview and features

### Student features

- **Scholarship discovery:** Browse scholarship records and open individual scholarship details.
- **Search, filtering and sorting:** Search by scholarship title or provider; filter by country, course, degree level and scholarship amount; sort by amount or deadline.
- **Pagination:** Retrieve scholarship results in pages.
- **Account and profile:** Register, sign in and maintain academic/profile details.
- **Eligibility-based recommendations:** Receive ranked scholarship suggestions using profile matches for country, course, degree level and minimum CGPA.
- **Bookmarks:** Save scholarships and manage a personal saved list.
- **Application progress tracking:** Start tracking a scholarship, update its status and notes, and remove tracking entries.

### Admin features

- Dashboard statistics for users, scholarships, bookmarks and tracked applications.
- View users and change user roles.
- Create, update and delete scholarship records.
- Verify, feature, activate/deactivate and delete scholarships.

## Screenshots

The repository currently does not contain committed application screenshots. Add genuine screenshots of the deployed application to `docs/screenshots/` and link them here. Suggested captures:

| Screen | Suggested file |
|---|---|
| Home / landing page | `docs/screenshots/home.png` |
| Scholarship listing with filters | `docs/screenshots/scholarships.png` |
| Scholarship details | `docs/screenshots/scholarship-details.png` |
| Student dashboard / progress | `docs/screenshots/dashboard.png` |
| Admin dashboard | `docs/screenshots/admin-dashboard.png` |

When the files are added, embed them using Markdown, for example:

```md
### Home Page
![ScholarHub Home](docs/screenshots/home.png)

### Student Login
![ScholarHub Login](docs/screenshots/login.png)
```

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, JavaScript (ES modules), Vite, React Router |
| UI and interaction | Tailwind CSS 4, Framer Motion, Lucide React, React Icons, Fontsource Poppins |
| Forms and validation | React Hook Form, Zod, Hook Form Resolvers |
| Data and charts | Axios, TanStack React Query, Chart.js, react-chartjs-2, date-fns |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Backend middleware | CORS, cookie-parser, Helmet, express-rate-limit, express-validator, Multer |
| Background scheduling / email | node-cron, Nodemailer |
| API testing | Postman |

## Architecture

ScholarHub follows a client–server architecture. The React single-page application communicates with the Express REST API. The API uses Mongoose to read and write MongoDB documents. Protected routes validate the JWT and admin routes additionally check the user's role.

```text
┌──────────────────────────────┐
│       Student / Admin        │
└──────────────┬───────────────┘
               │ Browser
               ▼
┌──────────────────────────────┐
│       React + Vite UI        │
│ Pages, components, contexts  │
└──────────────┬───────────────┘
               │ HTTP / JSON
               ▼
┌──────────────────────────────┐
│        Express API           │
│ Routes → Middleware          │
│        → Controllers         │
└───────┬──────────────┬───────┘
        │              │
        ▼              ▼
┌──────────────┐  ┌────────────────┐
│   MongoDB    │  │ Recommendation │
│  via Mongoose│  │    Service     │
└──────────────┘  └────────────────┘
```

### Request flow

1. A user interacts with the React frontend.
2. The frontend sends an HTTP request to an API route.
3. Authentication middleware verifies the JWT for protected endpoints; admin middleware checks authorization for admin endpoints.
4. Controllers apply application logic and use Mongoose models to access MongoDB.
5. The API returns a JSON response to the frontend.

## Repository structure

```text
scholarhub/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── assets/
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── jobs/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
├── postman/
└── README.md
```

## Getting started

### Prerequisites

- Node.js (use a current LTS release)
- npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/LathaSri-Gattupalli/scholarhub.git
cd scholarhub
```

### 2. Configure and start the backend

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory (see [Environment configuration](#environment-configuration)), then run:

```bash
npm run dev
```

The API listens on port `5000` by default. The root endpoint, `GET /`, returns an API-running message.

### 3. Start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Vite prints the local frontend URL in the terminal (typically `http://localhost:5173`).

### 4. Production build

From the `client/` directory:

```bash
npm run build
npm run preview
```

## Environment configuration

Create `server/.env` and provide your own values:

```env
PORT=5000
MONGO_URI=mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
```

Do not commit `.env` files or real credentials. If you deploy the backend separately, configure the frontend's API base URL to point to that backend and configure CORS to allow the deployed frontend origin.

## API reference

All routes below are mounted by the Express application. Replace `:id` and `:scholarshipId` with the corresponding MongoDB document IDs. Protected endpoints require authentication; admin endpoints require an authenticated admin account.

Base URL for local development: `http://localhost:5000`

### Health

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Public | API health / running message |

### Authentication and profile — `/api/auth`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/register` | Public | Register a student account |
| POST | `/login` | Public | Authenticate and receive a JWT |
| GET | `/me` | Authenticated | Get the current user's profile |
| PUT | `/profile` | Authenticated | Update profile information |

### Scholarships — `/api/scholarships`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/` | Public | List scholarships; supports search, filters, sorting and pagination |
| GET | `/:id` | Public | Get a scholarship by ID |
| POST | `/` | Admin | Create a scholarship |
| PUT | `/:id` | Admin | Update a scholarship |
| DELETE | `/:id` | Admin | Delete a scholarship |

Supported list query parameters: `search`, `country`, `course`, `degreeLevel`, `minAmount`, `maxAmount`, `sort`, `page`, `limit`. The `sort` value supports `amount` and `deadline`; otherwise results are ordered by creation date.

Example:

```http
GET /api/scholarships?country=India&course=Engineering&sort=deadline&page=1&limit=10
```

### Bookmarks — `/api/bookmarks`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/` | Authenticated | Bookmark a scholarship (JSON body: `scholarshipId`) |
| GET | `/` | Authenticated | List the current user's bookmarks |
| DELETE | `/:scholarshipId` | Authenticated | Remove a bookmark |

### Application progress — `/api/progress`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/` | Authenticated | Start tracking (JSON body: `scholarshipId`) |
| GET | `/` | Authenticated | List the current user's tracked scholarships |
| PUT | `/:id` | Authenticated | Update tracking status and/or notes |
| DELETE | `/:id` | Authenticated | Delete a tracking record |

### Recommendations — `/api/ai`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/recommendations` | Authenticated | Return scholarship recommendations ranked by profile eligibility matches |

The current recommendation service uses a weighted rule-based score for country, course, degree level and minimum CGPA matches. It is an eligibility-matching feature, not a claim that a machine-learning model is trained.

### Administration — `/api/admin`

All endpoints in this group require an authenticated admin account.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard` | Get dashboard statistics |
| GET | `/users` | List users |
| PUT | `/users/:id/role` | Toggle a user's role |
| DELETE | `/users/:id` | Delete a user |
| GET | `/scholarships` | List all scholarships for administration |
| PUT | `/scholarships/:id/verify` | Toggle scholarship verification |
| PUT | `/scholarships/:id/feature` | Toggle featured status |
| PUT | `/scholarships/:id/active` | Toggle active status |
| DELETE | `/scholarships/:id` | Delete a scholarship |

## Authentication

- Register or log in through the authentication endpoints.
- The API returns a JWT in the response.
- Send the token to protected endpoints using the `Authorization: Bearer <token>` header.
- Admin endpoints also enforce the admin role on the server.

## Demo credentials

No public demo account credentials are documented in this repository. Create your own account through the registration page, or provide a dedicated test account if you want recruiters to try a preconfigured login. Never publish a personal or production admin password.

## Security notes

- Keep database connection strings, JWT secrets, email credentials and other private keys in environment variables.
- Do not commit `.env` files, access tokens, or real user data.
- Use a separate demo account with limited permissions for public demonstrations.

## Author

**Latha Sri Gattupalli**

- GitHub: [@LathaSri-Gattupalli](https://github.com/LathaSri-Gattupalli)
- Project: [ScholarHub repository](https://github.com/LathaSri-Gattupalli/scholarhub)
- Live demo: [ScholarHub on Vercel](https://scholarhub-1edi-isjmjfxkw-trend-hive.vercel.app/)

---

If you find ScholarHub useful, consider giving the repository a star.
