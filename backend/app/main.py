from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import json

from .models import ProcessData, ProcessAnalysisResult, EventLog
from .process_mining import ProcessMiner, parse_csv_to_events

app = FastAPI(
    title="Ellogy Process Advisor API",
    description="API for Business Process Mining and Analytics",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Ellogy Process Advisor API",
        "version": "1.0.0",
        "endpoints": {
            "health": "/health",
            "analyze": "/api/analyze",
            "upload_csv": "/api/upload/csv",
            "upload_json": "/api/upload/json"
        }
    }


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "Ellogy Process Advisor"}


@app.post("/api/analyze", response_model=ProcessAnalysisResult)
async def analyze_process(data: ProcessData):
    """
    Analyze process data and return complete analysis results

    Expected JSON format:
    {
        "events": [
            {
                "case_id": "1",
                "activity": "Start",
                "timestamp": "2024-01-01T09:00:00",
                "resource": "System"
            },
            ...
        ]
    }
    """
    try:
        if not data.events:
            raise HTTPException(status_code=400, detail="No events provided")

        # Perform process mining
        miner = ProcessMiner(data.events)
        result = miner.analyze()

        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@app.post("/api/upload/csv", response_model=ProcessAnalysisResult)
async def upload_csv(file: UploadFile = File(...)):
    """
    Upload CSV file for process analysis

    Expected CSV format:
    case_id,activity,timestamp,resource
    1,Start,2024-01-01T09:00:00,System
    1,Submit,2024-01-01T09:15:00,User
    ...
    """
    try:
        # Read file content
        content = await file.read()
        csv_content = content.decode('utf-8')

        # Parse CSV to events
        events = parse_csv_to_events(csv_content)

        if not events:
            raise HTTPException(status_code=400, detail="No valid events found in CSV")

        # Perform process mining
        miner = ProcessMiner(events)
        result = miner.analyze()

        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"CSV processing failed: {str(e)}")


@app.post("/api/upload/json", response_model=ProcessAnalysisResult)
async def upload_json(file: UploadFile = File(...)):
    """
    Upload JSON file for process analysis

    Expected JSON format:
    {
        "events": [
            {
                "case_id": "1",
                "activity": "Start",
                "timestamp": "2024-01-01T09:00:00",
                "resource": "System"
            },
            ...
        ]
    }
    """
    try:
        # Read file content
        content = await file.read()
        json_data = json.loads(content)

        # Parse JSON to ProcessData
        if isinstance(json_data, dict) and 'events' in json_data:
            data = ProcessData(**json_data)
        elif isinstance(json_data, list):
            # If it's an array of events
            data = ProcessData(events=[EventLog(**event) for event in json_data])
        else:
            raise HTTPException(status_code=400, detail="Invalid JSON format")

        if not data.events:
            raise HTTPException(status_code=400, detail="No events provided")

        # Perform process mining
        miner = ProcessMiner(data.events)
        result = miner.analyze()

        return result

    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid JSON file")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"JSON processing failed: {str(e)}")


@app.get("/api/example")
async def get_example_data():
    """Get example event log data"""
    example_events = [
        {
            "case_id": "1",
            "activity": "Start",
            "timestamp": "2024-01-01T09:00:00",
            "resource": "System"
        },
        {
            "case_id": "1",
            "activity": "Submit Application",
            "timestamp": "2024-01-01T09:15:00",
            "resource": "User"
        },
        {
            "case_id": "1",
            "activity": "Review Application",
            "timestamp": "2024-01-01T10:30:00",
            "resource": "Reviewer"
        },
        {
            "case_id": "1",
            "activity": "Approve",
            "timestamp": "2024-01-01T11:00:00",
            "resource": "Manager"
        },
        {
            "case_id": "1",
            "activity": "End",
            "timestamp": "2024-01-01T11:05:00",
            "resource": "System"
        },
        {
            "case_id": "2",
            "activity": "Start",
            "timestamp": "2024-01-01T09:30:00",
            "resource": "System"
        },
        {
            "case_id": "2",
            "activity": "Submit Application",
            "timestamp": "2024-01-01T09:45:00",
            "resource": "User"
        },
        {
            "case_id": "2",
            "activity": "Review Application",
            "timestamp": "2024-01-01T11:00:00",
            "resource": "Reviewer"
        },
        {
            "case_id": "2",
            "activity": "Reject",
            "timestamp": "2024-01-01T11:30:00",
            "resource": "Manager"
        },
        {
            "case_id": "2",
            "activity": "End",
            "timestamp": "2024-01-01T11:35:00",
            "resource": "System"
        }
    ]

    return {"events": example_events}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
