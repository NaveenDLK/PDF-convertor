import React, { useState } from "react";
import axios from "axios";
import "../styles/RepairPdfPage.css"; // ✅ separate CSS
import repairImg from "../assets/repair.jpg"; // 👉 reuse illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function RepairPdfPage() {
  const [file, setFile] = useState(null);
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

  const handleRepair = async () => {
    if (!file) {
      openPopup("Please select a PDF file to repair.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://localhost:8000/repair", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to repair PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="repairpdf-title">
        <h1>Repair PDF</h1>
        <h3 className="repairpdf-subtitle">
          Fix corrupt or damaged PDF files easily.
        </h3>
      </div>

      <div className="repairpdf-wrapper">
        <div className="repairpdf-image">
          <img src={repairImg} alt="Repair PDF illustration" />
        </div>

        <div
          className={`repairpdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="repairpdf-content">
            <div className="repairpdf-file-upload">
              <span className="repairpdf-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="repairpdf-upload" className="repairpdf-file-btn">
                Upload
              </label>
              <input
                id="repairpdf-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="repairpdf-hidden-input"
              />
            </div>

            {file && (
              <ul className="repairpdf-file-list">
                <li className="repairpdf-file-item">
                  {file.name}
                  <button className="repairpdf-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleRepair}
              className="repairpdf-btn"
              disabled={loading}
            >
              Repair PDF
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="repaired.pdf"
                className="repairpdf-download-link"
              >
                ⬇ Download Repaired PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="repairpdf-popup-overlay">
          <div className="repairpdf-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="repairpdf-popup-loading-gif" />
                <p>Repairing your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="repairpdf-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
