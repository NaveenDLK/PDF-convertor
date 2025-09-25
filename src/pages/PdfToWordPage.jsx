import React, { useState } from "react";
import axios from "axios";
import "../styles/PdfToWordPage.css"; // ✅ separate CSS
import pdfToWordImg from "../assets/pdf-word.jpg"; // 👉 add your own illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function PdfToWordPage() {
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
      const response = await axios.post("http://localhost:8000/pdf-to-word", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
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
      <div className="pdf2word-title">
        <h1>PDF to Word</h1>
        <h3 className="pdf2word-subtitle">
          Convert your PDF documents into editable Word files easily.
        </h3>
      </div>

      <div className="pdf2word-wrapper">
        <div className="pdf2word-image">
          <img src={pdfToWordImg} alt="PDF to Word illustration" />
        </div>

        <div
          className={`pdf2word-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="pdf2word-content">
            <div className="pdf2word-file-upload">
              <span className="pdf2word-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="pdf2word-upload" className="pdf2word-file-btn">
                Upload
              </label>
              <input
                id="pdf2word-upload"
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="pdf2word-hidden-input"
              />
            </div>

            {file && (
              <ul className="pdf2word-file-list">
                <li className="pdf2word-file-item">
                  {file.name}
                  <button className="pdf2word-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="pdf2word-btn"
              disabled={loading}
            >
              Convert to Word
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="document.docx"
                className="pdf2word-download-link"
              >
                ⬇ Download Word File
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="pdf2word-popup-overlay">
          <div className="pdf2word-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="pdf2word-popup-loading-gif" />
                <p>Converting your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="pdf2word-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
