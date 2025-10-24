import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import './PerformanceMetrics.css';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const PerformanceMetrics = ({ metrics, activityStatistics }) => {
  if (!metrics) {
    return null;
  }

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds.toFixed(1)}s`;
    if (seconds < 3600) return `${(seconds / 60).toFixed(1)}m`;
    return `${(seconds / 3600).toFixed(1)}h`;
  };

  // Prepare data for activity frequency chart
  const activityData = Object.entries(activityStatistics || {}).map(([activity, stats]) => ({
    name: activity,
    occurrences: stats.total_occurrences,
  }));

  return (
    <div className="performance-metrics">
      <h2 className="metrics-title">Performance Metrics</h2>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon">📊</div>
          <div className="metric-content">
            <div className="metric-value">{metrics.total_cases}</div>
            <div className="metric-label">Total Cases</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">🔄</div>
          <div className="metric-content">
            <div className="metric-value">{metrics.unique_activities}</div>
            <div className="metric-label">Unique Activities</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">🛤️</div>
          <div className="metric-content">
            <div className="metric-value">{metrics.unique_paths}</div>
            <div className="metric-label">Unique Paths</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">⏱️</div>
          <div className="metric-content">
            <div className="metric-value">{formatDuration(metrics.avg_case_duration)}</div>
            <div className="metric-label">Avg Duration</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">⚡</div>
          <div className="metric-content">
            <div className="metric-value">{formatDuration(metrics.min_case_duration)}</div>
            <div className="metric-label">Min Duration</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">🐌</div>
          <div className="metric-content">
            <div className="metric-value">{formatDuration(metrics.max_case_duration)}</div>
            <div className="metric-label">Max Duration</div>
          </div>
        </div>
      </div>

      {metrics.most_common_path && metrics.most_common_path.length > 0 && (
        <div className="common-path-section">
          <h3>Most Common Path ({metrics.most_common_path_frequency} cases)</h3>
          <div className="path-flow">
            {metrics.most_common_path.map((activity, index) => (
              <React.Fragment key={index}>
                <div className="path-step">{activity}</div>
                {index < metrics.most_common_path.length - 1 && (
                  <div className="path-arrow">→</div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {activityData.length > 0 && (
        <div className="charts-section">
          <h3>Activity Frequency Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="occurrences" fill="#2196F3" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default PerformanceMetrics;
