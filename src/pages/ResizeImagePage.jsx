import React, { useState } from "react";
import axios from "axios";
import "../styles/ResizeImagePage.css"; // ✅ new separate CSS
import resizeImg from "../assets/resize-img.jpg"; // 👉 add your own illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse loading gif

export default function ResizeImagePage() {
  const [file, setFile] = useState(null);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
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

  const handleResize = async () => {
    if (!file) {
      openPopup("Please select an image file to resize.");
      return;
    }
    if (!width || !height) {
      openPopup("Please enter both width and height.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("width", width);
    formData.append("height", height);

    try {
      const response = await axios.post("http://localhost:8000/resize-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "image/jpeg" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to resize image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="resize-title">
        <h1>Resize Image</h1>
        <h3 className="resize-subtitle">Upload an image and resize it to your desired dimensions.</h3>
      </div>

      <div className="resize-wrapper">
        <div className="resize-image">
          <img src={resizeImg} alt="Resize illustration" />
        </div>

        <div
          className={`resize-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="resize-content">
            <div className="resize-file-upload">
              <span className="resize-file-text">
                {file ? file.name : "Drag & drop an image here or click to upload"}
              </span>
              <label htmlFor="resize-upload" className="resize-file-btn">
                Upload
              </label>
              <input
                id="resize-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="resize-hidden-input"
              />
            </div>

            {file && (
              <ul className="resize-file-list">
                <li className="resize-file-item">
                  {file.name}
                  <button className="resize-remove-btn" onClick={() => setFile(null)}>✖</button>
                </li>
              </ul>
            )}

            <div className="resize-inputs">
              <input
                type="number"
                placeholder="Width"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
              />
              <input
                type="number"
                placeholder="Height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </div>

            <button
              onClick={handleResize}
              className="resize-btn"
              disabled={loading}
            >
              Resize Image
            </button>

            {downloadUrl && (
              <a href={downloadUrl} download="resized_image.jpg" className="resize-download-link">
                ⬇ Download Resized Image
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="resize-popup-overlay">
          <div className="resize-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="resize-popup-loading-gif" />
                <p>Resizing your image... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="resize-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
