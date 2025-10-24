from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime


class EventLog(BaseModel):
    """Single event in a process"""
    case_id: str
    activity: str
    timestamp: str
    resource: Optional[str] = None
    additional_data: Optional[Dict[str, Any]] = None


class ProcessData(BaseModel):
    """Collection of event logs for analysis"""
    events: List[EventLog]


class ProcessNode(BaseModel):
    """Node in the process map"""
    id: str
    label: str
    type: str = "activity"
    frequency: int = 0
    avg_duration: Optional[float] = None


class ProcessEdge(BaseModel):
    """Edge/transition between nodes"""
    source: str
    target: str
    frequency: int = 0
    avg_duration: Optional[float] = None
    label: Optional[str] = None


class ProcessMap(BaseModel):
    """Complete process map with nodes and edges"""
    nodes: List[ProcessNode]
    edges: List[ProcessEdge]


class ProcessPath(BaseModel):
    """A specific path through the process"""
    case_id: str
    activities: List[str]
    duration: float
    timestamps: List[str]


class PerformanceMetrics(BaseModel):
    """Performance metrics for the process"""
    total_cases: int
    unique_activities: int
    unique_paths: int
    avg_case_duration: float
    min_case_duration: float
    max_case_duration: float
    most_common_path: List[str]
    most_common_path_frequency: int


class Bottleneck(BaseModel):
    """Identified bottleneck in the process"""
    activity: str
    avg_waiting_time: float
    frequency: int
    severity: str  # "high", "medium", "low"
    description: str


class ProcessAnalysisResult(BaseModel):
    """Complete analysis result"""
    process_map: ProcessMap
    performance_metrics: PerformanceMetrics
    bottlenecks: List[Bottleneck]
    paths: List[ProcessPath]
    activity_statistics: Dict[str, Any]
