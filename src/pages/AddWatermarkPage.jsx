import React, { useState } from "react";
import axios from "axios";
import "../styles/AddWatermarkPage.css"; // ✅ separate CSS
import pdfImg from "../assets/ppt-pdf.jpg"; // reuse illustration
import loadingGif from "../assets/load hand.gif"; // reuse gif

export default function AddWatermarkPage() {
  const [file, setFile] = useState(null);
  const [watermarkText, setWatermarkText] = useState("");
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

  const handleAddWatermark = async () => {
    if (!file) {
      openPopup("Please select a PDF file to add watermark.");
      return;
    }
    if (!watermarkText) {
      openPopup("Please enter watermark text.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("watermark_text", watermarkText);

    try {
      const response = await axios.post("http://localhost:8000/add-watermark", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob"
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to add watermark. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="watermark-title">
        <h1>Add Watermark</h1>
        <h3 className="watermark-subtitle">
          Add watermark text to your PDF files easily.
        </h3>
      </div>

      <div className="watermark-wrapper">
        <div className="watermark-image">
          <img src={pdfImg} alt="Watermark PDF illustration" />
        </div>

        <div
          className={`watermark-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="watermark-content">
            <div className="watermark-file-upload">
              <span className="watermark-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="watermark-upload" className="watermark-file-btn">
                Upload
              </label>
              <input
                id="watermark-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="watermark-hidden-input"
              />
            </div>

            <div className="watermark-text-input">
              <input
                type="text"
                placeholder="Enter watermark text"
                value={watermarkText}
                onChange={(e) => setWatermarkText(e.target.value)}
              />
            </div>

            {file && (
              <ul className="watermark-file-list">
                <li className="watermark-file-item">
                  {file.name}
                  <button className="watermark-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleAddWatermark}
              className="watermark-btn"
              disabled={loading}
            >
              Add Watermark
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="watermarked.pdf"
                className="watermark-download-link"
              >
                ⬇ Download Watermarked PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="watermark-popup-overlay">
          <div className="watermark-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="watermark-popup-loading-gif" />
                <p>Adding watermark... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="watermark-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
