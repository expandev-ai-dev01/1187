# Sistema de Gerenciamento de Crédito - Backend

Backend API for Credit Management System focused on credit portfolio management, customer registration, and sales control.

## Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: Microsoft SQL Server
- **Architecture**: REST API

## Project Structure

```
src/
├── api/                    # API route handlers
│   └── v1/                 # API Version 1
│       ├── external/       # Public endpoints
│       └── internal/       # Authenticated endpoints
├── routes/                 # Route definitions
├── middleware/             # Express middleware
├── services/               # Business logic
├── utils/                  # Utility functions
├── constants/              # Application constants
├── instances/              # Service instances
└── server.ts               # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- SQL Server instance running
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database credentials and configuration

4. Run database migrations (execute SQL scripts in `database/` folder)

### Development

Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api/v1`

### Building for Production

```bash
npm run build
npm start
```

### Testing

```bash
npm test
npm run test:watch
```

### Linting

```bash
npm run lint
npm run lint:fix
```

## API Documentation

### Base URL

- Development: `http://localhost:3000/api/v1`
- Production: `https://api.yourdomain.com/api/v1`

### Endpoints

#### Health Check
- `GET /health` - Server health status

#### External (Public)
- Authentication and public endpoints will be added as features are implemented

#### Internal (Authenticated)
- Business feature endpoints will be added as features are implemented

## Environment Variables

See `.env.example` for all available configuration options.

## Database

The database layer uses SQL Server with stored procedures for all data operations. Database scripts are located in the `database/` folder and must be executed before starting the application.

## Contributing

Follow the established code patterns and conventions documented in the knowledge base.

## License

ISC