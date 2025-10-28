import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssZindex = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS z-index</h1>
        <p className={styles.description}>
          The <code>z-index</code> property in CSS specifies the stack order of
          elements. An element with a higher <code>z-index</code> is displayed
          in front of an element with a lower <code>z-index</code>.
        </p>

        {/* Basic Example */}
        <h2 className={styles.subtitle}>1. Basic Example</h2>
        <p className={styles.text}>
          By default, elements stack in the order they appear in the HTML. You
          can change this using <code>z-index</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.box1 {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 1;
}
div.box2 {
  position: absolute;
  top: 40px;
  left: 40px;
  z-index: 2;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              position: "relative",
              height: "120px",
              background: "#f9f9f9",
              border: "1px solid #ccc",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "20px",
                left: "20px",
                width: "100px",
                height: "100px",
                background: "skyblue",
                zIndex: 1,
              }}
            >
              Box 1 (z-index: 1)
            </div>
            <div
              style={{
                position: "absolute",
                top: "40px",
                left: "40px",
                width: "100px",
                height: "100px",
                background: "tomato",
                zIndex: 2,
              }}
            >
              Box 2 (z-index: 2)
            </div>
          </div>
        </div>

        {/* Negative z-index */}
        <h2 className={styles.subtitle}>2. Negative z-index</h2>
        <p className={styles.text}>
          Elements with a negative <code>z-index</code> are placed behind normal
          content.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.behind {
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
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
                left: "10px",
                width: "100px",
                height: "100px",
                background: "lightgray",
                zIndex: -1,
              }}
            >
              Behind (-1)
            </div>
            <p style={{ padding: "10px", position: "relative", zIndex: 1 }}>
              This text is above the gray box (z-index: -1).
            </p>
          </div>
        </div>

        {/* z-index without positioning */}
        <h2 className={styles.subtitle}>3. Important Note</h2>
        <p className={styles.text}>
          The <code>z-index</code> property only works on elements that have a{" "}
          <strong>position value</strong> other than <code>static</code> (like{" "}
          <code>relative</code>, <code>absolute</code>, <code>fixed</code>, or{" "}
          <code>sticky</code>).
        </p>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>z-index Summary</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>z-index Value</th>
              <th>Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>auto</td>
              <td>Default. Stacks based on order in DOM.</td>
            </tr>
            <tr>
              <td>positive number</td>
              <td>Element will be above elements with lower z-index.</td>
            </tr>
            <tr>
              <td>0</td>
              <td>
                Normal stacking context, may overlap depending on DOM order.
              </td>
            </tr>
            <tr>
              <td>negative number</td>
              <td>Element will be behind normal elements.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssZindex;
