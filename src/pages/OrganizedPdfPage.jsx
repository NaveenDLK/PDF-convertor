import React, { useState } from "react";
import axios from "axios";
import "../styles/OrganizedPdfPage.css"; // ✅ new CSS file
import organizeImg from "../assets/organiz.jpg"; // 👉 add your own illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function OrganizePdfPage() {
  const [file, setFile] = useState(null);
  const [order, setOrder] = useState("");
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

  const handleOrganize = async () => {
    if (!file) {
      openPopup("Please upload a PDF file to organize.");
      return;
    }
    if (!order) {
      openPopup("Please enter a valid page order (e.g., 3,1,2).");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("order", order);

    try {
      const response = await axios.post("http://localhost:8000/organize", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to organize PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="organizepdf-title">
        <h1>Organize PDF</h1>
        <h3 className="organizepdf-subtitle">
          Rearrange the pages of your PDF in any order you like.
        </h3>
      </div>

      <div className="organizepdf-wrapper">
        <div className="organizepdf-image">
          <img src={organizeImg} alt="Organize PDF illustration" />
        </div>

        <div
          className={`organizepdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="organizepdf-content">
            <div className="organizepdf-file-upload">
              <span className="organizepdf-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="organizepdf-upload" className="organizepdf-file-btn">
                Upload
              </label>
              <input
                id="organizepdf-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="organizepdf-hidden-input"
              />
            </div>

            {file && (
              <>
                <ul className="organizepdf-file-list">
                  <li className="organizepdf-file-item">
                    {file.name}
                    <button className="organizepdf-remove-btn" onClick={() => setFile(null)}>
                      ✖
                    </button>
                  </li>
                </ul>

                {/* Page Order Input */}
                <div className="organizepdf-order-input">
                  <input
                    type="text"
                    placeholder="Enter page order (e.g., 3,1,2)"
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                  />
                </div>
              </>
            )}

            <button
              onClick={handleOrganize}
              className="organizepdf-btn"
              disabled={loading}
            >
              Organize PDF
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="organized.pdf"
                className="organizepdf-download-link"
              >
                ⬇ Download Organized PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="organizepdf-popup-overlay">
          <div className="organizepdf-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="organizepdf-popup-loading-gif" />
                <p>Organizing your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="organizepdf-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
