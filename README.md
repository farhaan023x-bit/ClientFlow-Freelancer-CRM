# ClientFlow

A full-stack MERN (**MongoDB, Express.js, React, Node.js**) client and project management workspace designed for freelancers, consultants, and small studios. Track clients, manage project pipelines and deadlines, and view live status analytics behind HTTP-only cookie JWT authentication.

---

## Features

- **Secure Cookie-Based Authentication**
  - User registration and login with `bcryptjs` password hashing.
  - JWT stored inside `httpOnly` cookies (`secure` + `sameSite: "none"` in production).
  - Automatic session persistence on browser refresh via `GET /api/auth/me` and React `ProtectedRoute`.
  - Per-user data isolation (`user: req.user`) across every backend query.
- **Live Analytics Dashboard**
  - Single-query MongoDB aggregation pipeline (`$match` + `$group`) for Total, Pending, In Progress, and Completed project counts.
  - Interactive status breakdown bar chart powered by **Recharts**.
  - **Recent Projects** feed and **Upcoming Deadlines** tracker (next 7 days).
- **Client Management (CRM)**
  - Create, view, edit, and delete clients with name, email, phone, company, and status.
- **Project Pipeline**
  - Create projects linked to your clients (`ObjectId` references + `.populate()`).
  - Search projects by title, filter by status (`All`, `Pending`, `In Progress`, `Completed`), and sort by earliest or latest deadline.
- **Tactile Modern UI**
  - Built with **Tailwind CSS**, Lucide icons, **Anton**, **Montserrat Alternates**, and **Inter Tight** typography.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router DOM, Axios, Recharts, Lucide React
- **Backend:** Node.js, Express.js, Mongoose, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `cookie-parser`, `cors`
- **Database:** MongoDB Atlas

---

## Project Structure

```text
ClientFlow/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── controllers/              # auth, client, project, dashboard logic
│   ├── middleware/authMiddleware.js
│   ├── models/                   # User, Client, Project Mongoose schemas
│   ├── routes/                   # Express API routers
│   ├── utils/generateToken.js    # JWT helper
│   ├── app.js                    # Express app, CORS, cookies, routes
│   └── server.js                 # DB boot & HTTP server
└── frontend/
    ├── src/
    │   ├── components/           # Layout sidebar/shell & ProtectedRoute
    │   ├── context/authContext.jsx
    │   ├── pages/                # Home, Login, Register, Dashboard, Clients, Projects, Forms
    │   ├── services/             # Axios API instance & service modules
    │   ├── App.jsx
    │   └── index.css             # Tailwind CSS theme & animations
    ├── index.html
    └── vercel.json               # SPA routing rewrite for Vercel
```

---

## API Endpoints

| Module | Method & Endpoint | Auth | Description |
|---|---|---|---|
| **Auth** | `POST /api/auth/register` | Public | Register a new user |
| **Auth** | `POST /api/auth/login` | Public | Authenticate user & set `httpOnly` JWT cookie |
| **Auth** | `GET /api/auth/me` | Private | Get currently logged-in user |
| **Auth** | `GET /api/auth/logout` | Public | Clear authentication cookie |
| **Client** | `POST /api/client/createClient` | Private | Create a new client |
| **Client** | `GET /api/client/getClient` | Private | Get all clients for logged-in user |
| **Client** | `PUT /api/client/updateClient/:id` | Private | Update a client owned by user |
| **Client** | `DELETE /api/client/deleteClient/:id` | Private | Delete a client owned by user |
| **Project** | `POST /api/project/createProject` | Private | Create a project linked to user's client |
| **Project** | `GET /api/project/getAllProject` | Private | Get all projects with populated client info |
| **Project** | `GET /api/project/getSingleProject/:id` | Private | Get a single project by ID |
| **Project** | `PUT /api/project/updateProject/:id` | Private | Update project details/status |
| **Project** | `DELETE /api/project/deleteProject/:id` | Private | Delete a project owned by user |
| **Dashboard** | `GET /api/dashboard/stats` | Private | Aggregated project counts by status |
| **Dashboard** | `GET /api/dashboard/recentProject` | Private | Latest 5 projects |
| **Dashboard** | `GET /api/dashboard/deadlines` | Private | Projects due within the next 7 days |

---

## Local Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ClientFlow
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URI=http://localhost:5173
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## Deployment Notes (Vercel + Render)

- **Backend (Render):**
  - Root Directory: `backend`
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Environment Variables: `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d`, `CLIENT_URI=https://your-app.vercel.app`
- **Frontend (Vercel):**
  - Root Directory: `frontend`
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Environment Variable: `VITE_API_URL=https://your-backend.onrender.com/api`
