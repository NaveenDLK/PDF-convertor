import React, { useState } from "react";
import axios from "axios";
import "../styles/GeneratePasswrdPage.css";
import passwordImg from "../assets/password.jpg";
import loadingGif from "../assets/load hand.gif";

export default function GeneratePasswordPage() {
  const [length, setLength] = useState(12);
  const [useUppercase, setUseUppercase] = useState(true);
  const [useLowercase, setUseLowercase] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);

  const [loading, setLoading] = useState(false);
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const openPopup = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
  };
  const closePopup = () => {
    setShowPopup(false);
    setPopupMessage("");
  };

  const handleGenerate = async () => {
    if (length < 8 || length > 64) {
      openPopup("Password length must be between 8 and 64 characters.");
      return;
    }

    setLoading(true);
    setGeneratedPassword("");
    setCopied(false);

    try {
      const response = await axios.post(
        "http://localhost:8000/generate-password",
        new URLSearchParams({
          length,
          use_uppercase: useUppercase,
          use_lowercase: useLowercase,
          use_numbers: useNumbers,
          use_symbols: useSymbols,
        })
      );
      setGeneratedPassword(response.data.password);
    } catch (err) {
      console.error(err);
      openPopup("Failed to generate password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPassword);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      <div className="genpass-title">
        <h1>Generate Password</h1>
        <h3 className="genpass-subtitle">
          Generate a strong password based on your preferences.
        </h3>
      </div>

      <div className="genpass-wrapper">
        <div className="genpass-image">
          <img src={passwordImg} alt="Password illustration" />
        </div>

        <div className="genpass-card">
          <div className="genpass-content">
            <div className="genpass-inputs">
              <label>
                Length:
                {/* <span>{length}</span> */}
                <input
                  type="number"
                  min="8"
                  max="64"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                />
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={useUppercase}
                  onChange={(e) => setUseUppercase(e.target.checked)}
                />
                Uppercase
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={useLowercase}
                  onChange={(e) => setUseLowercase(e.target.checked)}
                />
                Lowercase
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={useNumbers}
                  onChange={(e) => setUseNumbers(e.target.checked)}
                />
                Numbers
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={useSymbols}
                  onChange={(e) => setUseSymbols(e.target.checked)}
                />
                Symbols
              </label>
            </div>

            <button
              onClick={handleGenerate}
              className="genpass-btn"
              disabled={loading}
            >
              Generate Password
            </button>

            {generatedPassword && (
              <div className="genpass-result">
                <div className="genpass-box">{generatedPassword}</div>
                <button
                  onClick={handleCopy}
                  className={`genpass-copy-btn ${copied ? "copied" : ""}`}
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {loading || showPopup ? (
        <div className="genpass-popup-overlay">
          <div className="genpass-popup-box">
            {loading ? (
              <>
                <img
                  src={loadingGif}
                  alt="Loading..."
                  className="genpass-popup-loading-gif"
                />
                <p>Generating password... Please wait</p>
              </>
            ) : (
              <>
                <p>{popupMessage}</p>
                <button onClick={closePopup} className="genpass-popup-btn">
                  OK
                </button>
              </>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
