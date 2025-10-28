import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssMargins = () => {
  return (
    <>
      <div className={styles.introMain}>
        {/* Header */}
        <CssHeader />

        {/* Page Title */}
        <h1 className={styles.title}>CSS Margins</h1>
        <p className={styles.description}>
          The CSS <code>margin</code> property is used to create space around
          elements, outside of any defined borders. Margins are completely
          transparent and can be set for all sides of an element.
        </p>

        {/* Margin Properties */}
        <h2 className={styles.subtitle}>Margin Properties</h2>
        <ul className={styles.list}>
          <li><b>margin-top</b> – Sets the top margin.</li>
          <li><b>margin-right</b> – Sets the right margin.</li>
          <li><b>margin-bottom</b> – Sets the bottom margin.</li>
          <li><b>margin-left</b> – Sets the left margin.</li>
          <li><b>margin (shorthand)</b> – Sets all margins in one line.</li>
          <li><b>margin: auto</b> – Automatically adjusts margins (commonly used to center elements).</li>
        </ul>

        {/* Example Block */}
        <div className={styles.exampleBlock}>
          <h3>Example: Different Margins</h3>
          <pre>{`/* Individual sides */
p {
  margin-top: 20px;
  margin-bottom: 30px;
}

/* Shorthand (top, right, bottom, left) */
div {
  margin: 10px 20px 30px 40px;
}

/* Shorthand (top/bottom, left/right) */
h1 {
  margin: 20px 40px;
}

/* Center an element */
.container {
  margin: 0 auto;
}`}</pre>

          <div className={styles.resultBox}>
            <p style={{ marginTop: "20px", marginBottom: "30px", border: "1px solid #ccc", padding: "5px" }}>
              Paragraph with <b>top</b> and <b>bottom</b> margins
            </p>
            <div
              style={{
                margin: "10px 20px 30px 40px",
                border: "1px solid blue",
                padding: "5px",
              }}
            >
              Div with <b>shorthand margin</b> (10px 20px 30px 40px)
            </div>
            <h1
              style={{
                margin: "20px 40px",
                border: "1px solid green",
                padding: "5px",
                fontSize: "1.2rem",
              }}
            >
              H1 with shorthand (20px 40px)
            </h1>
            <div
              style={{
                width: "200px",
                border: "1px solid red",
                margin: "0 auto",
                padding: "10px",
              }}
            >
              Centered box with <b>margin: auto</b>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Margin Property Comparison</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Property</th>
              <th>Example</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>margin-top</td>
              <td>margin-top: 20px;</td>
              <td>Sets space above the element</td>
            </tr>
            <tr>
              <td>margin-right</td>
              <td>margin-right: 15px;</td>
              <td>Sets space on the right side</td>
            </tr>
            <tr>
              <td>margin-bottom</td>
              <td>margin-bottom: 30px;</td>
              <td>Sets space below the element</td>
            </tr>
            <tr>
              <td>margin-left</td>
              <td>margin-left: 25px;</td>
              <td>Sets space on the left side</td>
            </tr>
            <tr>
              <td>margin (shorthand)</td>
              <td>margin: 10px 20px 30px 40px;</td>
              <td>Sets margins for all sides in one line</td>
            </tr>
            <tr>
              <td>margin: auto</td>
              <td>margin: 0 auto;</td>
              <td>Centers block elements horizontally</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssMargins;
