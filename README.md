# Personal Portfolio Website

A full-stack personal portfolio website for showcasing projects, skills, and contact details. The frontend is a responsive React app, while the backend exposes Express API endpoints backed by MongoDB.

## Tech Stack

- Frontend: React, Vite, CSS, Axios
- Backend: Node.js, Express
- Database: MongoDB with Mongoose models for projects and contact messages

## Features

- Responsive portfolio landing page
- About, projects, skills, and contact sections
- `GET /api/projects` endpoint for project details
- `POST /api/contact` endpoint for contact form submissions
- Seed script with sample portfolio projects

## Setup

1. Install Node.js 18+ and MongoDB.
2. Install dependencies:

```bash
npm install
npm run install:all
```

3. Optional backend environment:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/PersonalPortfolio
CLIENT_URL=http://localhost:5173
PORT=5000
```

4. Seed sample project data:

```bash
npm run seed
```

5. Start frontend and backend:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173` and the API runs at `http://localhost:5000`.

## API Overview

- `GET /api/health` checks API status.
- `GET /api/projects` returns portfolio projects.
- `POST /api/contact` saves a contact message with `name`, `email`, and `message`.
