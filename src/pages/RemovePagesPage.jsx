// src/pages/RemovePagesPage.js
import React, { useState } from "react";
import axios from "axios";
import "../styles/PptToPdfPage.css"; // ✅ reuse same CSS
import pptToPdfImg from "../assets/ppt-pdf.jpg"; // 👉 reuse illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function RemovePagesPage() {
  const [file, setFile] = useState(null);
  const [pages, setPages] = useState(""); // ✅ new input state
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

  const handleRemovePages = async () => {
    if (!file) {
      openPopup("Please upload a PDF file first.");
      return;
    }
    if (!pages.trim()) {
      openPopup("Please enter page numbers to remove.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("pages", pages);

    try {
      const response = await axios.post("http://localhost:8000/remove-pages", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to remove pages. Please check input and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="ppt2pdf-title">
        <h1>Remove Pages from PDF</h1>
        <h3 className="ppt2pdf-subtitle">
          Upload a PDF and specify the pages you want to remove.
        </h3>
      </div>

      <div className="ppt2pdf-wrapper">
        <div className="ppt2pdf-image">
          <img src={pptToPdfImg} alt="Remove pages illustration" />
        </div>

        <div
          className={`ppt2pdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="ppt2pdf-content">
            {/* Upload Section */}
            <div className="ppt2pdf-file-upload">
              <span className="ppt2pdf-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="remove-pages-upload" className="ppt2pdf-file-btn">
                Upload
              </label>
              <input
                id="remove-pages-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="ppt2pdf-hidden-input"
              />
            </div>

            {/* ✅ New Input Field for page numbers */}
            <input
              type="text"
              placeholder="Enter pages to remove (e.g. 1,3-5)"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              className="ppt2pdf-file-upload"
              style={{ maxWidth: "450px", marginTop: "10px" }}
            />

            {file && (
              <ul className="ppt2pdf-file-list">
                <li className="ppt2pdf-file-item">
                  {file.name}
                  <button className="ppt2pdf-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleRemovePages}
              className="ppt2pdf-btn"
              disabled={loading}
            >
              Remove Pages
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="modified.pdf"
                className="ppt2pdf-download-link"
              >
                ⬇ Download Modified PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="ppt2pdf-popup-overlay">
          <div className="ppt2pdf-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="ppt2pdf-popup-loading-gif" />
                <p>Processing your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="ppt2pdf-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
