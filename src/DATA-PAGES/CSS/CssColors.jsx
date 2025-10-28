import React from "react";
import styles from "./CssIntroduction.module.css"; 
import CssHeader from "./CssHeader";

const CssColors = () => {
  return (
    <>
      <div className={styles.introMain}>
        {/* Header */}
        <CssHeader />

        {/* Page Title */}
        <h1 className={styles.title}>CSS Colors</h1>
        <p className={styles.description}>
          In CSS, colors are used to style text, backgrounds, borders, and other elements. 
          Colors can be defined in different formats such as names, HEX codes, RGB, RGBA, HSL, and HSLA.
        </p>

        {/* Types of Colors */}
        <h2 className={styles.subtitle}>Ways to Define Colors</h2>
        <ul className={styles.list}>
          <li><b>Color Names</b> – e.g., <code>red</code>, <code>blue</code>, <code>green</code>.</li>
          <li><b>HEX Codes</b> – e.g., <code>#ff0000</code> (red), <code>#00ff00</code> (green).</li>
          <li><b>RGB</b> – e.g., <code>rgb(255, 0, 0)</code> (red).</li>
          <li><b>RGBA</b> – RGB with transparency, e.g., <code>rgba(0, 128, 0, 0.5)</code>.</li>
          <li><b>HSL</b> – e.g., <code>hsl(120, 100%, 50%)</code> (green).</li>
          <li><b>HSLA</b> – HSL with transparency, e.g., <code>hsla(240, 100%, 50%, 0.5)</code>.</li>
        </ul>

        {/* Example Block */}
        <div className={styles.exampleBlock}>
          <h3>Example: Using Different Color Formats</h3>
          <pre>{`/* Color name */
h1 {
  color: red;
}

/* HEX */
p {
  color: #00ff00;
}

/* RGB */
div {
  background-color: rgb(0, 0, 255);
}

/* RGBA */
span {
  background-color: rgba(255, 165, 0, 0.6);
}

/* HSL */
h2 {
  color: hsl(120, 100%, 30%);
}

/* HSLA */
button {
  background-color: hsla(300, 100%, 40%, 0.7);
}`}</pre>

          <div className={styles.resultBox}>
            <h1 style={{ color: "red" }}>This is Red (Name)</h1>
            <p style={{ color: "#00ff00" }}>This is Green (HEX)</p>
            <div style={{ backgroundColor: "rgb(0,0,255)", color: "white", padding: "5px" }}>
              This is Blue (RGB)
            </div>
            <span style={{ backgroundColor: "rgba(255,165,0,0.6)", padding: "5px" }}>
              This is Orange (RGBA)
            </span>
            <h2 style={{ color: "hsl(120,100%,30%)" }}>This is Dark Green (HSL)</h2>
            <button style={{ backgroundColor: "hsla(300,100%,40%,0.7)", color: "white", padding: "6px 12px", border: "none", borderRadius: "5px" }}>
              Purple Button (HSLA)
            </button>
          </div>
        </div>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Comparison of Color Formats</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Format</th>
              <th>Example</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Color Name</td>
              <td>red</td>
              <td>Predefined color keyword</td>
            </tr>
            <tr>
              <td>HEX</td>
              <td>#ff0000</td>
              <td>Hexadecimal color value</td>
            </tr>
            <tr>
              <td>RGB</td>
              <td>rgb(255, 0, 0)</td>
              <td>Red, Green, Blue values (0–255)</td>
            </tr>
            <tr>
              <td>RGBA</td>
              <td>rgba(255, 0, 0, 0.5)</td>
              <td>RGB with alpha transparency (0–1)</td>
            </tr>
            <tr>
              <td>HSL</td>
              <td>hsl(0, 100%, 50%)</td>
              <td>Hue, Saturation, Lightness</td>
            </tr>
            <tr>
              <td>HSLA</td>
              <td>hsla(0, 100%, 50%, 0.5)</td>
              <td>HSL with alpha transparency</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssColors;
