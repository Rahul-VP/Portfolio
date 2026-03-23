# Portfolio Website

A modern, responsive portfolio website built with React frontend and FastAPI backend.

## Project Structure

```
Portfolio/
├── frontend_new/          # React.js frontend application
│   ├── src/              # Source code
│   ├── public/           # Static assets
│   ├── build/            # Production build
│   ├── node_modules/     # Frontend dependencies
│   └── package.json      # Frontend dependencies & scripts
├── backend/              # FastAPI backend application  
│   ├── main.py          # FastAPI application
│   ├── requirements.txt # Python dependencies
│   └── README.md        # Backend documentation
├── docs/                # Documentation (if any)
└── README.md           # This file
```

## Quick Start

### Frontend (React)

1. Navigate to frontend directory:
```bash
cd frontend_new
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

### Backend (FastAPI)

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Start development server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at `http://localhost:8000`

## Features

### Frontend
- 🎨 Modern, responsive design using Tailwind CSS
- 🌙 Dark/light theme support  
- 📱 Mobile-friendly interface
- ⚡ Fast performance with React 19
- 🧩 Reusable UI components with Radix UI
- 🎭 Smooth animations and transitions
- 📧 Contact form with validation

### Backend
- 🚀 FastAPI for high-performance API
- 📊 RESTful API endpoints
- 🔒 CORS configuration for frontend integration
- 📝 Automatic API documentation (Swagger)
- 🐍 Modern Python with type hints
- 💾 In-memory storage (easily replaceable with database)

## Technology Stack

### Frontend
- **React 19** - User interface framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Headless UI components
- **Lucide React** - Beautiful icons
- **React Hook Form** - Form handling
- **Axios** - HTTP client

### Backend
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation
- **Python 3.8+** - Programming language

## Development

### Running Both Services

1. Start the backend server (Terminal 1):
```bash
cd backend && uvicorn main:app --reload
```

2. Start the frontend server (Terminal 2):
```bash
cd frontend_new && npm start
```

### Building for Production

#### Frontend
```bash
cd frontend_new && npm run build
```

#### Backend
The FastAPI backend can be deployed using any ASGI server like Uvicorn, Gunicorn, or Docker.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

Rahul V P - rahulvpoojari08@gmail.com

Project Link: [https://github.com/rahulvp/portfolio](https://github.com/rahulvp/portfolio)