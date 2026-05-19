# TaskFlow

TaskFlow is a full-stack task management web application with secure authentication, task tracking, and a responsive dashboard for desktop and mobile users.

## Features

- User registration and login with JWT authentication
- Protected dashboard routes
- Create, edit, delete, and update task status
- Filter tasks by workflow state
- Responsive UI for mobile, tablet, and desktop

## Tech Stack

- Frontend: React, React Router, Axios, CSS
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Auth: JWT, bcryptjs

## Project Structure

```bash
taskFlow/
├── client/
├── server/
├── package.json
└── README.md
```

## Installation

1. Install dependencies:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

2. Create a `.env` file inside `server/` using `server/.env.example`.

3. Start the app:

```bash
npm run dev
```

## Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
JWT_SECRET=replace_with_a_secure_secret
CLIENT_URL=http://localhost:3000
```

## API Routes

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Tasks

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Screenshots

Add screenshots here before submission:

- Login page
- Register page
- Dashboard page

## Deployment

This project is easiest to deploy as:

- Frontend on Vercel or Netlify
- Backend on Render or Railway
- Database on MongoDB Atlas

### Recommended Setup

1. Push the project to GitHub.
2. Create a free MongoDB Atlas cluster and copy the connection string.
3. Deploy the `server/` folder as a Node service.
4. Deploy the `client/` folder as a React static site.
5. Add the frontend URL to the backend `CLIENT_URL`.
6. Add the backend API URL to the frontend `REACT_APP_API_URL`.

### Backend Deployment

Deploy the `server` folder to Render or Railway with:

- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`

Set these environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=https://your-frontend-domain.vercel.app
```

After deployment, test:

- `GET /`
- `POST /api/auth/register`
- `POST /api/auth/login`

### Frontend Deployment

Deploy the `client` folder to Vercel or Netlify with:

- Root directory: `client`
- Build command: `npm run build`
- Output directory: `build`

Set this environment variable:

```env
REACT_APP_API_URL=https://your-backend-domain.onrender.com/api
```

### Important Notes

- Do not keep `localhost` values in production environment variables.
- Update `CLIENT_URL` in the backend after your frontend domain is live.
- If you redeploy and get CORS errors, re-check that `CLIENT_URL` exactly matches the frontend URL.
- If MongoDB Atlas blocks requests, add your hosting provider IP settings or use Atlas network access that allows your deployed service.

### Live Links

- Frontend:
- Backend:

## Submission Checklist

- Source code
- GitHub repository link
- Screenshots
- README
- Live deployment link
