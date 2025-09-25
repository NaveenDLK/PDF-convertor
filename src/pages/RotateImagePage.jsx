import React, { useState } from "react";
import axios from "axios";
import "../styles/RotateImagePage.css"; 
import imageIllustration from "../assets/rotateimage.jpg"; 
import loadingGif from "../assets/load hand.gif"; 

export default function RotateImagePage() {
  const [file, setFile] = useState(null);
  const [angle, setAngle] = useState(90); // default rotation angle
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
    setDownloadUrl(null); // reset download link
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
      openPopup("Please select an image file to rotate.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("angle", parseInt(angle, 10)); // ⚡ ensure integer

    try {
      const response = await axios.post(
        "http://localhost:8000/image/rotate",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], { type: "image/png" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error("Rotation error:", err.response || err.message);
      openPopup("Failed to rotate image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="rotateimg-title">
        <h1>Rotate Image</h1>
        <h3 className="rotateimg-subtitle">Rotate your images in one click.</h3>
      </div>

      <div className="rotateimg-wrapper">
        <div className="rotateimg-image">
          <img src={imageIllustration} alt="Rotate image illustration" />
        </div>

        <div
          className={`rotateimg-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="rotateimg-content">
            <div className="rotateimg-file-upload">
              <span className="rotateimg-file-text">
                {file ? file.name : "Drag & drop an image here or click to upload"}
              </span>
              <label htmlFor="rotateimg-upload" className="rotateimg-file-btn">
                Upload
              </label>
              <input
                id="rotateimg-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="rotateimg-hidden-input"
              />
            </div>

            <div className="rotateimg-angle">
              <label>Rotation Angle:</label>
              <select
                value={angle}
                onChange={(e) => setAngle(parseInt(e.target.value, 10))} // ⚡ parseInt here
              >
                <option value={90}>90°</option>
                <option value={180}>180°</option>
                <option value={270}>270°</option>
              </select>
            </div>

            {file && (
              <ul className="rotateimg-file-list">
                <li className="rotateimg-file-item">
                  {file.name}
                  <button
                    className="rotateimg-remove-btn"
                    onClick={() => setFile(null)}
                  >
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="rotateimg-btn"
              disabled={loading}
            >
              Rotate Image
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="rotated.png"
                className="rotateimg-download-link"
              >
                ⬇ Download Rotated Image
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="rotateimg-popup-overlay">
          <div className="rotateimg-popup-box">
            {loading ? (
              <>
                <img
                  src={loadingGif}
                  alt="Loading..."
                  className="rotateimg-popup-loading-gif"
                />
                <p>Rotating your image... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="rotateimg-popup-btn">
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
