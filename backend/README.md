# Ellogy Process Advisor - Backend

FastAPI backend for Business Process Mining and Analytics.

## Features

- Process discovery from event logs
- Process map generation
- Performance metrics calculation
- Bottleneck detection
- Path analysis and visualization

## Installation

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Server

```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### GET /
Root endpoint with API information

### GET /health
Health check endpoint

### POST /api/analyze
Analyze process data from JSON payload

### POST /api/upload/csv
Upload and analyze CSV file

### POST /api/upload/json
Upload and analyze JSON file

### GET /api/example
Get example event log data

## Data Format

### Event Log Structure

```json
{
  "case_id": "unique_case_identifier",
  "activity": "activity_name",
  "timestamp": "2024-01-01T09:00:00",
  "resource": "resource_name",
  "additional_data": {}
}
```

### CSV Format

```csv
case_id,activity,timestamp,resource
1,Start,2024-01-01T09:00:00,System
1,Submit,2024-01-01T09:15:00,User
```

## Process Mining Algorithms

The backend implements several process mining algorithms:

1. **Process Discovery**: Extracts process models from event logs
2. **Performance Analysis**: Calculates duration, frequency, and throughput metrics
3. **Bottleneck Detection**: Identifies activities with high waiting times
4. **Path Analysis**: Extracts and analyzes unique process paths

## Development

To run tests:
```bash
pytest
```

To format code:
```bash
black app/
```

## License

MIT
