import React, { useState } from "react";
import axios from "axios";
import "../styles/HtmlToPdfPage.css"; // ✅ separate CSS
import htmlImg from "../assets/html-pdf.jpg"; // 👉 reuse illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function HtmlToPdfPage() {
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

  const handleConvert = async () => {
    if (!file) {
      openPopup("Please select an HTML file to convert.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://localhost:8000/html-to-pdf", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to convert HTML. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="html2pdf-title">
        <h1>HTML to PDF</h1>
        <h3 className="html2pdf-subtitle">
          Convert your HTML files into PDF documents easily.
        </h3>
      </div>

      <div className="html2pdf-wrapper">
        <div className="html2pdf-image">
          <img src={htmlImg} alt="HTML to PDF illustration" />
        </div>

        <div
          className={`html2pdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="html2pdf-content">
            <div className="html2pdf-file-upload">
              <span className="html2pdf-file-text">
                {file ? file.name : "Drag & drop an HTML file here or click to upload"}
              </span>
              <label htmlFor="html2pdf-upload" className="html2pdf-file-btn">
                Upload
              </label>
              <input
                id="html2pdf-upload"
                type="file"
                accept=".html,.htm"
                onChange={handleFileChange}
                className="html2pdf-hidden-input"
              />
            </div>

            {file && (
              <ul className="html2pdf-file-list">
                <li className="html2pdf-file-item">
                  {file.name}
                  <button className="html2pdf-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="html2pdf-btn"
              disabled={loading}
            >
              Convert to PDF
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="document.pdf"
                className="html2pdf-download-link"
              >
                ⬇ Download PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="html2pdf-popup-overlay">
          <div className="html2pdf-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="html2pdf-popup-loading-gif" />
                <p>Converting your HTML... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="html2pdf-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
