import React, { useState } from "react";
import axios from "axios";
import "../styles/CropPdfPage.css"; // 👉 separate CSS
import cropPdfImg from "../assets/crop-pdf.jpg"; // 👉 add your own illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse loading gif

export default function CropPdfPage() {
  const [file, setFile] = useState(null);
  const [cropBox, setCropBox] = useState(""); // 👈 user input for crop coordinates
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

  // ✅ Drag & Drop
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

  const handleCrop = async () => {
    if (!file) {
      openPopup("Please upload a PDF file to crop.");
      return;
    }
    if (!cropBox.trim()) {
      openPopup("Please enter crop coordinates (x0,y0,x1,y1).");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("crop_box", cropBox);

    try {
      const response = await axios.post("http://localhost:8000/crop-pdf", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to crop PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="crop-title">
        <h1>Crop PDF</h1>
        <h3 className="crop-subtitle">
          Crop unwanted margins and content from your PDF easily.
        </h3>
      </div>

      <div className="crop-wrapper">
        <div className="crop-image">
          <img src={cropPdfImg} alt="Crop PDF illustration" />
        </div>

        <div
          className={`crop-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="crop-content">
            <div className="crop-file-upload">
              <span className="crop-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="crop-upload" className="crop-file-btn">
                Upload
              </label>
              <input
                id="crop-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="crop-hidden-input"
              />
            </div>

            {file && (
              <ul className="crop-file-list">
                <li className="crop-file-item">
                  {file.name}
                  <button className="crop-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            {/* Input for crop coordinates */}
            <input
              type="text"
              placeholder="Enter crop box (e.g., 50,50,500,700)"
              value={cropBox}
              onChange={(e) => setCropBox(e.target.value)}
              className="crop-input"
            />

            <button onClick={handleCrop} className="crop-btn" disabled={loading}>
              Crop PDF
            </button>

            {downloadUrl && (
              <a href={downloadUrl} download="cropped.pdf" className="crop-download-link">
                ⬇ Download Cropped PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="crop-popup-overlay">
          <div className="crop-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="crop-popup-loading-gif" />
                <p>Cropping your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="crop-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
