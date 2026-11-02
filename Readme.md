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

The backend appends the database name `youtube` to `MONGODB_URL`. Set `CORS_ORIGIN` to the frontend origin when using a different host or port.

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
