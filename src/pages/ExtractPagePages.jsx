import React, { useState } from "react";
import axios from "axios";
import "../styles/ExtractPagePages.css"; // ✅ new CSS
import extractImg from "../assets/extract-pdf.jpg"; // 👉 add your own illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function ExtractPagePages() {
  const [file, setFile] = useState(null);
  const [pages, setPages] = useState("");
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

  const handleExtract = async () => {
    if (!file) {
      openPopup("Please upload a PDF file first.");
      return;
    }
    if (!pages.trim()) {
      openPopup("Please enter the pages to extract (e.g., 1,3-5).");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("pages", pages);

    try {
      const response = await axios.post("http://localhost:8000/extract-pages", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to extract pages. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="extract-title">
        <h1>Extract PDF Pages</h1>
        <h3 className="extract-subtitle">
          Select specific pages from your PDF and save them as a new file.
        </h3>
      </div>

      <div className="extract-wrapper">
        <div className="extract-image">
          <img src={extractImg} alt="Extract PDF illustration" />
        </div>

        <div
          className={`extract-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="extract-content">
            <div className="extract-file-upload">
              <span className="extract-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="extract-upload" className="extract-file-btn">
                Upload
              </label>
              <input
                id="extract-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="extract-hidden-input"
              />
            </div>

            {file && (
              <ul className="extract-file-list">
                <li className="extract-file-item">
                  {file.name}
                  <button className="extract-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            {/* ✅ Pages input */}
            <input
              type="text"
              placeholder="Enter pages (e.g. 1,3-5)"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              className="extract-pages-input"
            />

            <button
              onClick={handleExtract}
              className="extract-btn"
              disabled={loading}
            >
              Extract Pages
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="extracted_pages.pdf"
                className="extract-download-link"
              >
                ⬇ Download Extracted PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="extract-popup-overlay">
          <div className="extract-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="extract-popup-loading-gif" />
                <p>Extracting pages... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="extract-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
