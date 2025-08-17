@echo off
setlocal enabledelayedexpansion

echo 🚀 Setting up Glasses Dashboard ^& Admin Panel Integration...

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Check if pnpm is installed
pnpm --version >nul 2>&1
if errorlevel 1 (
    echo 📦 Installing pnpm...
    npm install -g pnpm
)

REM Setup Glasses Dashboard
echo 📱 Setting up Glasses Dashboard...
cd glasses-dashboard

REM Check for .env file
if not exist ".env" (
    echo ⚠️  No .env file found in glasses-dashboard
    echo Please create a .env file with your DATABASE_URL:
    echo DATABASE_URL="postgresql://username:password@localhost:5432/glasses_db"
    pause
    exit /b 1
)

echo 📦 Installing dependencies...
call pnpm install

echo 🗄️  Setting up database...
call pnpm db:generate
call pnpm db:push
call pnpm db:seed

echo ✅ Glasses Dashboard setup complete!

REM Setup Lens Admin Panel
echo 🔧 Setting up Lens Admin Panel...
cd ..\lens-admin-panel

REM Check for .env file
if not exist ".env" (
    echo ⚠️  No .env file found in lens-admin-panel
    echo Please create a .env file with your DATABASE_URL:
    echo DATABASE_URL="postgresql://username:password@localhost:5432/glasses_db"
    pause
    exit /b 1
)

echo 📦 Installing dependencies...
call pnpm install

echo 🗄️  Setting up database...
call pnpm db:generate
call pnpm db:push

echo ✅ Lens Admin Panel setup complete!

REM Create start script
echo 📝 Creating start script...
cd ..
(
echo @echo off
echo echo 🚀 Starting both applications...
echo.
echo echo 📱 Starting Glasses Dashboard on http://localhost:3000
echo cd glasses-dashboard
echo start "Glasses Dashboard" cmd /k "pnpm dev"
echo.
echo echo 🔧 Starting Lens Admin Panel on http://localhost:3001
echo cd ..\lens-admin-panel
echo start "Lens Admin Panel" cmd /k "pnpm dev"
echo.
echo echo ✅ Both applications are starting...
echo echo 📱 Glasses Dashboard: http://localhost:3000
echo echo 🔧 Lens Admin Panel: http://localhost:3001
echo echo.
echo echo Press any key to close this window
echo pause ^>nul
) > start-apps.bat

echo.
echo 🎉 Setup complete!
echo.
echo 📋 Next steps:
echo 1. Make sure your PostgreSQL database is running
echo 2. Verify your .env files have the correct DATABASE_URL
echo 3. Run 'start-apps.bat' to start both applications
echo.
echo 🌐 Access your applications:
echo    📱 User Dashboard: http://localhost:3000
echo    🔧 Admin Panel: http://localhost:3001
echo.
echo 📚 For more information, see README.md
pause
