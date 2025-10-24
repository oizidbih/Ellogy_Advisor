import React, { useState } from 'react';
import './FileUpload.css';

const FileUpload = ({ onUpload, onLoadExample }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    setSelectedFile(file);
    onUpload(file);
  };

  return (
    <div className="file-upload-container">
      <div className="upload-section">
        <form
          className={`upload-form ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="file"
            id="file-upload"
            accept=".csv,.json"
            onChange={handleChange}
            className="file-input"
          />
          <label htmlFor="file-upload" className="file-label">
            <div className="upload-icon">📁</div>
            <div className="upload-text">
              {selectedFile ? (
                <>
                  <p className="selected-file">{selectedFile.name}</p>
                  <p className="upload-subtext">File selected - Click to change</p>
                </>
              ) : (
                <>
                  <p className="upload-main-text">
                    Drag and drop your file here or click to browse
                  </p>
                  <p className="upload-subtext">Supports CSV and JSON files</p>
                </>
              )}
            </div>
          </label>
        </form>
      </div>

      <div className="divider">
        <span>OR</span>
      </div>

      <div className="example-section">
        <button className="example-button" onClick={onLoadExample}>
          Load Example Data
        </button>
        <p className="example-text">
          Try the app with sample process data
        </p>
      </div>
    </div>
  );
};

export default FileUpload;
