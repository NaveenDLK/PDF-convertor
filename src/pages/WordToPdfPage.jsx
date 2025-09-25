import React, { useState } from "react";
import axios from "axios";
import "../styles/WordToPdfPage.css"; // separate CSS
import wordImg from "../assets/word-pdf.jpg"; // replace with Word-to-PDF illustration
import loadingGif from "../assets/load hand.gif";

export default function WordToPdfPage() {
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
    setFile(e.target.files[0] || null);
    setDownloadUrl(null);
  };

  const handleRemoveFile = () => {
    setFile(null);
    setDownloadUrl(null);
  };

  // Drag & Drop handlers
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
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
      const droppedFile = e.dataTransfer.files[0];
      if (
        droppedFile.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        droppedFile.type === "application/msword"
      ) {
        setFile(droppedFile);
        setDownloadUrl(null);
      } else {
        openPopup("Please upload a valid Word document (.doc or .docx)");
      }
    }
  };

  const handleConvert = async () => {
    if (!file) {
      openPopup("Please select a Word file to convert.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://localhost:8000/word-to-pdf", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to convert Word to PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="wtp-page-title">
        <h1>Word to PDF</h1>
        <h3 className="wtp-subtitle">
          Convert your Word documents to PDF quickly and securely.
        </h3>
      </div>

      <div className="wtp-wrapper">
        <div className="wtp-image">
          <img src={wordImg} alt="word to pdf illustration" />
        </div>

        <div
          className={`wtp-card wtp-drop-zone ${dragActive ? "active" : ""}`}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="wtp-content">
            <div className="wtp-file-upload">
              <span className="wtp-file-text">
                {file ? file.name : "Drag & drop a Word file here or click to upload"}
              </span>
              <label htmlFor="wtp-file-input" className="wtp-upload-btn">
                Upload
              </label>
              <input
                id="wtp-file-input"
                type="file"
                accept=".doc,.docx"
                onChange={handleFileChange}
                className="wtp-hidden-input"
              />
            </div>

            {file && (
              <ul className="wtp-file-list">
                <li className="wtp-file-item">
                  {file.name}
                  <button className="wtp-remove-btn" onClick={handleRemoveFile}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="wtp-convert-btn"
              disabled={loading}
            >
              Convert to PDF
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="document.pdf"
                className="wtp-download-link"
              >
                ⬇ Download PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="wtp-popup-overlay">
          <div className="wtp-popup-box">
            {loading ? (
              <>
                <img
                  src={loadingGif}
                  alt="Loading..."
                  className="wtp-popup-gif"
                />
                <p>Converting your Word document... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="wtp-popup-btn">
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
