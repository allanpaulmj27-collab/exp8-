# Deploying the backend to Render

This repo contains an Express backend suitable for hosting on Render.

Quick checklist before deploying:

1. Push your repository to GitHub (or connect your existing repo to Render).
2. In the Render dashboard, create a new Web Service and connect the GitHub repo and branch (e.g., `main`).
3. Build & start commands:
   - Build Command: `npm install`
   - Start Command: `npm start` (this project already has a `start` script)
4. Environment variables (set these in Render's Dashboard -> Environment):
   - Either set `MONGODB_URI` to the full Atlas connection string (recommended),
     e.g. `mongodb+srv://allan_1234:YOUR_PASSWORD@cluster0.lkitjdb.mongodb.net/marketplace?appName=Cluster0`
   - OR set `MONGODB_URI_TEMPLATE` and `DB_PASSWORD`:
     - `MONGODB_URI_TEMPLATE=mongodb+srv://allan_1234:<db_password>@cluster0.lkitjdb.mongodb.net/marketplace?appName=Cluster0`
     - `DB_PASSWORD=your_db_password_here`
5. Optionally set `NODE_ENV=production` and any other secrets you need.

Notes and tips
- The app uses `process.env.PORT` so Render's provided port will be used automatically.
- Do not commit `.env` to source control. A `.gitignore` entry was added for `.env`.
- If you prefer Infrastructure as Code, a `render.yaml` manifest is included. It does not contain secrets; add them in the Render UI or use Render secrets.

Troubleshooting
- If deployment fails with MongoDB authentication errors, double-check the Atlas user, password, IP/network access, and that the connection string's database name is correct.
- If you see `ECONNREFUSED` locally, start MongoDB locally or switch to a working Atlas URI.

Example: Deploy steps in Render UI
1. New -> Web Service -> Connect Repo -> Select branch
2. Set the build & start commands above
3. Under Environment, add `MONGODB_URI` (or template + DB_PASSWORD)
4. Create the service and wait for the first deploy logs to show `Server running on http://0.0.0.0:<PORT>`

If you want, I can:
- Create a `.dockerignore` and `Dockerfile` for container-based deploys.
- Add a health-check endpoint (e.g., `/health`) and a startup check to fail fast when env vars are missing.
