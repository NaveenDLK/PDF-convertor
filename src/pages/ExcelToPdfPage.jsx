import React, { useState } from "react";
import axios from "axios";
import "../styles/PptToPdfPage.css"; // ✅ reuse the same CSS
import excelToPdfImg from "../assets/excel-pdf.jpg"; // 👉 add your Excel illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function ExcelToPdfPage() {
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
      openPopup("Please select an Excel file to convert.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:8000/excel-to-pdf", // ✅ Excel API endpoint
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to convert Excel. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="ppt2pdf-title">
        <h1>Excel to PDF</h1>
        <h3 className="ppt2pdf-subtitle">
          Convert your Excel spreadsheets into PDF files easily.
        </h3>
      </div>

      <div className="ppt2pdf-wrapper">
        <div className="ppt2pdf-image">
          <img src={excelToPdfImg} alt="Excel to PDF illustration" />
        </div>

        <div
          className={`ppt2pdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="ppt2pdf-content">
            <div className="ppt2pdf-file-upload">
              <span className="ppt2pdf-file-text">
                {file ? file.name : "Drag & drop an Excel file here or click to upload"}
              </span>
              <label htmlFor="excel2pdf-upload" className="ppt2pdf-file-btn">
                Upload
              </label>
              <input
                id="excel2pdf-upload"
                type="file"
                accept=".xls,.xlsx"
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
                    onClick={() => setFile(null)}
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
              Convert to PDF
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="document.pdf"
                className="ppt2pdf-download-link"
              >
                ⬇ Download PDF File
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
                <p>Converting your Excel file... Please wait</p>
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
