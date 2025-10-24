import React from 'react';
import './Bottlenecks.css';

const Bottlenecks = ({ bottlenecks }) => {
  if (!bottlenecks || bottlenecks.length === 0) {
    return (
      <div className="bottlenecks-container">
        <h2 className="bottlenecks-title">Bottleneck Analysis</h2>
        <div className="no-bottlenecks">
          <div className="success-icon">✓</div>
          <p>No significant bottlenecks detected!</p>
          <p className="success-subtext">Your process is running smoothly.</p>
        </div>
      </div>
    );
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return '#f44336';
      case 'medium':
        return '#ff9800';
      case 'low':
        return '#ffc107';
      default:
        return '#9e9e9e';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return '🔴';
      case 'medium':
        return '🟡';
      case 'low':
        return '🟢';
      default:
        return '⚪';
    }
  };

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds.toFixed(1)}s`;
    if (seconds < 3600) return `${(seconds / 60).toFixed(1)}m`;
    return `${(seconds / 3600).toFixed(1)}h`;
  };

  return (
    <div className="bottlenecks-container">
      <h2 className="bottlenecks-title">Bottleneck Analysis</h2>
      <div className="bottlenecks-warning">
        <span className="warning-icon">⚠️</span>
        <span>{bottlenecks.length} bottleneck(s) detected in the process</span>
      </div>

      <div className="bottlenecks-list">
        {bottlenecks.map((bottleneck, index) => (
          <div
            key={index}
            className="bottleneck-card"
            style={{ borderLeftColor: getSeverityColor(bottleneck.severity) }}
          >
            <div className="bottleneck-header">
              <div className="bottleneck-activity">
                <span className="severity-icon">
                  {getSeverityIcon(bottleneck.severity)}
                </span>
                <span className="activity-name">{bottleneck.activity}</span>
              </div>
              <div
                className="severity-badge"
                style={{ backgroundColor: getSeverityColor(bottleneck.severity) }}
              >
                {bottleneck.severity.toUpperCase()}
              </div>
            </div>

            <div className="bottleneck-details">
              <div className="detail-item">
                <span className="detail-label">Avg Waiting Time:</span>
                <span className="detail-value">
                  {formatDuration(bottleneck.avg_waiting_time)}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Frequency:</span>
                <span className="detail-value">{bottleneck.frequency} times</span>
              </div>
            </div>

            <div className="bottleneck-description">
              <p>{bottleneck.description}</p>
            </div>

            <div className="bottleneck-recommendations">
              <h4>Recommendations:</h4>
              <ul>
                <li>Review resource allocation for this activity</li>
                <li>Consider automation or optimization opportunities</li>
                <li>Analyze patterns in high-duration cases</li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bottlenecks;
