#!/bin/bash

# Portfolio Development Setup Script

echo "🚀 Setting up Portfolio Development Environment..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Setup Frontend
echo "📦 Setting up Frontend..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Frontend setup failed"
    exit 1
fi
echo "✅ Frontend setup complete"

# Setup Backend
echo "🐍 Setting up Backend..."
cd ../backend

# Create virtual environment
python3 -m venv venv
if [ $? -ne 0 ]; then
    echo "❌ Failed to create virtual environment"
    exit 1
fi

# Activate virtual environment and install dependencies
source venv/bin/activate
pip install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "❌ Backend setup failed"
    exit 1
fi

echo "✅ Backend setup complete"

cd ..
echo "🎉 Setup complete! You can now run:"
echo "  npm run dev:frontend   # Start React development server"
echo "  npm run dev:backend    # Start FastAPI development server"