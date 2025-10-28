import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssBorders = () => {
  return (
    <>
      <div className={styles.introMain}>
        {/* Header */}
        <CssHeader />

        {/* Page Title */}
        <h1 className={styles.title}>CSS Borders</h1>
        <p className={styles.description}>
          CSS borders are used to define the boundary of an element. You can
          control the style, width, color, and radius of borders. Borders make
          elements visually distinct on the page.
        </p>

        {/* Types of Border Properties */}
        <h2 className={styles.subtitle}>Border Properties</h2>
        <ul className={styles.list}>
          <li><b>border-style</b> – Defines the type of border (solid, dotted, dashed, etc.).</li>
          <li><b>border-width</b> – Sets the thickness of the border.</li>
          <li><b>border-color</b> – Defines the border color.</li>
          <li><b>border-radius</b> – Rounds the corners of an element.</li>
          <li><b>border (shorthand)</b> – Sets width, style, and color in one property.</li>
        </ul>

        {/* Example Block */}
        <div className={styles.exampleBlock}>
          <h3>Example: Different Borders</h3>
          <pre>{`/* Border style */
p {
  border-style: dotted;
}

/* Border width */
div {
  border-width: 5px;
  border-style: solid;
}

/* Border color */
h1 {
  border: 2px solid red;
}

/* Border radius */
button {
  border: 2px solid green;
  border-radius: 10px;
}

/* Shorthand */
span {
  border: 3px dashed blue;
}`}</pre>

          <div className={styles.resultBox}>
            <p style={{ borderStyle: "dotted", padding: "5px" }}>
              Dotted Border
            </p>
            <div
              style={{
                borderWidth: "5px",
                borderStyle: "solid",
                borderColor: "black",
                padding: "5px",
                marginTop: "8px",
              }}
            >
              Thick Solid Border
            </div>
            <h1 style={{ border: "2px solid red", padding: "5px", marginTop: "8px" }}>
              Red Border
            </h1>
            <button
              style={{
                border: "2px solid green",
                borderRadius: "10px",
                padding: "6px 12px",
                marginTop: "8px",
              }}
            >
              Rounded Border
            </button>
            <span
              style={{
                border: "3px dashed blue",
                padding: "5px",
                marginLeft: "10px",
              }}
            >
              Dashed Border
            </span>
          </div>
        </div>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Border Property Comparison</h2>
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
              <td>border-style</td>
              <td>border-style: dashed;</td>
              <td>Sets the type of border (solid, dotted, dashed, double, groove, ridge, inset, outset).</td>
            </tr>
            <tr>
              <td>border-width</td>
              <td>border-width: 4px;</td>
              <td>Sets the thickness of the border.</td>
            </tr>
            <tr>
              <td>border-color</td>
              <td>border-color: green;</td>
              <td>Defines the color of the border.</td>
            </tr>
            <tr>
              <td>border-radius</td>
              <td>border-radius: 10px;</td>
              <td>Rounds the corners of the element.</td>
            </tr>
            <tr>
              <td>border (shorthand)</td>
              <td>border: 2px solid blue;</td>
              <td>Sets width, style, and color in one property.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssBorders;
