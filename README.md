# Backend-Format
# Task-Tracker-Project-Backend

A REST API to manage personal tasks with user authentication.

## Tech stack

Node.js, Express 5, MongoDB, Mongoose, JWT, bcrypt, Joi, Multer, Cloudinary, Nodemailer

## Features

- Register with avatar, login, logout, token refresh and password reset
- Add, edit and delete tasks
- Categories: `cohort`, `extra`, `college`
- Status: `due`, `ongoing`, `completed`
- View today's tasks and running tasks

## Task API (base path `/api/task`, Bearer token required)

| Method | Endpoint | Job |
| --- | --- | --- |
| POST | `/add-task` | Add a task |
| PUT | `/edit-task/:id` | Edit a task |
| PATCH | `/done-ongoing/:taskId` | Mark as ongoing |
| PATCH | `/done/:taskId` | Mark as completed |
| DELETE | `/delete-task/:taskId` | Delete a task |
| GET | `/category/:category` | Tasks by category |
| GET | `/running` | Ongoing tasks |
| GET | `/today` | Tasks due today |

Auth routes are under `/api/user`.

## Run locally

You need Node.js 20.19+, MongoDB, Cloudinary and a Mailtrap account.

```bash
git clone https://github.com/HiteshChoudhary4554/Task-Tracker-Project-Backend.git
cd Task-Tracker-Project-Backend
npm install
cp env.sample .env
mkdir -p public/temp
```

Fill in the values in `.env`, then run:

```bash
npm start
```

Check: `http://localhost:5000/api/user/health`
