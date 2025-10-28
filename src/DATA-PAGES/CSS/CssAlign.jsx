import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssAlign = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Alignment</h1>
        <p className={styles.description}>
          CSS provides different ways to align text, inline elements, block
          elements, and flexbox items. Let's explore the most common alignment
          techniques.
        </p>

        {/* Text Alignment */}
        <h2 className={styles.subtitle}>1. Text Alignment</h2>
        <p className={styles.text}>
          The <code>text-align</code> property aligns text horizontally inside
          an element.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`p {
  text-align: center;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <p style={{ textAlign: "left" }}>This text is left aligned.</p>
            <p style={{ textAlign: "center" }}>This text is center aligned.</p>
            <p style={{ textAlign: "right" }}>This text is right aligned.</p>
            <p style={{ textAlign: "justify" }}>
              This text is justified. It is spaced so that both edges of each
              line are aligned with the left and right margins.
            </p>
          </div>
        </div>

        {/* Vertical Alignment */}
        <h2 className={styles.subtitle}>2. Vertical Alignment</h2>
        <p className={styles.text}>
          The <code>vertical-align</code> property aligns inline or inline-block
          elements vertically relative to the line.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  vertical-align: middle;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "20px" }}>
            <span style={{ fontSize: "18px" }}>Text</span>
            <img
              src="https://via.placeholder.com/30"
              alt="box"
              style={{ verticalAlign: "top" }}
            />{" "}
            (top)
            <img
              src="https://via.placeholder.com/30"
              alt="box"
              style={{ verticalAlign: "middle" }}
            />{" "}
            (middle)
            <img
              src="https://via.placeholder.com/30"
              alt="box"
              style={{ verticalAlign: "bottom" }}
            />{" "}
            (bottom)
          </div>
        </div>

        {/* Flexbox Alignment */}
        <h2 className={styles.subtitle}>3. Flexbox Alignment</h2>
        <p className={styles.text}>
          With Flexbox, you can align items horizontally and vertically using{" "}
          <code>justify-content</code> and <code>align-items</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`.container {
  display: flex;
  justify-content: center;
  align-items: center;
}`}</pre>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              border: "1px solid #ccc",
              height: "150px",
              gap: "10px",
            }}
          >
            <div
              style={{
                background: "lightblue",
                padding: "20px",
                borderRadius: "4px",
              }}
            >
              Box 1
            </div>
            <div
              style={{
                background: "lightgreen",
                padding: "20px",
                borderRadius: "4px",
              }}
            >
              Box 2
            </div>
            <div
              style={{
                background: "lightpink",
                padding: "20px",
                borderRadius: "4px",
              }}
            >
              Box 3
            </div>
          </div>
        </div>

        {/* Table Summary */}
        <h2 className={styles.subtitle}>Alignment Summary</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Property</th>
              <th>Usage</th>
              <th>Values</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>text-align</td>
              <td>Aligns text horizontally</td>
              <td>left, right, center, justify</td>
            </tr>
            <tr>
              <td>vertical-align</td>
              <td>Aligns inline elements vertically</td>
              <td>top, middle, bottom, baseline</td>
            </tr>
            <tr>
              <td>justify-content</td>
              <td>Aligns flex items horizontally</td>
              <td>flex-start, center, space-between, space-around</td>
            </tr>
            <tr>
              <td>align-items</td>
              <td>Aligns flex items vertically</td>
              <td>flex-start, center, flex-end, stretch</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssAlign;
