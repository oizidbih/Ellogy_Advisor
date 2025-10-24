# Ellogy Process Advisor - Usage Guide

## Quick Start

### 1. Start the Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend will be available at: `http://localhost:8000`

### 2. Start the Frontend

In a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend will be available at: `http://localhost:3000`

## Using the Application

### Step 1: Prepare Your Data

Your process data should contain event logs with:
- **case_id**: Unique identifier for each process instance
- **activity**: Name of the activity/step
- **timestamp**: When the activity occurred
- **resource** (optional): Who/what performed the activity

### Step 2: Upload Data

You can either:

**Option A: Upload your own file**
1. Click or drag-and-drop a CSV or JSON file
2. Wait for the analysis to complete
3. View the results

**Option B: Try example data**
1. Click "Load Example Data"
2. Explore the features with sample data

### Step 3: Analyze Results

#### Process Map
- Interactive visualization of your process flow
- Node size/color indicates activity type (start, end, regular)
- Edge thickness shows frequency
- Labels show case count and average duration
- Use mouse to pan, zoom, and explore

#### Performance Metrics
- Total cases processed
- Number of unique activities
- Unique paths discovered
- Average, minimum, and maximum case durations
- Most common path through the process
- Activity frequency distribution chart

#### Bottleneck Analysis
- Identifies activities with high waiting times
- Severity levels: High (red), Medium (yellow), Low (green)
- Recommendations for improvement
- Frequency of occurrence

#### Process Paths
- View individual case paths
- See exact activities and durations
- Compare different process variations

## Example CSV File

```csv
case_id,activity,timestamp,resource
1,Start,2024-01-01T09:00:00,System
1,Submit Application,2024-01-01T09:15:00,User
1,Review Application,2024-01-01T10:30:00,Reviewer
1,Approve,2024-01-01T11:00:00,Manager
1,End,2024-01-01T11:05:00,System
```

## Example JSON File

```json
{
  "events": [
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
    }
  ]
}
```

## Use Cases

### 1. Business Process Optimization
- Identify bottlenecks in your workflows
- Find inefficient process steps
- Optimize resource allocation

### 2. Process Compliance
- Verify processes follow expected paths
- Identify deviations and exceptions
- Monitor process adherence

### 3. Performance Analysis
- Track process execution times
- Compare different process variations
- Monitor trends over time

### 4. Process Discovery
- Automatically discover actual process flows
- Compare expected vs. actual processes
- Identify hidden patterns

## Tips for Best Results

1. **Data Quality**: Ensure your timestamps are accurate and in ISO format
2. **Completeness**: Include all process steps for complete analysis
3. **Consistency**: Use consistent activity names across cases
4. **Volume**: More cases provide better insights (recommended: 10+ cases)
5. **Resources**: Include resource information for better analysis

## Troubleshooting

### Backend won't start
- Check if port 8000 is available
- Verify Python dependencies are installed
- Check Python version (3.8+ required)

### Frontend won't start
- Check if port 3000 is available
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

### Upload fails
- Verify file format (CSV or JSON)
- Check data structure matches examples
- Ensure timestamps are in ISO format
- Look for error messages in browser console

### Analysis incomplete
- Check if backend is running
- Verify data contains required fields
- Look at backend logs for errors

## API Documentation

For direct API usage, visit: `http://localhost:8000/docs`

## Support

For issues or questions, please check:
1. README.md files in backend/ and frontend/
2. Example data in example_data/
3. API documentation at /docs endpoint
