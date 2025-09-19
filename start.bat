@echo off
REM Microservices Application Startup Script for Windows

echo 🚀 Starting Microservices Application...

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker first.
    pause
    exit /b 1
)

echo 📦 Building and starting all services...

REM Start the application
docker-compose up -d --build

echo ⏳ Waiting for services to start...
timeout /t 10 /nobreak >nul

echo 🔍 Checking service health...

REM Check if services are responding
curl -f http://localhost:3001/api >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Products Service is running ^(http://localhost:3001^)
) else (
    echo ❌ Products Service is not responding
)

curl -f http://localhost:3002/api >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Orders Service is running ^(http://localhost:3002^)
) else (
    echo ❌ Orders Service is not responding
)

curl -f http://localhost:3000/api >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ API Gateway is running ^(http://localhost:3000^)
) else (
    echo ❌ API Gateway is not responding
)

curl -f http://localhost:3003 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Frontend is running ^(http://localhost:3003^)
) else (
    echo ❌ Frontend is not responding
)

echo.
echo 🎉 Application is ready!
echo.
echo 📱 Access Points:
echo    Frontend:     http://localhost:3003
echo    API Gateway:  http://localhost:3000
echo    Products API: http://localhost:3001
echo    Orders API:   http://localhost:3002
echo    MySQL:        localhost:3306
echo.
echo 📚 API Documentation:
echo    API Gateway:  http://localhost:3000/api
echo    Products:     http://localhost:3001/api
echo    Orders:       http://localhost:3002/api
echo.
echo 🔑 Authentication:
echo    Use API Key: admin-api-key
echo.
echo 📋 Useful Commands:
echo    View logs:    docker-compose logs -f
echo    Stop all:     docker-compose down
echo    Restart:      docker-compose restart
echo.
pause
