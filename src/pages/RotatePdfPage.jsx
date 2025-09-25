import React, { useState } from "react";
import axios from "axios";
import "../styles/RotatePfdPage.css"; // ✅ separate CSS
import pdfImg from "../assets/rotateimage.jpg"; // 👉 reuse illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function RotatePdfPage() {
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

  const handleConvert = async () => {
    if (!file) {
      openPopup("Please select a PDF file to rotate.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("angle", angle);

    try {
      const response = await axios.post("http://localhost:8000/rotate-pdf", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to rotate PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="rotatepdf-title">
        <h1>Rotate PDF</h1>
        <h3 className="rotatepdf-subtitle">
          Rotate pages of your PDF files easily.
        </h3>
      </div>

      <div className="rotatepdf-wrapper">
        <div className="rotatepdf-image">
          <img src={pdfImg} alt="Rotate PDF illustration" />
        </div>

        <div
          className={`rotatepdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="rotatepdf-content">
            <div className="rotatepdf-file-upload">
              <span className="rotatepdf-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="rotatepdf-upload" className="rotatepdf-file-btn">
                Upload
              </label>
              <input
                id="rotatepdf-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="rotatepdf-hidden-input"
              />
            </div>

            <div className="rotatepdf-angle">
              <label>Rotation Angle:</label>
              <select value={angle} onChange={(e) => setAngle(e.target.value)}>
                <option value={90}>90°</option>
                <option value={180}>180°</option>
                <option value={270}>270°</option>
              </select>
            </div>

            {file && (
              <ul className="rotatepdf-file-list">
                <li className="rotatepdf-file-item">
                  {file.name}
                  <button className="rotatepdf-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="rotatepdf-btn"
              disabled={loading}
            >
              Rotate PDF
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="rotated.pdf"
                className="rotatepdf-download-link"
              >
                ⬇ Download Rotated PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="rotatepdf-popup-overlay">
          <div className="rotatepdf-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="rotatepdf-popup-loading-gif" />
                <p>Rotating your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="rotatepdf-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
