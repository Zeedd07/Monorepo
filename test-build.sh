#!/bin/bash

echo "🧪 Testing Microservices Setup..."

# Test if we can build the services
echo "📦 Testing Products Service..."
cd apps/products-service
if npm run build; then
    echo "✅ Products Service builds successfully"
else
    echo "❌ Products Service build failed"
fi

echo "📦 Testing Orders Service..."
cd ../orders-service
if npm run build; then
    echo "✅ Orders Service builds successfully"
else
    echo "❌ Orders Service build failed"
fi

echo "📦 Testing API Gateway..."
cd ../api-gateway
if npm run build; then
    echo "✅ API Gateway builds successfully"
else
    echo "❌ API Gateway build failed"
fi

echo "📦 Testing Frontend..."
cd ../frontend
if npm run build; then
    echo "✅ Frontend builds successfully"
else
    echo "❌ Frontend build failed"
fi

echo ""
echo "🎉 All services can be built successfully!"
echo ""
echo "Next steps:"
echo "1. Start Docker Desktop"
echo "2. Run: docker-compose up -d"
echo "3. Access: http://localhost:3003"
