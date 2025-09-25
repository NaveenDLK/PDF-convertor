import React, { useState } from "react";
import axios from "axios";
import "../styles/JpgToPngPage.css"; // separate CSS
import jpgToPngImg from "../assets/jpg-png.jpg"; // illustration
import loadingGif from "../assets/load hand.gif"; // loading gif

export default function JpgToPngPage() {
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
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
      setDownloadUrl(null);
    }
  };

  const handleConvert = async () => {
    if (!file) {
      openPopup("Please select a JPG file to convert.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:8000/image/jpg-to-png",
        formData,
        { headers: { "Content-Type": "multipart/form-data" }, responseType: "blob" }
      );

      const blob = new Blob([response.data], { type: "image/png" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to convert JPG to PNG. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="jpg2png-title">
        <h1>JPG to PNG</h1>
        <h3 className="jpg2png-subtitle">
          Convert your JPG images into PNG format easily.
        </h3>
      </div>

      <div className="jpg2png-wrapper">
        <div className="jpg2png-image">
          <img src={jpgToPngImg} alt="JPG to PNG illustration" />
        </div>

        <div
          className={`jpg2png-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="jpg2png-content">
            <div className="jpg2png-file-upload">
              <span className="jpg2png-file-text">
                {file ? file.name : "Drag & drop a JPG here or click to upload"}
              </span>
              <label htmlFor="jpg2png-upload" className="jpg2png-file-btn">
                Upload
              </label>
              <input
                id="jpg2png-upload"
                type="file"
                accept=".jpg,.jpeg"
                onChange={handleFileChange}
                className="jpg2png-hidden-input"
              />
            </div>

            {file && (
              <ul className="jpg2png-file-list">
                <li className="jpg2png-file-item">
                  {file.name}
                  <button className="jpg2png-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="jpg2png-btn"
              disabled={loading}
            >
              Convert to PNG
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="converted.png"
                className="jpg2png-download-link"
              >
                ⬇ Download PNG
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="jpg2png-popup-overlay">
          <div className="jpg2png-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="jpg2png-popup-loading-gif" />
                <p>Converting your JPG... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="jpg2png-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
