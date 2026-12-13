# Streamline

Streamline is a full-stack video-sharing and social app. The frontend is built with React and Vite, and the REST API uses Node.js, Express, and MongoDB. The project is under active development.

## Features

- User registration, login, and token-based authentication
- Browse, search, watch, and upload videos
- Channels, subscriptions, playlists, likes, and comments
- Creator studio and dashboard
- Tweets/community posts

## Tech stack

- **Frontend:** React, Vite, React Router, Redux Toolkit, TanStack Query, and Axios
- **Backend:** Node.js, Express, MongoDB with Mongoose, JWT, and Cloudinary

## Prerequisites

- Node.js and npm
- MongoDB (local or hosted)
- A Cloudinary account for media uploads

## Run locally

### 1. Configure the backend

Create `Backend/.env` with the following values:

```env
PORT=8000
MONGODB_URL=mongodb://127.0.0.1:27017
CORS_ORIGIN=http://localhost:5173
ACCESS_TOKEN_SECRET=replace-with-a-long-random-secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=replace-with-another-long-random-secret
REFRESH_TOKEN_EXPIRY=10d
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

The backend connects to the `youtube` database. `MONGODB_URL` can be a MongoDB URI with or without a database path and query options. Set `CORS_ORIGIN` to the frontend origin when using a different host or port.

Install dependencies and start the API:

```sh
cd Backend
npm install
npm run dev
```

The API listens on `http://localhost:8000` by default, with routes under `/api/v1`.

### 2. Configure the frontend

`FrontEnd/.env.example` contains the default API URL. Copy it to `FrontEnd/.env` and adjust it if your backend uses a different URL:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

Install dependencies and start the development server:

```sh
cd FrontEnd
npm install
npm run dev
```

Vite prints the local frontend URL when the server starts (by default, `http://localhost:5173`).

## Deploy (Vercel + Render)

1. Create a Render Web Service from this repository with **Root Directory** `Backend`, **Build Command** `npm install`, and **Start Command** `npm start`.
2. Configure these backend environment variables in Render: `MONGODB_URL`, `CORS_ORIGIN`, `ACCESS_TOKEN_SECRET`, `ACCESS_TOKEN_EXPIRY`, `REFRESH_TOKEN_SECRET`, `REFRESH_TOKEN_EXPIRY`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and `NODE_ENV=production`. Set `CORS_ORIGIN` to the exact Vercel site origin (no trailing slash). Render supplies `PORT`.
3. Import the repository in Vercel with **Root Directory** `FrontEnd`, framework **Vite**, build command `npm run build`, and output directory `dist`.
4. Set the Vercel environment variable `VITE_API_BASE_URL` to `https://<your-render-service>.onrender.com/api/v1`, then deploy. Redeploy the backend if you change `CORS_ORIGIN`.
5. Check the API at `https://<your-render-service>.onrender.com/api/v1/healthcheck`.

Use an Atlas connection URI for `MONGODB_URL` and configure Atlas network access so the Render service can connect. Keep backend credentials only in Render's environment settings, not in Vercel or source control.

## Available scripts

Run these commands from the corresponding `Backend` or `FrontEnd` directory.

| Project | Command | Description |
| --- | --- | --- |
| Backend | `npm run dev` | Start the API with Nodemon |
| Backend | `npm start` | Start the API |
| Frontend | `npm run dev` | Start the Vite development server |
| Frontend | `npm run build` | Create a production build |
| Frontend | `npm run preview` | Preview the production build |
| Frontend | `npm run lint` | Run ESLint |

## Project structure

```text
Backend/
  src/
    controllers/   Request handlers
    models/        Mongoose models
    routes/        API routes
    middlewares/   Authentication and upload middleware
    utils/         Shared API and Cloudinary utilities
FrontEnd/
  src/
    api/           API clients
    app/           Router, state, and query client
    components/    Reusable UI components
    pages/         Application pages
```

## API route groups

The backend mounts versioned routes at `/api/v1`: `users`, `videos`, `comments`, `likes`, `playlists`, `subscriptions`, `tweets`, `dashboard`, and `healthcheck`.

## Design

[View the project model](https://app.eraser.io/workspace/YtPqZ1VogxGy1jzIDkzj)
