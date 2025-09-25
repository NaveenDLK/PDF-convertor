import React, { useState } from "react";
import axios from "axios";
import "../styles/CompressImagePage.css"; // separate CSS
import compressImg from "../assets/compress.jpg"; // illustration
import loadingGif from "../assets/load hand.gif"; // loading gif

export default function CompressImagePage() {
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

  const handleCompress = async () => {
    if (!file) {
      openPopup("Please select an image to compress.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:8000/compress-image",
        formData,
        { headers: { "Content-Type": "multipart/form-data" }, responseType: "blob" }
      );

      const blob = new Blob([response.data], { type: response.data.type });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to compress image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="compressimg-title">
        <h1>Compress Image</h1>
        <h3 className="compressimg-subtitle">
          Reduce image size while keeping good quality.
        </h3>
      </div>

      <div className="compressimg-wrapper">
        <div className="compressimg-image">
          <img src={compressImg} alt="Compress illustration" />
        </div>

        <div
          className={`compressimg-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="compressimg-content">
            <div className="compressimg-file-upload">
              <span className="compressimg-file-text">
                {file ? file.name : "Drag & drop an image here or click to upload"}
              </span>
              <label htmlFor="compressimg-upload" className="compressimg-file-btn">
                Upload
              </label>
              <input
                id="compressimg-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="compressimg-hidden-input"
              />
            </div>

            {file && (
              <ul className="compressimg-file-list">
                <li className="compressimg-file-item">
                  {file.name}
                  <button className="compressimg-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleCompress}
              className="compressimg-btn"
              disabled={loading}
            >
              Compress Image
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="compressed_image"
                className="compressimg-download-link"
              >
                ⬇ Download Compressed Image
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="compressimg-popup-overlay">
          <div className="compressimg-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="compressimg-popup-loading-gif" />
                <p>Compressing your image... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="compressimg-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
