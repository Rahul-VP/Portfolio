# Portfolio Backend

FastAPI backend for the portfolio website.

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

### Health Check
- `GET /` - Root endpoint
- `GET /api/health` - Health check

### Status Management  
- `POST /api/status` - Create status check
- `GET /api/status` - Get all status checks

### Contact Forms
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get contact messages (admin)

## Development

The API runs on `http://localhost:8000` by default.

API documentation is available at `http://localhost:8000/docs` (Swagger UI).