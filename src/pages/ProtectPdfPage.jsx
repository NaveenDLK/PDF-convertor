import React, { useState } from "react";
import axios from "axios";
import "../styles/ProtectPdfPage.css"; // separate CSS
import protectImg from "../assets/protect-pdf.jpg"; // 👉 add your own illustration
import loadingGif from "../assets/load hand.gif"; // reuse gif

export default function ProtectPdfPage() {
  const [file, setFile] = useState(null);
  const [userPassword, setUserPassword] = useState("");
  const [ownerPassword, setOwnerPassword] = useState("");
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

  const handleProtect = async () => {
    if (!file || !userPassword) {
      openPopup("Please upload a PDF and enter at least a User Password.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("user_password", userPassword);
    if (ownerPassword) {
      formData.append("owner_password", ownerPassword);
    }

    try {
      const response = await axios.post("http://localhost:8000/protect", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to protect PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="protectpdf-title">
        <h1>Protect PDF</h1>
        <h3 className="protectpdf-subtitle">
          Secure your PDF with a password before sharing.
        </h3>
      </div>

      <div className="protectpdf-wrapper">
        <div className="protectpdf-image">
          <img src={protectImg} alt="Protect PDF illustration" />
        </div>

        <div
          className={`protectpdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="protectpdf-content">
            {/* File upload */}
            <div className="protectpdf-file-upload">
              <span className="protectpdf-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="protectpdf-upload" className="protectpdf-file-btn">
                Upload
              </label>
              <input
                id="protectpdf-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="protectpdf-hidden-input"
              />
            </div>

            {/* Show selected file */}
            {file && (
              <ul className="protectpdf-file-list">
                <li className="protectpdf-file-item">
                  {file.name}
                  <button className="protectpdf-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            {/* Password fields */}
            <input
              type="password"
              placeholder="Enter User Password"
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}
              className="protectpdf-input"
            />
            <input
              type="password"
              placeholder="Enter Owner Password (optional)"
              value={ownerPassword}
              onChange={(e) => setOwnerPassword(e.target.value)}
              className="protectpdf-input"
            />

            <button
              onClick={handleProtect}
              className="protectpdf-btn"
              disabled={loading}
            >
              Protect PDF
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="protected.pdf"
                className="protectpdf-download-link"
              >
                ⬇ Download Protected PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="protectpdf-popup-overlay">
          <div className="protectpdf-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="protectpdf-popup-loading-gif" />
                <p>Protecting your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="protectpdf-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
