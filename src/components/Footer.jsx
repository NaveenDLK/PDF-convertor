import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-links">
          {/* <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy Policy</Link> */}
        </div>
        <p className="footer-text">
          &copy; {new Date().getFullYear()} PDF Tools. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
