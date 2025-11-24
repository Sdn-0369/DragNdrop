import React, { useState, useRef, useEffect } from "react";

const AudioDropper = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const cleanupPreview = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl); // free browser memory
      setPreviewUrl(null);
    }
  };

  const handleFiles = (files) => {
    const selected = files[0];
    if (!selected) return;

    if (!selected.type.startsWith("audio/")) {
      setError("Please upload an audio file (mp3, wav, etc.)");
      setFile(null);
      cleanupPreview();
      return;
    }

    setError("");

    // Clean previous preview URL if any
    cleanupPreview();

    const url = URL.createObjectURL(selected);
    setFile(selected);
    setPreviewUrl(url);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDragEnter = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleChange = (event) => {
    handleFiles(event.target.files);
  };

  const handleClick = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  const removeFile = () => {
    setFile(null);
    setError("");
    cleanupPreview();

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  // Extra safety: clean URL if component unmounts
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const dropZoneStyle = {
    border: "2px dashed #888",
    borderRadius: "10px",
    padding: "20px",
    textAlign: "center",
    cursor: "pointer",
    backgroundColor: isDragging ? "#f5f5f5" : "transparent",
    marginTop: "10px",
  };

  const buttonStyle = {
    marginTop: "10px",
    padding: "5px 12px",
    border: "1px solid black",
    borderRadius: "5px",
    cursor: "pointer",
    backgroundColor: "white",
  };

  return (
    <div>
      <div
        style={dropZoneStyle}
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        <p>{isDragging ? "Drop your audio file here..." : "Drag & drop your audio file here"}</p>
        <p>or click to browse</p>
        <input
          ref={inputRef}
          type="file"
          accept="audio/*"
          onChange={handleChange}
          style={{ display: "none" }}
        />
      </div>

      {file && (
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <h3>Selected file</h3>
          <p>{file.name}</p>
          <p>{(file.size / 1024 / 1024).toFixed(2)} MB</p>

          {previewUrl && (
            <audio controls src={previewUrl} style={{ marginTop: "10px" }} />
          )}

          <br />

          <button style={buttonStyle} onClick={removeFile}>
            Remove File
          </button>
        </div>
      )}

      {error && (
        <div style={{ textAlign: "center", marginTop: "10px", color: "red" }}>
          <p>{error}</p>
        </div>
      )}
    </div>
  );
};

export default AudioDropper;
