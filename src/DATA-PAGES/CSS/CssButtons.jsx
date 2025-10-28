import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssButtons = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Buttons</h1>
        <p className={styles.description}>
          CSS buttons are styled HTML buttons that improve user experience by
          making interactions more intuitive and visually appealing. We can
          customize their background, color, borders, padding, and add hover or
          active effects. Below are some common examples of button styles.
        </p>

        {/* Default Button */}
        <h2 className={styles.subtitle}>1. Default Button</h2>
        <p className={styles.text}>
          A simple button with basic background and padding.
        </p>
        <button
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "10px 20px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Default Button
        </button>

        {/* Hover Button */}
        <h2 className={styles.subtitle}>2. Hover Effect</h2>
        <p className={styles.text}>
          Adding <code>:hover</code> allows a button to change when the user
          points at it.
        </p>
        <button
          style={{
            backgroundColor: "#008CBA",
            color: "white",
            padding: "10px 20px",
            border: "none",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = "#005f73")
          }
          onMouseLeave={(e) =>
            (e.target.style.backgroundColor = "#008CBA")
          }
        >
          Hover Me
        </button>

        {/* Rounded Button */}
        <h2 className={styles.subtitle}>3. Rounded Button</h2>
        <p className={styles.text}>
          Buttons can have rounded corners using <code>border-radius</code>.
        </p>
        <button
          style={{
            backgroundColor: "#f44336",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
          }}
        >
          Rounded Button
        </button>

        {/* Outline Button */}
        <h2 className={styles.subtitle}>4. Outline Button</h2>
        <p className={styles.text}>
          Outline buttons have transparent backgrounds with colored borders.
        </p>
        <button
          style={{
            backgroundColor: "transparent",
            color: "#4CAF50",
            padding: "10px 20px",
            border: "2px solid #4CAF50",
            cursor: "pointer",
          }}
        >
          Outline Button
        </button>

        {/* Disabled Button */}
        <h2 className={styles.subtitle}>5. Disabled Button</h2>
        <p className={styles.text}>
          A disabled button is inactive and does not respond to user clicks.
        </p>
        <button
          disabled
          style={{
            backgroundColor: "#ddd",
            color: "#999",
            padding: "10px 20px",
            border: "none",
            cursor: "not-allowed",
          }}
        >
          Disabled Button
        </button>
      </div>
    </>
  );
};

export default CssButtons;
