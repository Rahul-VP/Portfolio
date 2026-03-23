@echo off
echo 🚀 Setting up Portfolio Development Environment...

:: Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python is not installed. Please install Python 3.8 or higher.
    pause
    exit /b 1
)

:: Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 16 or higher.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

:: Setup Frontend
echo 📦 Setting up Frontend...
cd frontend
call npm install
if errorlevel 1 (
    echo ❌ Frontend setup failed
    pause
    exit /b 1
)
echo ✅ Frontend setup complete

:: Setup Backend
echo 🐍 Setting up Backend...
cd ..\backend

:: Create virtual environment
python -m venv venv
if errorlevel 1 (
    echo ❌ Failed to create virtual environment
    pause
    exit /b 1
)

:: Activate virtual environment and install dependencies
call venv\Scripts\activate.bat
pip install -r requirements.txt
if errorlevel 1 (
    echo ❌ Backend setup failed
    pause
    exit /b 1
)

echo ✅ Backend setup complete

cd ..
echo 🎉 Setup complete! You can now run:
echo   npm run dev:frontend   # Start React development server
echo   npm run dev:backend    # Start FastAPI development server
pause