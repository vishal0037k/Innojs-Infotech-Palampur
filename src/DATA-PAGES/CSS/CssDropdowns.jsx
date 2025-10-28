import React, { useState } from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssDropdowns = () => {
  const [showBasic, setShowBasic] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);

  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Dropdowns</h1>
        <p className={styles.description}>
          Dropdown menus hide and show content when a user interacts with a button or navigation item.
          They are often used in navigation bars or forms.
        </p>

        {/* Basic Dropdown */}
        <h2 className={styles.subtitle}>1. Basic Dropdown</h2>
        <p className={styles.text}>
          A dropdown can be created with a button and hidden menu that appears when clicked.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  background-color: #f9f9f9;
  min-width: 160px;
  border: 1px solid #ccc;
}

.dropdown:hover .dropdown-content {
  display: block;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <div style={{ position: "relative", display: "inline-block" }}>
              <button
                onClick={() => setShowBasic(!showBasic)}
                style={{
                  padding: "10px 20px",
                  background: "#4CAF50",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Dropdown ▾
              </button>
              {showBasic && (
                <div
                  style={{
                    position: "absolute",
                    backgroundColor: "#f9f9f9",
                    minWidth: "160px",
                    border: "1px solid #ccc",
                    padding: "10px",
                    marginTop: "5px",
                    zIndex: "1",
                  }}
                >
                  <p>Option 1</p>
                  <p>Option 2</p>
                  <p>Option 3</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dropdown in Navbar */}
        <h2 className={styles.subtitle}>2. Dropdown in Navbar</h2>
        <p className={styles.text}>
          Dropdowns are often used inside navigation bars for better menu organization.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`.navbar {
  background-color: #333;
  overflow: hidden;
}

.navbar a {
  float: left;
  color: white;
  padding: 14px 16px;
  text-decoration: none;
}

.dropdown:hover .dropdown-content {
  display: block;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <div
              style={{
                backgroundColor: "#333",
                overflow: "hidden",
                borderRadius: "6px",
              }}
            >
              <a
                href="#"
                style={{
                  float: "left",
                  color: "white",
                  padding: "14px 16px",
                  textDecoration: "none",
                }}
              >
                Home
              </a>

              <div style={{ float: "left", position: "relative" }}>
                <button
                  onClick={() => setShowNavbar(!showNavbar)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "white",
                    padding: "14px 16px",
                    cursor: "pointer",
                  }}
                >
                  Services ▾
                </button>
                {showNavbar && (
                  <div
                    style={{
                      position: "absolute",
                      backgroundColor: "#f9f9f9",
                      minWidth: "160px",
                      border: "1px solid #ccc",
                      zIndex: "1",
                    }}
                  >
                    <a
                      href="#"
                      style={{
                        display: "block",
                        padding: "10px",
                        textDecoration: "none",
                        color: "#333",
                      }}
                    >
                      Web Design
                    </a>
                    <a
                      href="#"
                      style={{
                        display: "block",
                        padding: "10px",
                        textDecoration: "none",
                        color: "#333",
                      }}
                    >
                      SEO
                    </a>
                    <a
                      href="#"
                      style={{
                        display: "block",
                        padding: "10px",
                        textDecoration: "none",
                        color: "#333",
                      }}
                    >
                      Marketing
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <ul className={styles.list}>
          <li>Dropdowns hide content until the user interacts.</li>
          <li>They are created using <code>position: absolute</code> and toggled with CSS or JavaScript.</li>
          <li>Common in forms, navbars, and UI menus.</li>
        </ul>
      </div>
    </>
  );
};

export default CssDropdowns;
