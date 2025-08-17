#!/bin/bash

# Glasses Dashboard & Admin Panel Setup Script

echo "🚀 Setting up Glasses Dashboard & Admin Panel Integration..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "📦 Installing pnpm..."
    npm install -g pnpm
fi

# Function to check if .env file exists
check_env_file() {
    local dir=$1
    if [ ! -f "$dir/.env" ]; then
        echo "⚠️  No .env file found in $dir"
        echo "Please create a .env file with your DATABASE_URL:"
        echo "DATABASE_URL=\"postgresql://username:password@localhost:5432/glasses_db\""
        return 1
    fi
    return 0
}

# Setup Glasses Dashboard
echo "📱 Setting up Glasses Dashboard..."
cd glasses-dashboard

# Check for .env file
if ! check_env_file "."; then
    echo "Please create .env file and run this script again."
    exit 1
fi

echo "📦 Installing dependencies..."
pnpm install

echo "🗄️  Setting up database..."
pnpm db:generate
pnpm db:push
pnpm db:seed

echo "✅ Glasses Dashboard setup complete!"

# Setup Lens Admin Panel
echo "🔧 Setting up Lens Admin Panel..."
cd ../lens-admin-panel

# Check for .env file
if ! check_env_file "."; then
    echo "Please create .env file and run this script again."
    exit 1
fi

echo "📦 Installing dependencies..."
pnpm install

echo "🗄️  Setting up database..."
pnpm db:generate
pnpm db:push

echo "✅ Lens Admin Panel setup complete!"

# Create start script
echo "📝 Creating start script..."
cd ..
cat > start-apps.sh << 'EOF'
#!/bin/bash

echo "🚀 Starting both applications..."

# Start Glasses Dashboard in background
echo "📱 Starting Glasses Dashboard on http://localhost:3000"
cd glasses-dashboard
pnpm dev &
DASHBOARD_PID=$!

# Start Lens Admin Panel in background
echo "🔧 Starting Lens Admin Panel on http://localhost:3001"
cd ../lens-admin-panel
pnpm dev &
ADMIN_PID=$!

echo "✅ Both applications are starting..."
echo "📱 Glasses Dashboard: http://localhost:3000"
echo "🔧 Lens Admin Panel: http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop both applications"

# Wait for user to stop
trap "echo '🛑 Stopping applications...'; kill $DASHBOARD_PID $ADMIN_PID; exit" INT
wait
EOF

chmod +x start-apps.sh

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Make sure your PostgreSQL database is running"
echo "2. Verify your .env files have the correct DATABASE_URL"
echo "3. Run './start-apps.sh' to start both applications"
echo ""
echo "🌐 Access your applications:"
echo "   📱 User Dashboard: http://localhost:3000"
echo "   🔧 Admin Panel: http://localhost:3001"
echo ""
echo "📚 For more information, see README.md"
