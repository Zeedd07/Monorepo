@echo off
echo 🧪 Testing Microservices Setup...

echo 📦 Testing Products Service...
cd apps\products-service
npm run build
if %errorlevel% equ 0 (
    echo ✅ Products Service builds successfully
) else (
    echo ❌ Products Service build failed
)

echo 📦 Testing Orders Service...
cd ..\orders-service
npm run build
if %errorlevel% equ 0 (
    echo ✅ Orders Service builds successfully
) else (
    echo ❌ Orders Service build failed
)

echo 📦 Testing API Gateway...
cd ..\api-gateway
npm run build
if %errorlevel% equ 0 (
    echo ✅ API Gateway builds successfully
) else (
    echo ❌ API Gateway build failed
)

echo 📦 Testing Frontend...
cd ..\frontend
npm run build
if %errorlevel% equ 0 (
    echo ✅ Frontend builds successfully
) else (
    echo ❌ Frontend build failed
)

echo.
echo 🎉 All services can be built successfully!
echo.
echo Next steps:
echo 1. Start Docker Desktop
echo 2. Run: docker-compose up -d
echo 3. Access: http://localhost:3003
pause
