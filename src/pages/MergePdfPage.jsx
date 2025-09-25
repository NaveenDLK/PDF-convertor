import React, { useState } from "react";
import axios from "axios";
import "../styles/MergePdfPage.css";
import mergeImg from "../assets/merge.jpg";
import loadingGif from "../assets/load hand.gif";

export default function MergePdfPage() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // ✅ Drag & Drop state
  const [dragActive, setDragActive] = useState(false);

  const openPopup = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
    setPopupMessage("");
  };

  const handleFileChange = (e) => {
    setFiles((prevFiles) => [...prevFiles, ...Array.from(e.target.files)]);
    setDownloadUrl(null);
  };

  const handleRemoveFile = (index) => {
    const updatedFiles = [...files];
    updatedFiles.splice(index, 1);
    setFiles(updatedFiles);
  };

  // ✅ Drag & Drop handlers
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files).filter(
        (file) => file.type === "application/pdf"
      );
      setFiles((prevFiles) => [...prevFiles, ...newFiles]);
      setDownloadUrl(null);
      // ❌ Removed e.dataTransfer.clearData() (was deleting files too early)
    }
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      openPopup("Please select at least 2 PDF files to merge.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    try {
      const response = await axios.post("http://localhost:8000/merge", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to merge PDFs. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-title">
        <h1>Merge PDF</h1>
        <h3 className="merge-subtitle">
          Merge your PDF files quickly and securely with our simple online PDF
          combiner.
        </h3>
      </div>

      <div className="merge-wrapper">
        <div className="merge-image">
          <img src={mergeImg} alt="merge illustration" />
        </div>

        <div
          className={`merge-card drop-zone ${dragActive ? "active" : ""}`}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="merge-content">
            <div className="custom-file-upload">
              <span className="file-text">
                {files.length > 0
                  ? `${files.length} file(s) selected`
                  : "Drag & drop a PDF here or click to upload "}
              </span>
              {/* ✅ Clicking label opens hidden input */}
              <label htmlFor="file-upload" className="file-btn">
                Upload
              </label>
              <input
                id="file-upload"
                type="file"
                accept="application/pdf"
                multiple
                onChange={handleFileChange}
                className="hidden-input"
              />
            </div>

            <ul className="file-list">
              {files.map((file, index) => (
                <li key={index} className="file-item">
                  {file.name}
                  <button
                    className="remove-btn"
                    onClick={() => handleRemoveFile(index)}
                  >
                    ✖
                  </button>
                </li>
              ))}
            </ul>

            <button
              onClick={handleMerge}
              className="merge-btn"
              disabled={loading}
            >
              Merge PDFs
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="merged.pdf"
                className="download-link"
              >
                ⬇ Download Merged PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="popup-overlay">
          <div className="popup-box">
            {loading ? (
              <>
                <img
                  src={loadingGif}
                  alt="Loading..."
                  className="popup-loading-gif"
                />
                <p>Merging your PDFs... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="popup-btn">
                  OK
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
