import React, { useState } from "react";
import axios from "axios";
import "../styles/PdfToPptPage.css"; // ✅ separate CSS
import pdfToPptImg from "../assets/pdf-ppt.jpg"; // 👉 add your own illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function PdfToPptPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // ✅ Drag & Drop state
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

  const handleConvert = async () => {
    if (!file) {
      openPopup("Please select a PDF file to convert.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("http://localhost:8000/pdf-to-ppt", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to convert PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="pdf2ppt-title">
        <h1>PDF to PowerPoint</h1>
        <h3 className="pdf2ppt-subtitle">
          Convert your PDF documents into editable PowerPoint presentations easily.
        </h3>
      </div>

      <div className="pdf2ppt-wrapper">
        <div className="pdf2ppt-image">
          <img src={pdfToPptImg} alt="PDF to PowerPoint illustration" />
        </div>

        <div
          className={`pdf2ppt-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="pdf2ppt-content">
            <div className="pdf2ppt-file-upload">
              <span className="pdf2ppt-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="pdf2ppt-upload" className="pdf2ppt-file-btn">
                Upload
              </label>
              <input
                id="pdf2ppt-upload"
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="pdf2ppt-hidden-input"
              />
            </div>

            {file && (
              <ul className="pdf2ppt-file-list">
                <li className="pdf2ppt-file-item">
                  {file.name}
                  <button className="pdf2ppt-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="pdf2ppt-btn"
              disabled={loading}
            >
              Convert to PowerPoint
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="presentation.pptx"
                className="pdf2ppt-download-link"
              >
                ⬇ Download PowerPoint File
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="pdf2ppt-popup-overlay">
          <div className="pdf2ppt-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="pdf2ppt-popup-loading-gif" />
                <p>Converting your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="pdf2ppt-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
