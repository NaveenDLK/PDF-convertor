import React, { useState } from "react";
import axios from "axios";
import "../styles/UnloackPdfPage.css"; // 👉 separate CSS
import unlockImg from "../assets/unlock-pdf.jpg"; // 👉 use your own illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function UnlockPdfPage() {
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const openPopup = (msg) => {
    setPopupMessage(msg);
    setShowPopup(true);
  };
  const closePopup = () => setShowPopup(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setDownloadUrl(null);
  };

  // ✅ Drag & Drop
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

  const handleUnlock = async () => {
    if (!file) {
      openPopup("Please upload a PDF file.");
      return;
    }
    if (!password) {
      openPopup("Please enter the PDF password.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("password", password);

    try {
      const res = await axios.post("http://localhost:8000/unlock", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to unlock PDF. Please check the password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="unlockpdf-title">
        <h1>Unlock PDF</h1>
        <h3 className="unlockpdf-subtitle">
          Remove password protection from secured PDF files.
        </h3>
      </div>

      <div className="unlockpdf-wrapper">
        <div className="unlockpdf-image">
          <img src={unlockImg} alt="Unlock PDF" />
        </div>

        <div
          className={`unlockpdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="unlockpdf-content">
            {/* File Upload */}
            <div className="unlockpdf-file-upload">
              <span className="unlockpdf-file-text">
                {file ? file.name : "Drag & drop a PDF or click to upload"}
              </span>
              <label htmlFor="unlockpdf-upload" className="unlockpdf-file-btn">
                Upload
              </label>
              <input
                id="unlockpdf-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="unlockpdf-hidden-input"
              />
            </div>

            {/* Password Input */}
            <input
              type="password"
              placeholder="Enter PDF password"
              className="unlockpdf-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {file && (
              <ul className="unlockpdf-file-list">
                <li className="unlockpdf-file-item">
                  {file.name}
                  <button
                    className="unlockpdf-remove-btn"
                    onClick={() => setFile(null)}
                  >
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleUnlock}
              className="unlockpdf-btn"
              disabled={loading}
            >
              Unlock PDF
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="unlocked.pdf"
                className="unlockpdf-download-link"
              >
                ⬇ Download Unlocked PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="unlockpdf-popup-overlay">
          <div className="unlockpdf-popup-box">
            {loading ? (
              <>
                <img
                  src={loadingGif}
                  alt="Loading..."
                  className="unlockpdf-popup-loading-gif"
                />
                <p>Unlocking your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button
                  onClick={closePopup}
                  className="unlockpdf-popup-btn"
                >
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
