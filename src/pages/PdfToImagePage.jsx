import React, { useState } from "react";
import axios from "axios";
import "../styles/PptToPdfPage.css"; // ✅ reuse ppt2pdf css
import pdfToImageImg from "../assets/pdf-image.jpg"; // 👉 add your own illustration
import loadingGif from "../assets/load hand.gif";

export default function PdfToImagePage() {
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

  const handleRemoveFile = () => {
    setFile(null);
    setDownloadUrl(null);
  };

  // ✅ Drag & Drop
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
      const pdfFile = e.dataTransfer.files[0];
      if (pdfFile.type === "application/pdf") {
        setFile(pdfFile);
        setDownloadUrl(null);
      } else {
        openPopup("Only PDF files are allowed.");
      }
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
      const response = await axios.post("http://localhost:8000/pdf-to-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/zip" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to convert PDF to images. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="ppt2pdf-title">
        <h1>PDF to Image</h1>
        <h3 className="ppt2pdf-subtitle">
          Convert your PDF into high-quality JPG images in seconds.
        </h3>
      </div>

      <div className="ppt2pdf-wrapper">
        <div className="ppt2pdf-image">
          <img src={pdfToImageImg} alt="PDF to Image illustration" />
        </div>

        <div
          className={`ppt2pdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="ppt2pdf-content">
            <div className="ppt2pdf-file-upload">
              <span className="ppt2pdf-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="file-upload" className="ppt2pdf-file-btn">
                Upload
              </label>
              <input
                id="file-upload"
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="ppt2pdf-hidden-input"
              />
            </div>

            {file && (
              <ul className="ppt2pdf-file-list">
                <li className="ppt2pdf-file-item">
                  {file.name}
                  <button
                    className="ppt2pdf-remove-btn"
                    onClick={handleRemoveFile}
                  >
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="ppt2pdf-btn"
              disabled={loading}
            >
              Convert to Images
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="pdf_images.zip"
                className="ppt2pdf-download-link"
              >
                ⬇ Download Images (ZIP)
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="ppt2pdf-popup-overlay">
          <div className="ppt2pdf-popup-box">
            {loading ? (
              <>
                <img
                  src={loadingGif}
                  alt="Loading..."
                  className="ppt2pdf-popup-loading-gif"
                />
                <p>Converting your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="ppt2pdf-popup-btn">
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
