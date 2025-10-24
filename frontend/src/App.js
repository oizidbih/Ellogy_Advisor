import React, { useState } from 'react';
import './App.css';
import FileUpload from './components/FileUpload';
import ProcessMap from './components/ProcessMap';
import PerformanceMetrics from './components/PerformanceMetrics';
import Bottlenecks from './components/Bottlenecks';
import { processApi } from './services/api';

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError(null);

    try {
      let result;
      const fileExtension = file.name.split('.').pop().toLowerCase();

      if (fileExtension === 'csv') {
        result = await processApi.uploadCSV(file);
      } else if (fileExtension === 'json') {
        result = await processApi.uploadJSON(file);
      } else {
        throw new Error('Unsupported file format. Please upload CSV or JSON files.');
      }

      setAnalysisResult(result);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to analyze file');
      console.error('Upload error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadExample = async () => {
    setLoading(true);
    setError(null);

    try {
      const exampleData = await processApi.getExampleData();
      const result = await processApi.analyzeProcess(exampleData);
      setAnalysisResult(result);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to load example data');
      console.error('Example data error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">📊</span>
            Ellogy Process Advisor
          </h1>
          <p className="app-subtitle">
            Business Process Mining and Analytics
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <FileUpload
            onUpload={handleFileUpload}
            onLoadExample={handleLoadExample}
          />

          {loading && (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p className="loading-text">Analyzing process data...</p>
            </div>
          )}

          {error && (
            <div className="error-container">
              <div className="error-icon">❌</div>
              <p className="error-text">{error}</p>
            </div>
          )}

          {analysisResult && !loading && (
            <div className="results-container">
              <section className="result-section">
                <h2 className="section-title">Process Map</h2>
                <p className="section-description">
                  Visual representation of the process flow with activities and transitions
                </p>
                <ProcessMap processMap={analysisResult.process_map} />
              </section>

              <section className="result-section">
                <PerformanceMetrics
                  metrics={analysisResult.performance_metrics}
                  activityStatistics={analysisResult.activity_statistics}
                />
              </section>

              <section className="result-section">
                <Bottlenecks bottlenecks={analysisResult.bottlenecks} />
              </section>

              {analysisResult.paths && analysisResult.paths.length > 0 && (
                <section className="result-section">
                  <div className="paths-container">
                    <h2 className="section-title">Process Paths</h2>
                    <p className="section-description">
                      All unique paths found in the process data
                    </p>
                    <div className="paths-list">
                      {analysisResult.paths.slice(0, 10).map((path, index) => (
                        <div key={index} className="path-card">
                          <div className="path-header">
                            <span className="path-case-id">Case: {path.case_id}</span>
                            <span className="path-duration">
                              Duration: {(path.duration / 60).toFixed(1)} min
                            </span>
                          </div>
                          <div className="path-activities">
                            {path.activities.map((activity, i) => (
                              <React.Fragment key={i}>
                                <span className="path-activity">{activity}</span>
                                {i < path.activities.length - 1 && (
                                  <span className="path-separator">→</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      ))}
                      {analysisResult.paths.length > 10 && (
                        <p className="paths-more">
                          And {analysisResult.paths.length - 10} more paths...
                        </p>
                      )}
                    </div>
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Ellogy Process Advisor - Analyze, Optimize, Improve</p>
      </footer>
    </div>
  );
}

export default App;
