# Microservices Application

A comprehensive microservices-based backend using **NestJS** and **MySQL**, with an **API Gateway** and **NextJS frontend**. The system supports **Products** and **Orders** management with full CRUD operations.

## Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   NextJS        │    │   API Gateway   │    │   Products      │
│   Frontend      │◄──►│   (Port 3000)   │◄──►│   Service       │
│   (Port 3003)   │    │                 │    │   (Port 3001)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │   MySQL        │    │   Orders        │
                       │   Database     │◄──►│   Service       │
                       │   (Port 3306)  │    │   (Port 3002)   │
                       └─────────────────┘    └─────────────────┘
```

## Services

### 1. Products Service (Port 3001)
- **CRUD operations** for products
- **Database**: MySQL with TypeORM
- **Features**:
  - Product Code (unique)
  - Product Name
  - Product Description
  - Product Rate/Price
  - Product Image URL
- **API Documentation**: http://localhost:3001/api

### 2. Orders Service (Port 3002)
- **Order management** with customer details
- **Database**: MySQL with TypeORM
- **Features**:
  - Order ID (auto-generated)
  - Customer Details (name, phone)
  - Products with quantities
  - Total Amount calculation
- **API Documentation**: http://localhost:3002/api

### 3. API Gateway (Port 3000)
- **Single entry point** for all microservices
- **Authentication**: JWT with API Key
- **Features**:
  - Request routing to microservices
  - Authentication and authorization
  - API documentation aggregation
- **API Documentation**: http://localhost:3000/api

### 4. Frontend (Port 3003)
- **NextJS** application with TypeScript
- **Features**:
  - Product management interface
  - Order creation and viewing
  - Real-time data updates
  - Responsive design with Tailwind CSS

## Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- npm or yarn

### 1. Clone and Setup
```bash
git clone <repository-url>
cd microservices-app
```

### 2. Start with Docker Compose
```bash
# Production environment
docker-compose up -d

# Development environment (with hot reload)
docker-compose -f docker-compose.dev.yml up
```

### 3. Access the Application
- **Frontend**: http://localhost:3003
- **API Gateway**: http://localhost:3000
- **Products Service**: http://localhost:3001
- **Orders Service**: http://localhost:3002
- **MySQL Database**: localhost:3306

### 4. Authentication
The API Gateway uses API Key authentication. Use one of these keys:
- `admin-api-key` - Full access
- `user-api-key` - Standard access
- `readonly-api-key` - Read-only access

## API Usage

### Authentication
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"apiKey": "admin-api-key"}'
```

### Products API
```bash
# Get all products
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/products

# Create product
curl -X POST http://localhost:3000/products \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "productCode": "PROD001",
    "productName": "Laptop",
    "productDescription": "High-performance laptop",
    "productRate": 999.99,
    "productImage": "https://example.com/laptop.jpg"
  }'
```

### Orders API
```bash
# Get all orders
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/orders

# Create order
curl -X POST http://localhost:3000/orders \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "customerDetails": {
      "name": "John Doe",
      "phone": "+1234567890"
    },
    "products": [
      {
        "productCode": "PROD001",
        "productName": "Laptop",
        "quantity": 1,
        "unitPrice": 999.99,
        "totalPrice": 999.99
      }
    ]
  }'
```

## Development

### Local Development Setup
```bash
# Install dependencies
npm install

# Start individual services
cd apps/products-service && npm run start:dev
cd apps/orders-service && npm run start:dev
cd apps/api-gateway && npm run start:dev
cd apps/frontend && npm run dev
```

### Database Schema
The application automatically creates the following tables:

**Products Table:**
- `id` (Primary Key)
- `product_code` (Unique)
- `product_name`
- `product_description`
- `product_rate`
- `product_image`
- `created_at`
- `updated_at`

**Orders Table:**
- `id` (Primary Key)
- `order_id` (Unique)
- `customer_details` (JSON)
- `products` (JSON)
- `total_amount`
- `created_at`
- `updated_at`

## Docker Commands

```bash
# Build all services
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Clean up (remove volumes)
docker-compose down -v
```

## Environment Variables

### Products Service
- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 3306)
- `DB_USERNAME` - Database username
- `DB_PASSWORD` - Database password
- `DB_DATABASE` - Database name

### Orders Service
- Same database configuration as Products Service

### API Gateway
- `PRODUCTS_SERVICE_URL` - Products service URL
- `ORDERS_SERVICE_URL` - Orders service URL
- `JWT_SECRET` - JWT secret key

### Frontend
- `NEXT_PUBLIC_API_URL` - API Gateway URL

## Features Implemented

✅ **Microservices Architecture**
- Separate services for Products and Orders
- API Gateway for request routing
- Service-to-service communication

✅ **Database Integration**
- MySQL database with TypeORM
- Automatic schema creation
- Data persistence

✅ **Authentication & Authorization**
- JWT-based authentication
- API Key authentication
- Role-based access control

✅ **API Documentation**
- Swagger/OpenAPI documentation
- Interactive API explorer
- Comprehensive endpoint documentation

✅ **Frontend Interface**
- Modern React/NextJS application
- Product management
- Order creation and viewing
- Responsive design

✅ **Containerization**
- Docker containers for all services
- Docker Compose orchestration
- Development and production configurations

✅ **Monorepo Structure**
- Nx workspace for project management
- Shared libraries and configurations
- Centralized dependency management

## Testing

The application includes basic testing configurations for each service. To run tests:

```bash
# Test individual services
cd apps/products-service && npm test
cd apps/orders-service && npm test
cd apps/api-gateway && npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please create an issue in the repository or contact the development team.
