import pandas as pd
from datetime import datetime
from typing import List, Dict, Tuple, Any
from collections import defaultdict, Counter
from .models import (
    EventLog, ProcessMap, ProcessNode, ProcessEdge,
    ProcessPath, PerformanceMetrics, Bottleneck, ProcessAnalysisResult
)


class ProcessMiner:
    """Process mining engine for analyzing event logs"""

    def __init__(self, events: List[EventLog]):
        self.events = events
        self.df = self._create_dataframe()

    def _create_dataframe(self) -> pd.DataFrame:
        """Convert event logs to pandas DataFrame for analysis"""
        data = []
        for event in self.events:
            data.append({
                'case_id': event.case_id,
                'activity': event.activity,
                'timestamp': pd.to_datetime(event.timestamp),
                'resource': event.resource,
            })
        df = pd.DataFrame(data)
        df = df.sort_values(['case_id', 'timestamp'])
        return df

    def discover_process_map(self) -> ProcessMap:
        """Discover the process map from event logs"""
        nodes = {}
        edges = defaultdict(lambda: {'frequency': 0, 'durations': []})

        # Group by case to find transitions
        for case_id, case_events in self.df.groupby('case_id'):
            activities = case_events['activity'].tolist()
            timestamps = case_events['timestamp'].tolist()

            # Count activities (nodes)
            for activity in activities:
                if activity not in nodes:
                    nodes[activity] = {'frequency': 0, 'durations': []}
                nodes[activity]['frequency'] += 1

            # Find transitions (edges)
            for i in range(len(activities) - 1):
                source = activities[i]
                target = activities[i + 1]
                edge_key = f"{source}->{target}"
                edges[edge_key]['frequency'] += 1

                # Calculate duration
                duration = (timestamps[i + 1] - timestamps[i]).total_seconds()
                edges[edge_key]['durations'].append(duration)

        # Create nodes
        process_nodes = []
        for activity, stats in nodes.items():
            process_nodes.append(ProcessNode(
                id=activity,
                label=activity,
                frequency=stats['frequency'],
                type='start' if activity.lower() == 'start' else
                     'end' if activity.lower() == 'end' else 'activity'
            ))

        # Create edges
        process_edges = []
        for edge_key, stats in edges.items():
            source, target = edge_key.split('->')
            avg_duration = sum(stats['durations']) / len(stats['durations']) if stats['durations'] else 0
            process_edges.append(ProcessEdge(
                source=source,
                target=target,
                frequency=stats['frequency'],
                avg_duration=avg_duration,
                label=f"{stats['frequency']} cases"
            ))

        return ProcessMap(nodes=process_nodes, edges=process_edges)

    def extract_paths(self) -> List[ProcessPath]:
        """Extract all unique paths from the event logs"""
        paths = []

        for case_id, case_events in self.df.groupby('case_id'):
            activities = case_events['activity'].tolist()
            timestamps = case_events['timestamp'].tolist()

            # Calculate duration
            duration = (timestamps[-1] - timestamps[0]).total_seconds()

            paths.append(ProcessPath(
                case_id=str(case_id),
                activities=activities,
                duration=duration,
                timestamps=[ts.isoformat() for ts in timestamps]
            ))

        return paths

    def calculate_performance_metrics(self, paths: List[ProcessPath]) -> PerformanceMetrics:
        """Calculate performance metrics for the process"""
        durations = [path.duration for path in paths]
        all_activities = self.df['activity'].unique().tolist()

        # Find most common path
        path_counter = Counter()
        for path in paths:
            path_key = tuple(path.activities)
            path_counter[path_key] += 1

        most_common = path_counter.most_common(1)
        most_common_path = list(most_common[0][0]) if most_common else []
        most_common_freq = most_common[0][1] if most_common else 0

        # Count unique paths
        unique_paths = len(path_counter)

        return PerformanceMetrics(
            total_cases=len(paths),
            unique_activities=len(all_activities),
            unique_paths=unique_paths,
            avg_case_duration=sum(durations) / len(durations) if durations else 0,
            min_case_duration=min(durations) if durations else 0,
            max_case_duration=max(durations) if durations else 0,
            most_common_path=most_common_path,
            most_common_path_frequency=most_common_freq
        )

    def identify_bottlenecks(self) -> List[Bottleneck]:
        """Identify bottlenecks in the process"""
        bottlenecks = []

        # Calculate waiting time for each activity
        activity_stats = defaultdict(lambda: {'waiting_times': [], 'frequency': 0})

        for case_id, case_events in self.df.groupby('case_id'):
            timestamps = case_events['timestamp'].tolist()
            activities = case_events['activity'].tolist()

            for i in range(len(activities) - 1):
                activity = activities[i]
                waiting_time = (timestamps[i + 1] - timestamps[i]).total_seconds()
                activity_stats[activity]['waiting_times'].append(waiting_time)
                activity_stats[activity]['frequency'] += 1

        # Identify bottlenecks based on waiting time
        all_avg_waiting_times = []
        for activity, stats in activity_stats.items():
            if stats['waiting_times']:
                avg_waiting = sum(stats['waiting_times']) / len(stats['waiting_times'])
                all_avg_waiting_times.append(avg_waiting)

        # Calculate threshold for bottleneck (activities with waiting time > mean + std dev)
        if all_avg_waiting_times:
            mean_waiting = sum(all_avg_waiting_times) / len(all_avg_waiting_times)
            std_dev = (sum((x - mean_waiting) ** 2 for x in all_avg_waiting_times) / len(all_avg_waiting_times)) ** 0.5
            threshold_high = mean_waiting + std_dev
            threshold_medium = mean_waiting + (std_dev / 2)

            for activity, stats in activity_stats.items():
                if stats['waiting_times']:
                    avg_waiting = sum(stats['waiting_times']) / len(stats['waiting_times'])

                    if avg_waiting > threshold_high:
                        severity = "high"
                        description = f"High waiting time detected ({avg_waiting:.2f}s avg)"
                    elif avg_waiting > threshold_medium:
                        severity = "medium"
                        description = f"Moderate waiting time detected ({avg_waiting:.2f}s avg)"
                    else:
                        continue

                    bottlenecks.append(Bottleneck(
                        activity=activity,
                        avg_waiting_time=avg_waiting,
                        frequency=stats['frequency'],
                        severity=severity,
                        description=description
                    ))

            # Sort by severity and waiting time
            bottlenecks.sort(key=lambda x: (x.severity == "high", x.avg_waiting_time), reverse=True)

        return bottlenecks

    def calculate_activity_statistics(self) -> Dict[str, Any]:
        """Calculate detailed statistics for each activity"""
        stats = {}

        for activity in self.df['activity'].unique():
            activity_df = self.df[self.df['activity'] == activity]

            # Resource distribution
            resource_dist = activity_df['resource'].value_counts().to_dict() if 'resource' in activity_df else {}

            stats[activity] = {
                'total_occurrences': len(activity_df),
                'unique_cases': activity_df['case_id'].nunique(),
                'resource_distribution': resource_dist,
            }

        return stats

    def analyze(self) -> ProcessAnalysisResult:
        """Perform complete process analysis"""
        # Discover process map
        process_map = self.discover_process_map()

        # Extract paths
        paths = self.extract_paths()

        # Calculate performance metrics
        performance_metrics = self.calculate_performance_metrics(paths)

        # Identify bottlenecks
        bottlenecks = self.identify_bottlenecks()

        # Calculate activity statistics
        activity_stats = self.calculate_activity_statistics()

        return ProcessAnalysisResult(
            process_map=process_map,
            performance_metrics=performance_metrics,
            bottlenecks=bottlenecks,
            paths=paths,
            activity_statistics=activity_stats
        )


def parse_csv_to_events(csv_content: str) -> List[EventLog]:
    """Parse CSV content to event logs"""
    from io import StringIO
    df = pd.read_csv(StringIO(csv_content))

    events = []
    for _, row in df.iterrows():
        events.append(EventLog(
            case_id=str(row['case_id']),
            activity=str(row['activity']),
            timestamp=str(row['timestamp']),
            resource=str(row.get('resource', '')) if pd.notna(row.get('resource')) else None,
            additional_data=row.to_dict()
        ))

    return events
