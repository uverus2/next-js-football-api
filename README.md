# Next Football API

Just a random project to practice NextJS App Router with a PostgreSQL database using Drizzle ORM.

A Next.js application for football data with PostgreSQL database. A simple docker setup is provided for easy local development.
There is a Dockefile for deployment but no deployment scripts are included.

## Prerequisites

- Docker
- Docker Compose

## Setup

1. Clone the repository
2. Create a `.env` file in the root directory with your environment variables (see below)
3. Start the application

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/football
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3000
```

#### Generating NEXTAUTH_SECRET

The `NEXTAUTH_SECRET` is used to encrypt tokens and email verification hashes. Generate a secure random string by doing:

**Using OpenSSL (recommended):**
```bash
openssl rand -base64 32
```

Copy the generated string and add it to your `.env` file as the value for `NEXTAUTH_SECRET`.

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
