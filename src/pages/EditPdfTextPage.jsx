import React, { useState } from "react";
import axios from "axios";
import "../styles/EditPdfTextPage.css"; // ✅ separate CSS
import editPdfImg from "../assets/edit-pdf.jpg"; // 👉 add your own illustration
import loadingGif from "../assets/load hand.gif"; // ✅ reuse gif

export default function EditPdfTextPage() {
  const [file, setFile] = useState(null);
  const [oldText, setOldText] = useState("");
  const [newText, setNewText] = useState("");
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

  const handleEdit = async () => {
    if (!file) {
      openPopup("Please select a PDF file to edit.");
      return;
    }
    if (!oldText || !newText) {
      openPopup("Please enter both old text and new text.");
      return;
    }

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("old_text", oldText);
    formData.append("new_text", newText);

    try {
      const response = await axios.post("http://localhost:8000/edit-pdf-text", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch (err) {
      console.error(err);
      openPopup("Failed to edit PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="editpdf-title">
        <h1>Edit PDF Text</h1>
        <h3 className="editpdf-subtitle">
          Replace specific text in your PDF easily.
        </h3>
      </div>

      <div className="editpdf-wrapper">
        <div className="editpdf-image">
          <img src={editPdfImg} alt="Edit PDF illustration" />
        </div>

        <div
          className={`editpdf-card drop-zone ${dragActive ? "active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="editpdf-content">
            <div className="editpdf-file-upload">
              <span className="editpdf-file-text">
                {file ? file.name : "Drag & drop a PDF here or click to upload"}
              </span>
              <label htmlFor="editpdf-upload" className="editpdf-file-btn">
                Upload
              </label>
              <input
                id="editpdf-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="editpdf-hidden-input"
              />
            </div>

            {file && (
              <ul className="editpdf-file-list">
                <li className="editpdf-file-item">
                  {file.name}
                  <button className="editpdf-remove-btn" onClick={() => setFile(null)}>
                    ✖
                  </button>
                </li>
              </ul>
            )}

            <input
              type="text"
              placeholder="Old text to replace"
              value={oldText}
              onChange={(e) => setOldText(e.target.value)}
              className="editpdf-text-input"
            />
            <input
              type="text"
              placeholder="New replacement text"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              className="editpdf-text-input"
            />

            <button
              onClick={handleEdit}
              className="editpdf-btn"
              disabled={loading}
            >
              Replace Text
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                download="edited.pdf"
                className="editpdf-download-link"
              >
                ⬇ Download Edited PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {(loading || showPopup) && (
        <div className="editpdf-popup-overlay">
          <div className="editpdf-popup-box">
            {loading ? (
              <>
                <img src={loadingGif} alt="Loading..." className="editpdf-popup-loading-gif" />
                <p>Editing your PDF... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="editpdf-popup-btn">OK</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
