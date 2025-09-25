import React, { useState } from "react";
import axios from "axios";
import "../styles/ScaleImagePage.css"; // ✅ separate CSS
import scaleImg from "../assets/scale-img.jpg"; // 👉 use your own illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse loading gif

export default function ScaleImagePage() {
  const [file, setFile] = useState(null);
  const [factor, setFactor] = useState(1); // scale factor input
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

  const handleScale = async () => {
    if (!file) {
      openPopup("Please upload an image to scale.");
      return;
    }
    if (!factor || factor <= 0) {
      openPopup("Please enter a valid scaling factor (e.g., 0.5, 2).");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("factor", factor);

    try {
      const response = await axios.post("http://localhost:8000/scale-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "image/jpeg" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to scale image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="scaleimg-title">
        <h1>Scale Image</h1>
        <h3 className="scaleimg-subtitle">
          Upload an image and scale it by a custom factor.
        </h3>
      </div>

      <div className="scaleimg-wrapper">
        <div className="scaleimg-image">
          <img src={scaleImg} alt="Scale illustration" />
        </div>

        <div
          className={`scaleimg-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="scaleimg-content">
            <div className="scaleimg-file-upload">
              <span className="scaleimg-file-text">
                {file ? file.name : "Drag & drop an image or click to upload"}
              </span>
              <label htmlFor="scaleimg-upload" className="scaleimg-file-btn">
                Upload
              </label>
              <input
                id="scaleimg-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="scaleimg-hidden-input"
              />
            </div>

            {file && (
              <ul className="scaleimg-file-list">
                <li className="scaleimg-file-item">
                  {file.name}
                  <button
                    className="scaleimg-remove-btn"
                    onClick={() => setFile(null)}
                  >
                    ✖
                  </button>
                </li>
              </ul>
            )}

            {/* Factor input */}
            <div className="scaleimg-factor-input">
              <label>Scale Factor:</label>
              <input
                type="number"
                step="0.1"
                value={factor}
                onChange={(e) => setFactor(e.target.value)}
              />
            </div>

            <button
              onClick={handleScale}
              className="scaleimg-btn"
              disabled={loading}
            >
              Scale Image
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="scaled_image.jpg"
                className="scaleimg-download-link"
              >
                ⬇ Download Scaled Image
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="scaleimg-popup-overlay">
          <div className="scaleimg-popup-box">
            {loading ? (
              <>
                <img
                  src={loadingGif}
                  alt="Loading..."
                  className="scaleimg-popup-loading-gif"
                />
                <p>Scaling your image... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="scaleimg-popup-btn">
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
