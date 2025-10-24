# Ellogy Process Advisor

A Business Process Mining and Analytics application that analyzes historical process data, creates process maps, and identifies bottlenecks.

## Features

- **Process Discovery**: Automatically discover process flows from event log data
- **Process Visualization**: Interactive process maps showing all paths and transitions
- **Performance Analytics**: Analyze process performance, duration, and frequency
- **Bottleneck Detection**: Identify bottlenecks and inefficiencies in processes
- **Path Analysis**: Recreate and visualize all paths taken through the process

## Technology Stack

- **Frontend**: React with React Flow for process visualization
- **Backend**: FastAPI (Python) for process mining algorithms
- **Analysis**: Process mining algorithms for path extraction and performance analysis

## Project Structure

```
.
├── backend/                # FastAPI backend
│   ├── app/
│   │   ├── main.py        # FastAPI application
│   │   ├── models.py      # Data models
│   │   ├── process_mining.py  # Process mining algorithms
│   │   └── api/           # API routes
│   ├── requirements.txt
│   └── README.md
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   └── App.js
│   ├── package.json
│   └── README.md
└── example_data/          # Sample process data
```

## Getting Started

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend will run on `http://localhost:8000`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:3000`

## Data Format

The application expects event log data in CSV or JSON format with the following fields:

- **case_id**: Unique identifier for each process instance
- **activity**: The activity/step name
- **timestamp**: When the activity occurred (ISO format or timestamp)
- **resource** (optional): Who/what performed the activity
- **additional_data** (optional): Any additional attributes

### Example CSV:

```csv
case_id,activity,timestamp,resource
1,Start,2024-01-01T09:00:00,System
1,Submit Application,2024-01-01T09:15:00,User
1,Review Application,2024-01-01T10:30:00,Reviewer
1,Approve,2024-01-01T11:00:00,Manager
1,End,2024-01-01T11:05:00,System
2,Start,2024-01-01T09:30:00,System
2,Submit Application,2024-01-01T09:45:00,User
2,Review Application,2024-01-01T11:00:00,Reviewer
2,Reject,2024-01-01T11:30:00,Manager
2,End,2024-01-01T11:35:00,System
```

## Usage

1. Start both backend and frontend servers
2. Upload your event log data (CSV or JSON)
3. View the generated process map
4. Analyze performance metrics and bottlenecks
5. Explore different process paths and variations

## License

MIT
