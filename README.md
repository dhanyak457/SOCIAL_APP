# social_media_app (root)

This repository contains a simple social app with a Node/Express backend and a static frontend.

Quick start (PowerShell on Windows):

1. Install root dev dependencies (concurrently + http-server):

   npm install

2. From project root run both backend and frontend concurrently:

   npm run dev

This will:
- run the backend using the existing `backend/package.json` `dev` script (nodemon server.js)
- serve the frontend folder at http://localhost:3000 using `http-server`

Notes and assumptions:
- The project previously failed to run `npm run dev` from the repository root because there was no root `package.json`. A root `package.json` was added to provide a `dev` script that orchestrates starting the backend and serving the frontend.
- If you prefer a single server to serve both frontend and backend, move the frontend build into `backend/public` and update `backend/server.js` to serve static files (recommended for production).
- `npx http-server` is used to avoid adding a separate local install in `frontend/`. If you want a persistent dependency, move `http-server` into `frontend/package.json`.

If anything else needs wiring (CORS, proxying API requests from frontend, or environment variables), tell me what you'd like and I can update the code.
