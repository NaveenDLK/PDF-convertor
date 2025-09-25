import React, { useState } from "react";
import axios from "axios";
import "../styles/RemoveWatermarkpage.css"; // ✅ separate CSS
import pdfImg from "../assets/removewatermark.png"; // reuse illustration
import loadingGif from "../assets/load hand.gif"; // reuse gif

export default function RemoveWatermarkPage() {
  const [file, setFile] = useState(null);
  const [keywords, setKeywords] = useState();
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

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
    setFile(e.target.files[0]);
    setDownloadUrl(null);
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
      setFile(e.dataTransfer.files[0]);
      setDownloadUrl(null);
    }
  };

  const handleRemoveWatermark = async () => {
    if (!file) {
      openPopup("Please select a PDF file to remove watermark.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("keywords", keywords);

    try {
      const response = await axios.post(
        "http://localhost:8000/remove-watermark",
        formData,
        { headers: { "Content-Type": "multipart/form-data" }, responseType: "blob" }
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to remove watermark. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="rmw-title">
        <h1>Remove Watermark</h1>
        <h3 className="rmw-subtitle">
          Remove text or image watermarks from your PDF files safely.
        </h3>
      </div>

      <div className="rmw-wrapper">
        <div className="rmw-image">
          <img src={pdfImg} alt="Remove Watermark illustration" />
        </div>

        <div
          className={`rmw-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="rmw-content">
            <div className="rmw-file-upload">
              <span className="rmw-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="rmw-upload" className="rmw-file-btn">
                Upload
              </label>
              <input
                id="rmw-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="rmw-hidden-input"
              />
            </div>

            <div className="rmw-keywords-input">
              <input
                type="text"
                placeholder="Keywords to remove (comma-separated)"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
              />
            </div>

            {file && (
              <ul className="rmw-file-list">
                <li className="rmw-file-item">
                  {file.name}
                  <button className="rmw-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleRemoveWatermark}
              className="rmw-btn"
              disabled={loading}
            >
              Remove Watermark
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="no_watermark.pdf"
                className="rmw-download-link"
              >
                ⬇ Download PDF without Watermark
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="rmw-popup-overlay">
          <div className="rmw-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="rmw-popup-loading-gif" />
                <p>Removing watermark... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="rmw-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
