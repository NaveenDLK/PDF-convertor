import React, { useState } from "react";
import axios from "axios";
import "../styles/PngToJpgPage.css"; // separate CSS
import pngToJpgImg from "../assets/png-jpg.jpg"; // illustration
import loadingGif from "../assets/load hand.gif"; // loading gif

export default function PngToJpgPage() {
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
      openPopup("Please select a PNG file to convert.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:8000/image/png-to-jpg",
        formData,
        { headers: { "Content-Type": "multipart/form-data" }, responseType: "blob" }
      );

      const blob = new Blob([response.data], { type: "image/jpeg" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to convert PNG to JPG. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="png2jpg-title">
        <h1>PNG to JPG</h1>
        <h3 className="png2jpg-subtitle">
          Convert your PNG images into JPG format easily.
        </h3>
      </div>

      <div className="png2jpg-wrapper">
        <div className="png2jpg-image">
          <img src={pngToJpgImg} alt="PNG to JPG illustration" />
        </div>

        <div
          className={`png2jpg-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="png2jpg-content">
            <div className="png2jpg-file-upload">
              <span className="png2jpg-file-text">
                {file ? file.name : "Drag & drop a PNG here or click to upload"}
              </span>
              <label htmlFor="png2jpg-upload" className="png2jpg-file-btn">
                Upload
              </label>
              <input
                id="png2jpg-upload"
                type="file"
                accept=".png"
                onChange={handleFileChange}
                className="png2jpg-hidden-input"
              />
            </div>

            {file && (
              <ul className="png2jpg-file-list">
                <li className="png2jpg-file-item">
                  {file.name}
                  <button className="png2jpg-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="png2jpg-btn"
              disabled={loading}
            >
              Convert to JPG
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="converted.jpg"
                className="png2jpg-download-link"
              >
                ⬇ Download JPG
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="png2jpg-popup-overlay">
          <div className="png2jpg-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="png2jpg-popup-loading-gif" />
                <p>Converting your PNG... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="png2jpg-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
