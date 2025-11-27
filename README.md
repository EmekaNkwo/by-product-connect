# By-Product Connect

A B2B marketplace for agricultural processing waste and by-products, connecting waste generators with potential users to create a circular economy.

## Features

- **By-Product Listing & Discovery**: Browse and search through 50+ by-product listings with detailed specifications
- **Smart Matching Algorithm**: AI-powered matching considering compatibility, proximity, volume, timing, and quality
- **Logistics Coordination**: Route planning, load consolidation, and cost estimation
- **Quality Verification**: Sample testing protocols and certification tracking
- **Sustainability Dashboard**: Track waste diversion, carbon reduction, and circular economy impact
- **Transaction Tracking**: Complete transaction and payment management system

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, TailwindCSS
- **Backend**: Node.js API routes
- **Database**: PostgreSQL with Prisma ORM
- **Mapping**: Leaflet (OpenStreetMap)
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js 18+
- Docker and Docker Compose (for database)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd by-product-connect
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

The `.env.example` file includes the Docker database configuration. If you're using Docker (recommended), the DATABASE_URL is already configured.

4. Start the PostgreSQL database with Docker:

```bash
# Start the database container
docker-compose up -d

# Check if the database is running
docker-compose ps
```

The database will be available at `localhost:5432` with:

- Username: `byproduct_user`
- Password: `byproduct_password`
- Database: `byproduct_connect`

5. Set up the database:

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed database with dummy data
npm run db:seed
```

6. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Docker Commands

```bash
# Start the database
docker-compose up -d

# Stop the database
docker-compose down

# View database logs
docker-compose logs -f postgres

# Restart the database
docker-compose restart postgres

# Remove database and volumes (WARNING: deletes all data)
docker-compose down -v
```

### Alternative: Local PostgreSQL

If you prefer to use a local PostgreSQL installation instead of Docker:

1. Install PostgreSQL locally
2. Create a database named `byproduct_connect`
3. Update the `DATABASE_URL` in your `.env` file to match your local setup

## Database Schema

The application uses the following main models:

- **User**: Processors, buyers, and admins
- **Listing**: By-product listings with specifications
- **Match**: Smart matching results
- **Transaction**: Purchase transactions
- **Logistics**: Route planning and transport coordination
- **QualityCheck**: Quality verification records
- **Certification**: User certifications
- **SustainabilityMetric**: Environmental impact metrics

## API Routes

### Listings

- `GET /api/listings` - Get all listings with filters
- `GET /api/listings/[id]` - Get listing details
- `POST /api/listings` - Create new listing
- `GET /api/listings/categories` - Get all categories

### Matches

- `POST /api/matches` - Find matches for a buyer
- `GET /api/matches/listing/[listingId]` - Get matches for a listing
- `POST /api/matches/[matchId]/accept` - Accept a match

### Transactions

- `GET /api/transactions` - Get transactions with filters
- `POST /api/transactions` - Create transaction
- `GET /api/transactions/[id]` - Get transaction details
- `PUT /api/transactions/[id]/payment` - Update payment status

### Logistics

- `GET /api/logistics` - Get logistics records
- `POST /api/logistics` - Create logistics record
- `POST /api/logistics/consolidate` - Find consolidation opportunities
- `POST /api/logistics/plan-route` - Plan optimized route

### Quality

- `POST /api/quality` - Create quality check
- `GET /api/quality/[id]` - Get quality check
- `PUT /api/quality/[id]` - Update quality check status
- `GET /api/quality/transaction/[transactionId]` - Get quality checks for transaction

### Sustainability

- `GET /api/sustainability/metrics` - Get sustainability metrics
- `GET /api/sustainability/timeseries` - Get time series data

## Dummy Data

The seed script creates:

- 20+ processor profiles (juice companies, breweries, mills, etc.)
- 15+ buyer profiles (animal feed companies, biofuel plants, compost facilities)
- 50+ by-product listings with detailed specifications
- Historical transaction data
- Quality checks and certifications
- Sustainability metrics

## Project Structure

```
by-product-connect/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard page
│   ├── listings/          # Listing pages
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── listings/         # Listing-specific components
│   ├── map/              # Map components
│   └── ui/               # Reusable UI components
├── lib/                  # Utilities and services
│   ├── services/         # Business logic services
│   └── prisma.ts         # Prisma client
└── prisma/               # Database schema and seeds
```

## Development

- Business logic is separated into service classes (no logic in page components)
- Reusable UI components in `components/ui/`
- Type-safe API routes with TypeScript
- Comprehensive error handling

## License

MIT
