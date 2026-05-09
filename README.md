# 🚀 DevOps Project 01 — Dockerized Node.js App with Nginx Reverse Proxy

A production-style project that containerizes a Node.js/Express application and places Nginx in front of it as a reverse proxy, all orchestrated with Docker Compose.

---

## 📁 Project Structure

```
devops-project-01/
├── docker-compose.yml        # Orchestrates all services
├── README.md                 # You are here
├── app/
│   ├── Dockerfile            # Builds the Node.js container
│   ├── index.js              # Express application
│   └── package.json          # Node.js dependencies
└── nginx/
    └── nginx.conf            # Nginx reverse proxy configuration
```

---

## 🧠 Architecture Overview

```
Browser/Client
      │
      ▼
  [ Nginx :80 ]         ← Reverse Proxy (public-facing)
      │
      ▼
[ Node.js :3000 ]       ← App Server (internal only)
```

- **Nginx** is the only service exposed to the outside world on port 80
- **Node.js** is hidden inside Docker's internal network — never directly accessible
- Both services communicate via Docker's internal `webnet` bridge network

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Docker](https://docs.docker.com/get-docker/) `>= 20.x`
- [Docker Compose](https://docs.docker.com/compose/install/) `>= 2.x`

Verify your installations:
```bash
docker --version
docker compose version
```

---

## 🚀 Getting Started

### 1. Clone or create the project
```bash
mkdir devops-project-01 && cd devops-project-01
```

### 2. Build and start all services
```bash
docker compose up --build
```

### 3. Run in detached (background) mode
```bash
docker compose up --build -d
```

### 4. Verify the app is running
Open your browser and visit:

| URL | Expected Response |
|-----|-------------------|
| `http://localhost` | 🚀 Hello from Sampson's Dockerized Node.js App! |
| `http://localhost/health` | `{ "status": "healthy", "timestamp": "..." }` |

---

## 🛠️ Useful Commands

### View running containers
```bash
docker compose ps
```

### View live logs
```bash
docker compose logs -f
```

### View logs for a specific service
```bash
docker compose logs -f app
docker compose logs -f nginx
```

### Stop all services
```bash
docker compose down
```

### Stop and remove volumes
```bash
docker compose down -v
```

### Rebuild a single service
```bash
docker compose up --build app
```

### Shell into a running container
```bash
docker exec -it nodejs_app sh
docker exec -it nginx_proxy sh
```

---

## 📦 Services Explained

### `app` — Node.js/Express Application
| Property | Value |
|----------|-------|
| Base Image | `node:18-alpine` |
| Internal Port | `3000` |
| Restart Policy | `unless-stopped` |
| Runs as | Non-root user (`appuser`) |

**Endpoints:**
- `GET /` — Returns a welcome message
- `GET /health` — Returns health status (used by load balancers/Kubernetes)

### `nginx` — Reverse Proxy
| Property | Value |
|----------|-------|
| Base Image | `nginx:alpine` |
| Exposed Port | `80` |
| Config | `./nginx/nginx.conf` mounted as read-only |
| Restart Policy | `unless-stopped` |

**What Nginx does here:**
- Accepts all incoming traffic on port 80
- Forwards (proxies) requests to the Node.js app on port 3000
- Passes real client IP headers to the app (`X-Real-IP`, `X-Forwarded-For`)

---

## 🔐 Security Best Practices Applied

| Practice | Where Applied |
|----------|---------------|
| Non-root container user | `app/Dockerfile` |
| App not exposed on host | `docker-compose.yml` (no ports on `app`) |
| Nginx config mounted read-only (`:ro`) | `docker-compose.yml` |
| Production-only npm dependencies | `npm install --production` |
| Minimal base images (Alpine) | Both `app` and `nginx` services |

---

## 🐳 Docker Concepts Demonstrated

| Concept | Where |
|--------|-------|
| Multi-stage-ready Dockerfile | `app/Dockerfile` |
| Layer caching optimization | Copy `package.json` before source code |
| Docker Compose networking | `webnet` bridge network |
| Service dependency ordering | `depends_on` in `docker-compose.yml` |
| Volume mounting | Nginx config as a bind mount |
| Restart policies | `unless-stopped` on both services |

---

## 🔄 Development Workflow

1. Make changes to `app/index.js`
2. Rebuild and restart:
```bash
docker compose up --build -d
```
3. Check logs to confirm restart:
```bash
docker compose logs -f app
```

---

## 🌍 Why This Matters for DevOps

This project simulates how real production applications are deployed:

- **Containerization** ensures your app runs the same everywhere — dev, staging, production
- **Nginx as reverse proxy** is standard in every production environment
- **Docker Compose** is the foundation for understanding Kubernetes (the next level)
- **Health endpoints** are required by Kubernetes liveness/readiness probes
- **Non-root users** are enforced by many enterprise security policies

---

## 👨‍💻 Author

**Sampson** — DevOps Engineer in training, on the path to becoming world-class.

---

## 📚 Next Steps

- [ ] Add HTTPS/SSL with Let's Encrypt
- [ ] Add environment variables with `.env` files
- [ ] Set up a CI/CD pipeline with GitHub Actions
- [ ] Deploy to a cloud VM (AWS EC2 / DigitalOcean)
- [ ] Convert to Kubernetes with Helm charts