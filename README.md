# Next Football API

A Next.js application for football data with PostgreSQL database.

## Prerequisites

- Docker
- Docker Compose

## Setup

1. Clone the repository
2. Create a `.env` file in the root directory with your environment variables
3. Start the application

## Running with Docker

Start the application and database:

```bash
make start
```

This will:
- Build and start the Next.js app (port 3000)
- Start PostgreSQL database (port 5432)

Access the application at `http://localhost:3000`

## Database Setup (Drizzle)

The database migrations are located in `db/migrations/`. When you start the application with Docker, the database will be available, but you may need to run migrations:

```bash
npm run migrate
```

To generate new migrations after schema changes:

```bash
npm run generate
```

## Stopping the Application

Stop containers:

```bash
make down
```

Stop containers and remove volumes (clears database):

```bash
make down-with-volumes
```

## Development Without Docker

If you prefer running without Docker:

```bash
npm install
npm run dev
```

Make sure to update `DATABASE_URL` in your `.env` file to point to your local PostgreSQL instance.
