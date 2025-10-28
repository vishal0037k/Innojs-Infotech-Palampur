import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssTooltip = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Tooltips</h1>
        <p className={styles.description}>
          A tooltip is a small pop-up box that appears when a user hovers over
          an element. Tooltips provide helpful information without cluttering
          the page. In CSS, tooltips can be created using <code>position</code>,
          <code>visibility</code>, and <code>:hover</code>.
        </p>

        {/* Tooltip Top */}
        <h2 className={styles.subtitle}>1. Tooltip Top</h2>
        <div className={styles.exampleBlock}>
          <pre>{`.tooltip {
  position: relative;
  display: inline-block;
}

.tooltip .tooltip-text {
  visibility: hidden;
  position: absolute;
  bottom: 125%;
  left: 50%;
  transform: translateX(-50%);
  background: black;
  color: white;
  padding: 5px 8px;
  border-radius: 4px;
}

.tooltip:hover .tooltip-text {
  visibility: visible;
}`}</pre>
          <div className="tooltip" style={{ position: "relative", display: "inline-block", margin: "30px" }}>
            <button>Hover me</button>
            <span
              className="tooltip-text"
              style={{
                visibility: "hidden",
                width: "120px",
                backgroundColor: "black",
                color: "#fff",
                textAlign: "center",
                borderRadius: "6px",
                padding: "5px 0",
                position: "absolute",
                zIndex: 1,
                bottom: "125%",
                left: "50%",
                marginLeft: "-60px",
              }}
            >
              Tooltip on Top
            </span>
          </div>
          <style>{`
            .tooltip:hover .tooltip-text {
              visibility: visible;
            }
          `}</style>
        </div>

        {/* Tooltip Right */}
        <h2 className={styles.subtitle}>2. Tooltip Right</h2>
        <div className={styles.exampleBlock}>
          <div className="tooltip" style={{ position: "relative", display: "inline-block", margin: "30px" }}>
            <button>Hover me</button>
            <span
              className="tooltip-text"
              style={{
                visibility: "hidden",
                width: "120px",
                backgroundColor: "black",
                color: "#fff",
                textAlign: "center",
                borderRadius: "6px",
                padding: "5px 0",
                position: "absolute",
                zIndex: 1,
                top: "50%",
                left: "105%",
                transform: "translateY(-50%)",
              }}
            >
              Tooltip on Right
            </span>
          </div>
          <style>{`
            .tooltip:hover .tooltip-text {
              visibility: visible;
            }
          `}</style>
        </div>

        {/* Tooltip Bottom */}
        <h2 className={styles.subtitle}>3. Tooltip Bottom</h2>
        <div className={styles.exampleBlock}>
          <div className="tooltip" style={{ position: "relative", display: "inline-block", margin: "30px" }}>
            <button>Hover me</button>
            <span
              className="tooltip-text"
              style={{
                visibility: "hidden",
                width: "120px",
                backgroundColor: "black",
                color: "#fff",
                textAlign: "center",
                borderRadius: "6px",
                padding: "5px 0",
                position: "absolute",
                zIndex: 1,
                top: "125%",
                left: "50%",
                transform: "translateX(-50%)",
              }}
            >
              Tooltip on Bottom
            </span>
          </div>
          <style>{`
            .tooltip:hover .tooltip-text {
              visibility: visible;
            }
          `}</style>
        </div>

        {/* Tooltip Left */}
        <h2 className={styles.subtitle}>4. Tooltip Left</h2>
        <div className={styles.exampleBlock}>
          <div className="tooltip" style={{ position: "relative", display: "inline-block", margin: "30px" }}>
            <button>Hover me</button>
            <span
              className="tooltip-text"
              style={{
                visibility: "hidden",
                width: "120px",
                backgroundColor: "black",
                color: "#fff",
                textAlign: "center",
                borderRadius: "6px",
                padding: "5px 0",
                position: "absolute",
                zIndex: 1,
                top: "50%",
                right: "105%",
                transform: "translateY(-50%)",
              }}
            >
              Tooltip on Left
            </span>
          </div>
          <style>{`
            .tooltip:hover .tooltip-text {
              visibility: visible;
            }
          `}</style>
        </div>
      </div>
    </>
  );
};

export default CssTooltip;
