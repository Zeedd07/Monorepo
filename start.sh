#!/bin/bash

# Microservices Application Startup Script

echo "🚀 Starting Microservices Application..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "📦 Building and starting all services..."

# Start the application
docker-compose up -d --build

echo "⏳ Waiting for services to start..."
sleep 10

# Check service health
echo "🔍 Checking service health..."

# Check MySQL
if docker-compose exec mysql mysqladmin ping -h localhost --silent; then
    echo "✅ MySQL is running"
else
    echo "❌ MySQL is not responding"
fi

# Check Products Service
if curl -f http://localhost:3001/api > /dev/null 2>&1; then
    echo "✅ Products Service is running (http://localhost:3001)"
else
    echo "❌ Products Service is not responding"
fi

# Check Orders Service
if curl -f http://localhost:3002/api > /dev/null 2>&1; then
    echo "✅ Orders Service is running (http://localhost:3002)"
else
    echo "❌ Orders Service is not responding"
fi

# Check API Gateway
if curl -f http://localhost:3000/api > /dev/null 2>&1; then
    echo "✅ API Gateway is running (http://localhost:3000)"
else
    echo "❌ API Gateway is not responding"
fi

# Check Frontend
if curl -f http://localhost:3003 > /dev/null 2>&1; then
    echo "✅ Frontend is running (http://localhost:3003)"
else
    echo "❌ Frontend is not responding"
fi

echo ""
echo "🎉 Application is ready!"
echo ""
echo "📱 Access Points:"
echo "   Frontend:     http://localhost:3003"
echo "   API Gateway:  http://localhost:3000"
echo "   Products API: http://localhost:3001"
echo "   Orders API:   http://localhost:3002"
echo "   MySQL:        localhost:3306"
echo ""
echo "📚 API Documentation:"
echo "   API Gateway:  http://localhost:3000/api"
echo "   Products:     http://localhost:3001/api"
echo "   Orders:       http://localhost:3002/api"
echo ""
echo "🔑 Authentication:"
echo "   Use API Key: admin-api-key"
echo ""
echo "📋 Useful Commands:"
echo "   View logs:    docker-compose logs -f"
echo "   Stop all:     docker-compose down"
echo "   Restart:      docker-compose restart"
echo ""
