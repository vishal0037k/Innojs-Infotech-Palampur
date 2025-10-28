import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssInlineBlock = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Inline vs Block vs Inline-Block</h1>
        <p className={styles.description}>
          In CSS, every element is either a <b>block-level</b> element, an{" "}
          <b>inline</b> element, or can be styled as <b>inline-block</b>. These
          values affect how elements behave in the layout.
        </p>

        {/* Inline Example */}
        <h2 className={styles.subtitle}>1. Inline Elements</h2>
        <p className={styles.text}>
          Inline elements do not start on a new line. They only take up as much
          width as necessary. Examples: <code>&lt;span&gt;</code>,{" "}
          <code>&lt;a&gt;</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`span {
  display: inline;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <span
              style={{
                display: "inline",
                background: "lightblue",
                padding: "5px",
              }}
            >
              Inline 1
            </span>
            <span
              style={{
                display: "inline",
                background: "lightgreen",
                padding: "5px",
              }}
            >
              Inline 2
            </span>
            <span
              style={{
                display: "inline",
                background: "lightpink",
                padding: "5px",
              }}
            >
              Inline 3
            </span>
          </div>
        </div>

        {/* Block Example */}
        <h2 className={styles.subtitle}>2. Block Elements</h2>
        <p className={styles.text}>
          Block-level elements always start on a new line and take up the full
          width available. Examples: <code>&lt;div&gt;</code>,{" "}
          <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  display: block;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <div
              style={{
                display: "block",
                background: "lightblue",
                padding: "5px",
                marginBottom: "5px",
              }}
            >
              Block 1
            </div>
            <div
              style={{
                display: "block",
                background: "lightgreen",
                padding: "5px",
                marginBottom: "5px",
              }}
            >
              Block 2
            </div>
            <div
              style={{
                display: "block",
                background: "lightpink",
                padding: "5px",
              }}
            >
              Block 3
            </div>
          </div>
        </div>

        {/* Inline-Block Example */}
        <h2 className={styles.subtitle}>3. Inline-Block Elements</h2>
        <p className={styles.text}>
          Inline-block elements behave like inline elements (no new line) but
          allow setting width and height like block elements.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`span {
  display: inline-block;
  width: 100px;
  height: 50px;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <span
              style={{
                display: "inline-block",
                width: "100px",
                height: "50px",
                background: "lightblue",
                textAlign: "center",
                lineHeight: "50px",
                marginRight: "5px",
              }}
            >
              Box 1
            </span>
            <span
              style={{
                display: "inline-block",
                width: "100px",
                height: "50px",
                background: "lightgreen",
                textAlign: "center",
                lineHeight: "50px",
                marginRight: "5px",
              }}
            >
              Box 2
            </span>
            <span
              style={{
                display: "inline-block",
                width: "100px",
                height: "50px",
                background: "lightpink",
                textAlign: "center",
                lineHeight: "50px",
              }}
            >
              Box 3
            </span>
          </div>
        </div>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Comparison Table</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Display Type</th>
              <th>Starts on New Line?</th>
              <th>Respects Width/Height?</th>
              <th>Example Elements</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>inline</td>
              <td>No</td>
              <td>No</td>
              <td>&lt;span&gt;, &lt;a&gt;</td>
            </tr>
            <tr>
              <td>block</td>
              <td>Yes</td>
              <td>Yes</td>
              <td>&lt;div&gt;, &lt;p&gt;</td>
            </tr>
            <tr>
              <td>inline-block</td>
              <td>No</td>
              <td>Yes</td>
              <td>Custom styled &lt;span&gt;, &lt;li&gt;</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssInlineBlock;
