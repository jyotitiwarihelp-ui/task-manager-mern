# My Task Manager — MERN Starter

A beginner-friendly full-stack Task Manager built with MongoDB, Express, React, and Node.js.

## Features
- Add tasks (title and optional description)
- View all tasks
- Edit tasks
- Delete tasks
- Mark tasks complete / incomplete
- Task counts (total, completed, pending)

## Requirements
- Node.js 20.19+ or 22.12+ recommended
- npm
- MongoDB local installation OR a MongoDB Atlas connection string
- VS Code (optional)

## 1. Configure MongoDB
Choose one:
- Local MongoDB: make sure the MongoDB service is running. The default URI in `server/.env` is `mongodb://127.0.0.1:27017/task_manager`.
- MongoDB Atlas: create a database, copy its connection string, and replace `MONGO_URI` in `server/.env`. Do not share your real connection string publicly.

## 2. Configure backend
Open a terminal in the `server` folder:

```bash
npm install
```

Copy `.env.example` to `.env` (or rename it) and set your MongoDB URI:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_manager
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Expected message:
`MongoDB connected` and `Server running on port 5000`

Test in a browser:
`http://localhost:5000/api/health`

## 3. Configure frontend
Open another terminal in the `client` folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## 4. How the app works
React sends HTTP requests to Express:
- `GET /api/tasks` — list tasks
- `POST /api/tasks` — create task
- `PUT /api/tasks/:id` — edit task
- `PATCH /api/tasks/:id/complete` — toggle completion
- `DELETE /api/tasks/:id` — delete task

Express validates requests and uses the Mongoose `Task` model to read/write MongoDB.

## Project structure

```text
task-manager-mern/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
├── server/
│   ├── config/db.js
│   ├── controllers/taskController.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
└── README.md
```

## Common troubleshooting
- If `node` is not recognized, install the current Node.js LTS release, close all terminals and VS Code, reopen VS Code, then run `node -v`.
- If MongoDB connection fails, check that MongoDB is running or that the Atlas URI, database user, password, and network access are correct.
- If the frontend cannot reach the backend, make sure the server is running on port 5000 and `VITE_API_URL` is correct.
