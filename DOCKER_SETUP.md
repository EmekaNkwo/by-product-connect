# Docker Setup Guide

This guide will help you set up the PostgreSQL database using Docker.

## Quick Start

1. **Start the database:**

   ```bash
   npm run docker:up
   ```

   Or manually:

   ```bash
   docker-compose up -d
   ```

2. **Set up the database schema and seed data:**

   ```bash
   npm run db:setup
   ```

   This runs:

   - `npm run db:generate` - Generates Prisma client
   - `npm run db:push` - Pushes schema to database
   - `npm run db:seed` - Seeds database with dummy data

3. **Start the development server:**
   ```bash
   npm run dev
   ```

## Database Configuration

The Docker Compose file sets up PostgreSQL with the following defaults:

- **Container Name**: `byproduct-connect-db`
- **Port**: `5432`
- **Username**: `byproduct_user`
- **Password**: `byproduct_password`
- **Database**: `byproduct_connect`

These are configured in `docker-compose.yml` and match the `.env.example` file.

## Useful Commands

### Start Database

```bash
npm run docker:up
# or
docker-compose up -d
```

### Stop Database

```bash
npm run docker:down
# or
docker-compose down
```

### View Logs

```bash
npm run docker:logs
# or
docker-compose logs -f postgres
```

### Restart Database

```bash
npm run docker:restart
# or
docker-compose restart postgres
```

### Reset Database (WARNING: Deletes all data)

```bash
npm run docker:reset
# or
docker-compose down -v && docker-compose up -d && npm run db:setup
```

## Troubleshooting

### Database won't start

- Check if port 5432 is already in use:
  ```bash
  lsof -i :5432
  ```
- If port is in use, either stop the conflicting service or change the port in `docker-compose.yml`

### Connection refused

- Make sure the container is running:
  ```bash
  docker-compose ps
  ```
- Check the database logs:
  ```bash
  npm run docker:logs
  ```

### Reset everything

If you need to start fresh:

```bash
npm run docker:reset
```

This will:

1. Stop and remove the container and volumes
2. Start a fresh database
3. Set up the schema and seed data

## Data Persistence

Database data is persisted in a Docker volume named `postgres_data`. This means:

- Data persists even if you stop the container
- Data is removed only if you use `docker-compose down -v`

## Production Considerations

For production, you should:

1. Change the default password in `docker-compose.yml`
2. Use environment variables for sensitive data
3. Consider using a managed database service instead of Docker
4. Set up proper backup strategies
