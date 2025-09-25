import React, { useState } from "react";
import axios from "axios";
import "../styles/OcrPdfPage.css"; // ✅ separate CSS
import ocrImg from "../assets/ocr.jpg"; // 👉 reuse illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function OcrPdfPage() {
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

  const handleOcr = async () => {
    if (!file) {
      openPopup("Please select a PDF file for OCR.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://localhost:8000/ocr", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("OCR failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="ocrpdf-title">
        <h1>OCR PDF</h1>
        <h3 className="ocrpdf-subtitle">
          Convert scanned PDF files into searchable and editable PDFs.
        </h3>
      </div>

      <div className="ocrpdf-wrapper">
        <div className="ocrpdf-image">
          <img src={ocrImg} alt="OCR PDF illustration" />
        </div>

        <div
          className={`ocrpdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="ocrpdf-content">
            <div className="ocrpdf-file-upload">
              <span className="ocrpdf-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="ocrpdf-upload" className="ocrpdf-file-btn">
                Upload
              </label>
              <input
                id="ocrpdf-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="ocrpdf-hidden-input"
              />
            </div>

            {file && (
              <ul className="ocrpdf-file-list">
                <li className="ocrpdf-file-item">
                  {file.name}
                  <button className="ocrpdf-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleOcr}
              className="ocrpdf-btn"
              disabled={loading}
            >
              Apply OCR
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="ocr.pdf"
                className="ocrpdf-download-link"
              >
                ⬇ Download OCR PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="ocrpdf-popup-overlay">
          <div className="ocrpdf-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="ocrpdf-popup-loading-gif" />
                <p>Processing your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="ocrpdf-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
