import React, { useState,useRef } from "react";
import axios from "axios";
import "../styles/SplitPdfPage.css";
import split from "../assets/split.png";
import loadingGif from "../assets/load hand.gif";

export default function SplitPdfPage() {
  const [file, setFile] = useState(null);
  const [pages, setPages] = useState("");
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const fileInputRef = useRef(null);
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
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setDownloadUrl(null);
    }
  };
   const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  // ✅ Handle drag events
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

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setDownloadUrl(null);
    }
  };
  const handleZoneClick = () => {
    fileInputRef.current.click();
  };
  const handleSplit = async () => {
    if (!file) {
      openPopup("Please select a PDF file.");
      return;
    }
    if (!pages) {
      openPopup("Please enter page ranges (e.g., 1-2,3-4).");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("pages", pages);

    try {
      const response = await axios.post("http://localhost:8000/split", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/zip" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to split PDF. Please check your input ranges.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="split-page-title">
        <h1>Split PDF</h1>
        <h3 className="split-subtitle">
          Split your PDF into selected page ranges quickly and securely.
        </h3>
      </div>

      <div className="split-wrapper">
        <div className="split-image">
          <img src={split} alt="split illustration" />
        </div>

        <div className="split-card">
         <div
  className={`split-content drop-zone ${dragActive ? "active" : ""}`}
  onDragEnter={handleDragEnter}
  onDragOver={handleDragOver}
  onDragLeave={handleDragLeave}
  onDrop={handleDrop}
>
  <div className="custom-file-upload">
    <span className="file-text">
      {file ? file.name : "Drag & drop a PDF file or use the upload button"}
    </span>
    <label htmlFor="file-upload" className="file-btn">Upload</label>
    <input
      id="file-upload"
      type="file"
      accept="application/pdf"
      onChange={handleFileChange}
      className="hidden-input"
      ref={fileInputRef}
    />
  </div>


            {file && (
              <ul className="file-list">
                <li className="file-item">
                  {file.name}
                  <button
                    className="remove-btn"
                    onClick={() => setFile(null)}
                  >
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <input
              type="text"
              placeholder="Enter page ranges (e.g. 1-2,3-4)"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              className="pages-input"
            />

            <button
              onClick={handleSplit}
              className="split-btn"
              disabled={loading}
            >
              Split PDF
            </button>

            {downloadUrl && (
              <a href={downloadUrl} download="split_parts.zip" className="download-link">
                ⬇ Download Split PDFs (ZIP)
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="popup-overlay">
          <div className="popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="popup-loading-gif" />
                <p>Splitting your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
