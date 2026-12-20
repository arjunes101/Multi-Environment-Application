# MultiEnv Ticket Management
multienv/
├── docker-compose.yml
├── backend/
│   ├── dev/
│   │   ├── app.py
│   │   ├── requirements.txt
│   │   ├── Dockerfile
│   │   └── .env
│   └── prod/
│       ├── app.py
│       ├── requirements.txt
│       ├── Dockerfile
│       └── .env
└── frontend/
    ├── app.py
    ├── requirements.txt
    ├── Dockerfile
    └── .env
    
Local Docker Compose deployment of a React dashboard, two Flask APIs and MongoDB.

## Prerequisites

Install Docker Desktop with Linux containers and the Compose plugin. Start Docker Desktop and check `docker version` and `docker compose version`. The verified host used Windows with Docker Desktop, WSL 2, Docker Engine 29.6.1 and Compose 5.3.0.

## Quick start

From the repository root:

```powershell
docker compose up -d --build
docker compose ps
```

Open [Dashboard](http://localhost:3000/), [Development](http://localhost:3000/dev) or [Production](http://localhost:3000/prod).

## Architecture and environment

The frontend build uses Node and serves static files with Nginx. Nginx forwards API requests to the two Gunicorn Flask containers over the Compose default network. MongoDB stores development and production tickets in separate databases on a named volume. The backend .env files contain local example connection strings. Port 3000 serves the dashboard, 3001 serves the development backend and 3002 serves the production backend. MongoDB uses port 27017 inside the Compose network.

This deployment uses the local computer, so no EC2 instance or cloud configuration was used. The local database is intended for demonstration. Existing templates allow ticket creation at the backend root URLs. Data persists across container restarts.

Accessing the Application
Frontend: http://localhost:3000/
Development Environment: http://localhost:3001/dev
Production Environment: http://localhost:3002/prod
Security Considerations
Never commit .env files to version control
Use different MongoDB databases for dev and prod
Implement proper authentication
Use secure headers

## Troubleshooting

- If Docker cannot connect, start Docker Desktop and retry.
- If a port is occupied, stop the conflicting application or change the host port mapping.
- If an API returns 500, inspect backend and MongoDB logs and check the MONGO_URI value.
- If frontend routes fail, rebuild the frontend and inspect its logs.
- The React build disables the ESLint webpack plugin to work around a dependency compatibility error encountered during deployment. Run lint separately before further development.

## Stop and restart

```powershell
docker compose stop
docker compose start
docker compose down
```

The named database volume remains after `down`. Rebuild with `docker compose up -d --build` after code changes.

## Screenshot evidence

- [Development dashboard](evidence/development-dashboard.png)
- [Production dashboard](evidence/production-dashboard.png)
- [Development backend](evidence/development-backend.png)
- [Production backend](evidence/production-backend.png)
- [Running Docker containers](evidence/docker-containers.png)
- [Endpoint checks and logs](evidence/verification.txt)

## Database separation

The backends use `tickets_dev` and `tickets_prod` in the MongoDB container. Both use the `todos` collection. The original shared database was copied into each environment using `scripts/copy-legacy-tickets.js`. The original data remains intact. Screenshots show the application content with browser tabs cropped for privacy.
