# Mini ERP + CRM Operations Portal

This is a full-stack ERP and CRM application built for a wholesale/distribution company.

## Tech Stack
- **Backend:** Node.js, Express, TypeScript, Prisma, PostgreSQL
- **Frontend:** React, Vite, TypeScript, Vanilla CSS

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose (for the PostgreSQL database)

### 1. Database Setup
A `docker-compose.yml` file is included in the root directory.
Run the following command to start a local PostgreSQL database:
```sh
docker-compose up -d
```

### 2. Backend Setup
Navigate to the `backend` directory:
```sh
cd backend
npm install
```
Environment variables are already pre-configured in `backend/.env` for local development.

Initialize the Prisma schema and database:
```sh
npx prisma db push
npx prisma generate
```

Start the backend server:
```sh
npm run dev
```
The API will run at `http://localhost:5000`.

### 3. Frontend Setup
In a new terminal window, navigate to the `frontend` directory:
```sh
cd frontend
npm install
npm run dev
```
The frontend UI will run at `http://localhost:5173`.

## Features
- **Authentication:** JWT-based login (Role-based system).
- **CRM:** Manage customers (Retail, Wholesale, Distributor) and their statuses.
- **Inventory:** Manage products, unit prices, and stock levels. Tracks stock movements.
- **Sales Challans:** Create challans and confirm them to automatically reduce stock.

## Known Limitations
- The "Create Challan" frontend flow is a placeholder due to time constraints, but the backend API for creating a challan and reducing stock is fully implemented.
- Authentication currently uses plaintext password matching for demonstration purposes. In a real application, `bcrypt` would be used.
- Tests are not fully implemented.

## Assumptions
- The database is PostgreSQL running locally on port 5432.
- The default `admin` credentials to test the DB are `admin:adminpassword`.
