import React, { useState } from "react";
import axios from "axios";
import "../styles/CompressPdfPage.css"; // ✅ separate CSS
import compressImg from "../assets/compress.jpg"; // 👉 add your own image
import loadingGif from "../assets/load hand.gif"; // ✅ reuse loading gif

export default function CompressPdfPage() {
  const [file, setFile] = useState(null);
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
    setFile(e.target.files[0]);
    setDownloadUrl(null);
  };

  // ✅ Drag & Drop handlers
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

  const handleCompress = async () => {
    if (!file) {
      openPopup("Please select a PDF file to compress.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://localhost:8000/compress", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to compress PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="page-title">
        <h1>Compress PDF</h1>
        <h3 className="merge-subtitle">
          Reduce the size of your PDF files quickly and securely.
        </h3>
      </div>

      <div className="merge-wrapper">
        <div className="merge-image">
          <img src={compressImg} alt="compress illustration" />
        </div>

        <div
          className={`merge-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="merge-content">
            <div className="custom-file-upload">
              <span className="file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="file-upload" className="file-btn">
                Upload
              </label>
              <input
                id="file-upload"
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="hidden-input"
              />
            </div>

            {file && (
              <ul className="file-list">
                <li className="file-item">
                  {file.name}
                  <button className="remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleCompress}
              className="merge-btn"
              disabled={loading}
            >
              Compress PDF
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="compressed.pdf"
                className="download-link"
              >
                ⬇ Download Compressed PDF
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
                <img src={loadingGif} alt="Loading..." className="popup-loading-gif" />
                <p>Compressing your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
