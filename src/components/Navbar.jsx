// src/components/Navbar.js
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FaFilePdf,
  FaFileWord,
  FaFilePowerpoint,
  FaFileExcel,
  FaFileImage,
  FaHtml5,
  FaCompress,
  FaWrench,
  FaLock,
  FaUnlock,
  FaWater,
  FaTint,
} from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import { AiOutlineScissor } from "react-icons/ai";
import {
  MdOutlineFindInPage,
  MdEditDocument,
  MdCrop,
  MdOutlineRotateRight,
} from "react-icons/md";

import "../styles/Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [dropdownOpen, setDropdownOpen] = useState(null); // which dropdown is open
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const navRef = useRef(null);
  const timeoutRef = useRef(null);

  // Track screen size to switch behavior
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setDropdownOpen(null); // reset dropdown when resizing
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close dropdown when clicking outside (mobile + desktop)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setDropdownOpen(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Close dropdown & mobile menu on link click
  const handleMenuClick = () => {
    setDropdownOpen(null);
    setIsOpen(false);
  };

  // Desktop hover behavior
  const handleMouseEnter = (menu) => {
    if (isMobile) return; // disable hover on mobile
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(menu);
  };

  const handleMouseLeave = () => {
    if (isMobile) return; // disable hover on mobile
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(null);
    }, 200);
  };

  // Mobile click toggle
  const toggleDropdown = (menu) => {
    if (dropdownOpen === menu) {
      setDropdownOpen(null); // close if already open
    } else {
      setDropdownOpen(menu); // open selected menu
    }
  };

  return (
    <nav className="navbar" ref={navRef}>
      {/* Logo */}
      <Link style={{ textDecoration: "none" }} to="/" onClick={handleMenuClick}>
        <div className="nav-logo">
          <FaFilePdf className="logo-pdf" style={{ color: "#06c000" }} />
          <p>PDF Tools</p>
        </div>
      </Link>

      {/* Center Nav Links */}
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        {/* Convert PDF Dropdown */}
        <div
          className="dropdown"
          onMouseEnter={() => handleMouseEnter("convert")}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className={`dropbtn ${dropdownOpen === "convert" ? "active" : ""}`}
            onClick={() => toggleDropdown("convert")}
          >
            Convert PDF <FiChevronDown className="arrow" />
          </button>

          {dropdownOpen === "convert" && (
            <div className="dropdown-content grouped">
              <div className="dropdown-group">
                <h4>CONVERT TO PDF</h4>
                <Link to="/word-to-pdf" className="menu-item" onClick={handleMenuClick}>
                  <FaFileWord className="icon word" /> WORD → PDF
                </Link>
                <Link to="/ppt-to-pdf" className="menu-item" onClick={handleMenuClick}>
                  <FaFilePowerpoint className="icon ppt" /> POWERPOINT → PDF
                </Link>
                <Link to="/excel-to-pdf" className="menu-item" onClick={handleMenuClick}>
                  <FaFileExcel className="icon excel" /> EXCEL → PDF
                </Link>
                <Link to="/html-to-pdf" className="menu-item" onClick={handleMenuClick}>
                  <FaHtml5 className="icon html" /> HTML → PDF
                </Link>
              </div>
              <div className="dropdown-group">
                <h4>CONVERT FROM PDF</h4>
                <Link to="/pdf-to-word" className="menu-item" onClick={handleMenuClick}>
                  <FaFileWord className="icon word" /> PDF → WORD
                </Link>
                <Link to="/pdf-to-ppt" className="menu-item" onClick={handleMenuClick}>
                  <FaFilePowerpoint className="icon ppt" /> PDF → POWERPOINT
                </Link>
                <Link to="/pdf-to-excel" className="menu-item" onClick={handleMenuClick}>
                  <FaFileExcel className="icon excel" /> PDF → EXCEL
                </Link>
                <Link to="/pdf-to-image" className="menu-item" onClick={handleMenuClick}>
                  <FaFileImage className="icon image" /> PDF → IMAGE
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* PDF Tools Dropdown */}
        <div
          className="dropdown"
          onMouseEnter={() => handleMouseEnter("tools")}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className={`dropbtn ${dropdownOpen === "tools" ? "active" : ""}`}
            onClick={() => toggleDropdown("tools")}
          >
            PDF Tools <FiChevronDown className="arrow" />
          </button>

          {dropdownOpen === "tools" && (
            <div className="dropdown-content single-col">
              <Link to="/mergepdf" className="menu-item" onClick={handleMenuClick}>
                <AiOutlineScissor className="icon scissor" /> Merge PDF
              </Link>
              <Link to="/split" className="menu-item" onClick={handleMenuClick}>
                <AiOutlineScissor className="icon scissor" /> Split PDF
              </Link>
              <Link to="/compress" className="menu-item" onClick={handleMenuClick}>
                <FaCompress className="icon compress" /> Compress PDF
              </Link>
              <Link to="/remove-pages" className="menu-item" onClick={handleMenuClick}>
                <MdOutlineFindInPage className="icon page" /> Remove Page
              </Link>
              <Link to="/extract-pages" className="menu-item" onClick={handleMenuClick}>
                <MdOutlineFindInPage className="icon page" /> Extract Pages
              </Link>
              <Link to="/organize-pdf" className="menu-item" onClick={handleMenuClick}>
                <MdEditDocument className="icon organize" /> Organize PDF
              </Link>
              <Link to="/repair-pdf" className="menu-item" onClick={handleMenuClick}>
                <FaWrench className="icon repair" /> Repair PDF
              </Link>
              <Link to="/ocr" className="menu-item" onClick={handleMenuClick}>
                <MdEditDocument className="icon ocr" /> OCR
              </Link>
              <Link to="/rotate" className="menu-item" onClick={handleMenuClick}>
                <MdOutlineRotateRight className="icon rotate" /> Rotate PDF
              </Link>
              <Link to="/addwatermark" className="menu-item" onClick={handleMenuClick}>
                <FaTint className="icon watermark-add" /> Add Watermark
              </Link>
              <Link to="/removewatermark" className="menu-item" onClick={handleMenuClick}>
                <FaWater className="icon watermark-remove" /> Remove Watermark
              </Link>
              <Link to="/crop-pdf" className="menu-item" onClick={handleMenuClick}>
                <MdCrop className="icon crop" /> Crop PDF
              </Link>
              <Link to="/edit-pdf" className="menu-item" onClick={handleMenuClick}>
                <MdEditDocument className="icon edit" /> Edit PDF
              </Link>
              <Link to="/unlock-pdf" className="menu-item" onClick={handleMenuClick}>
                <FaUnlock className="icon unlock" /> Unlock PDF
              </Link>
              <Link to="/protect-pdf" className="menu-item" onClick={handleMenuClick}>
                <FaLock className="icon protect" /> Protect PDF
              </Link>
            </div>
          )}
        </div>

        {/* JPG Tools Dropdown */}
        <div
          className="dropdown"
          onMouseEnter={() => handleMouseEnter("jpg")}
          onMouseLeave={handleMouseLeave}
        >
          <button
            className={`dropbtn ${dropdownOpen === "jpg" ? "active" : ""}`}
            onClick={() => toggleDropdown("jpg")}
          >
            JPG Tools <FiChevronDown className="arrow" />
          </button>

          {dropdownOpen === "jpg" && (
            <div className="dropdown-content single-col">
              <Link to="/resize-image" className="menu-item" onClick={handleMenuClick}>
                <FaFileImage className="icon image" /> Resize Image
              </Link>
              <Link to="/scale-image" className="menu-item" onClick={handleMenuClick}>
                <FaFileImage className="icon image" /> Scale Image
              </Link>
               <Link to="/scale-image" className="menu-item" onClick={handleMenuClick}>
                <FaFileImage className="icon image" /> Scale Image
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Right Side */}
      <div className="nav-auth">
        <Link to="/login" className="login-btn">Login</Link>
        <Link to="/signup" className="signup-btn">Sign up</Link>
      </div>

      {/* Hamburger for Mobile */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
}
