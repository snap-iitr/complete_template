# Full-Stack Template (React + Express + MySQL + Apache)

A ready-to-use Docker template for full-stack web applications with:

- **Frontend:** React  
- **Backend:** Node.js / Express  
- **Database:** MySQL  
- **Web Server:** Apache  
- Fully **containerized** and easy to start/stop with bash scripts.  

This template is ideal for quickly testing full-stack projects, sharing code, or starting new projects with minimal setup.  

---

## Features

- **Plug-and-play:** Clone the repo and run `./start.sh` to launch the full stack.  
- **Environment-safe:** Database credentials stored in `.env` (ignored by Git) for security.  
- **Persistent storage:** MySQL and frontend build artifacts are stored in Docker volumes.  
- **Healthchecks:** Backend waits until the database is ready before starting.  
- **Customizable:** Replace `frontend` and `backend` folders with your own React/Express code.  

---

## Demo / What You'll See

Once running via `./start.sh`:

- MySQL database is created with a sample `users` table.  
- Backend Express API is accessible on its container port.  
- Frontend React app is served via Apache at `http://localhost`.  
- Sample users are pre-populated:

```text
Alice  - alice@example.com
Bob    - bob@example.com
```

You can immediately replace frontend and backend code to see your own app running.

---

## Getting Started

### Prerequisites

* [Docker](https://www.docker.com/get-started) (Docker Desktop recommended)
* [Docker Compose](https://docs.docker.com/compose/install/)

---

### Setup

1. **Clone the repository**

```bash
git clone https://github.com/snap-iitr/complete_template.git
cd complete_template
```

2. **Create your `.env` file**

Copy the example:

```bash
cp .env.example .env
```

Edit `.env` to set your own database credentials if needed.

---

### Run the Application

```bash
./start.sh
```

This will:

* Start the database, backend, frontend, and Apache containers.
* Initialize MySQL with example tables (`users`) from `backend/db/init.sql`.
* Serve the frontend via Apache at `http://localhost`.

---

### Stop the Application

```bash
./stop.sh
```

This stops all containers and release your database and frontend build volumes.

---

## Project Structure

```
├── apache/           # Apache Dockerfile & configuration
├── backend/          # Express backend code & Dockerfile
│   └── db/           # MySQL init scripts
├── frontend/         # React frontend code & Dockerfile
├── docker-compose.yml
├── .env.example      # Environment variable template
├── start.sh          # Starts all containers
├── stop.sh           # Stops all containers
└── README.md
```

---

## Database

* Example table: `users`
* Sample data:

```text
Alice  - alice@example.com
Bob    - bob@example.com
```

You can replace `backend/db/init.sql` with your own database schema.

---

## How to Use This Template

1. Replace `frontend` with your React app.
2. Replace `backend` with your Express API.
3. Update `.env` if you need different database credentials.
4. Run `./start.sh` to launch your full-stack app immediately in Docker.

---

## Notes

* **Do not commit `.env`**: This contains sensitive credentials.
* Docker volumes (`db_data` and `frontend_dist`) are used to persist database and frontend builds.
* Apache serves the built frontend for production-like setup.
* Database creation is handled automatically by Docker Compose (`MYSQL_DATABASE`). No `USE database` or `CREATE DATABASE` is needed in `init.sql`.

---

## License

MIT License — free to use, modify, and share.

---

## Contribution

Feel free to fork this template, improve it, or use it for your own projects. Pull requests and issues are welcome!

---

<div align="center"> Made with ❤️ by Sourav </div>
