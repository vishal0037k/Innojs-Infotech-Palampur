import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssPositions = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Position</h1>
        <p className={styles.description}>
          The <code>position</code> property in CSS specifies how an element is
          positioned in the document. It works with the properties{" "}
          <code>top</code>, <code>right</code>, <code>bottom</code>, and{" "}
          <code>left</code>.
        </p>

        {/* Static */}
        <h2 className={styles.subtitle}>1. position: static (default)</h2>
        <p className={styles.text}>
          Elements are positioned according to the normal document flow.{" "}
          <code>top</code>, <code>left</code>, etc. have no effect.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  position: static;
}`}</pre>
          <div className={styles.resultBox}>
            <div style={{ background: "lightblue", padding: "10px" }}>
              I am static (default).
            </div>
          </div>
        </div>

        {/* Relative */}
        <h2 className={styles.subtitle}>2. position: relative</h2>
        <p className={styles.text}>
          Elements are positioned relative to their normal position.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  position: relative;
  top: 20px;
  left: 20px;
}`}</pre>
          <div className={styles.resultBox} style={{ position: "relative" }}>
            <div
              style={{
                position: "relative",
                top: "20px",
                left: "20px",
                background: "lightgreen",
                padding: "10px",
              }}
            >
              I moved 20px down and right (relative).
            </div>
          </div>
        </div>

        {/* Absolute */}
        <h2 className={styles.subtitle}>3. position: absolute</h2>
        <p className={styles.text}>
          Elements are positioned relative to the nearest positioned ancestor
          (not static). If no ancestor is positioned, it uses{" "}
          <code>&lt;html&gt;</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.parent {
  position: relative;
}
div.child {
  position: absolute;
  top: 10px;
  right: 10px;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              position: "relative",
              height: "100px",
              background: "#f2f2f2",
              border: "1px solid #ccc",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                background: "salmon",
                padding: "5px",
              }}
            >
              Absolute child
            </div>
          </div>
        </div>

        {/* Fixed */}
        <h2 className={styles.subtitle}>4. position: fixed</h2>
        <p className={styles.text}>
          The element is positioned relative to the viewport. It stays in the
          same place even if the page is scrolled.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  position: fixed;
  bottom: 10px;
  right: 10px;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{ height: "150px", overflow: "auto" }}
          >
            <p>Scroll this box ↓</p>
            <p style={{ height: "200px" }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <div
              style={{
                position: "fixed",
                bottom: "10px",
                right: "10px",
                background: "orange",
                padding: "5px",
              }}
            >
              Fixed element
            </div>
          </div>
        </div>

        {/* Sticky */}
        <h2 className={styles.subtitle}>5. position: sticky</h2>
        <p className={styles.text}>
          The element is positioned based on the user’s scroll position. It
          toggles between <code>relative</code> and <code>fixed</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  position: sticky;
  top: 0;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{ height: "150px", overflowY: "scroll" }}
          >
            <div
              style={{
                position: "sticky",
                top: "0",
                background: "#ffcc00",
                padding: "5px",
              }}
            >
              I stick to the top!
            </div>
            <p style={{ height: "200px" }}>
              Keep scrolling... I stick until container ends!
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Position Property Comparison</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Value</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>static</td>
              <td>Default, positioned in normal flow.</td>
            </tr>
            <tr>
              <td>relative</td>
              <td>Positioned relative to its normal position.</td>
            </tr>
            <tr>
              <td>absolute</td>
              <td>
                Positioned relative to the nearest positioned ancestor.
              </td>
            </tr>
            <tr>
              <td>fixed</td>
              <td>Positioned relative to the viewport.</td>
            </tr>
            <tr>
              <td>sticky</td>
              <td>
                Switches between relative and fixed depending on scroll.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssPositions;
