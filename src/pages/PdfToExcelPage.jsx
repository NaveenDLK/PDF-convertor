import React, { useState } from "react";
import axios from "axios";
import "../styles/PdfToExcelPage.css"; // ✅ separate CSS file
import pdfToExcelImg from "../assets/pdf-excel.jpg"; // 👉 add your Excel illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse loader gif

export default function PdfToExcelPage() {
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
      const response = await axios.post(
        "http://localhost:8000/pdf-to-excel",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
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
      <div className="pdf2excel-title">
        <h1>PDF to Excel</h1>
        <h3 className="pdf2excel-subtitle">
          Convert your PDF tables into editable Excel spreadsheets easily.
        </h3>
      </div>

      <div className="pdf2excel-wrapper">
        <div className="pdf2excel-image">
          <img src={pdfToExcelImg} alt="PDF to Excel illustration" />
        </div>

        <div
          className={`pdf2excel-card drop-zone ${dragActive ? "active" : ""}`}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="pdf2excel-content">
            <div className="pdf2excel-file-upload">
              <span className="pdf2excel-file-text">
                {file
                  ? file.name
                  : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="pdf2excel-upload" className="pdf2excel-file-btn">
                Upload
              </label>
              <input
                id="pdf2excel-upload"
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="pdf2excel-hidden-input"
              />
            </div>

            {file && (
              <ul className="pdf2excel-file-list">
                <li className="pdf2excel-file-item">
                  {file.name}
                  <button
                    className="pdf2excel-remove-btn"
                    onClick={() => setFile(null)}
                  >
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <button
              onClick={handleConvert}
              className="pdf2excel-btn"
              disabled={loading}
            >
              Convert to Excel
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="document.xlsx"
                className="pdf2excel-download-link"
              >
                ⬇ Download Excel File
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="pdf2excel-popup-overlay">
          <div className="pdf2excel-popup-box">
            {loading ? (
              <>
                <img
                  src={loadingGif}
                  alt="Loading..."
                  className="pdf2excel-popup-loading-gif"
                />
                <p>Converting your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="pdf2excel-popup-btn">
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
