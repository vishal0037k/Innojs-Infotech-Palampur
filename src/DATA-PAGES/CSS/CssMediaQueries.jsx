import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssMediaQueries = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Media Queries</h1>
        <p className={styles.description}>
          CSS Media Queries allow you to apply styles depending on device
          characteristics such as width, height, orientation, or resolution.
          They are the foundation of responsive web design.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Basic Syntax</h2>
        <div className={styles.exampleBlock}>
          <pre>{`@media (max-width: 768px) {
  body {
    background-color: lightblue;
  }
}`}</pre>
          <div className={styles.resultBox}>
            Resize your browser below <b>768px</b> to see different styles in
            action.
          </div>
        </div>

        {/* Common Breakpoints */}
        <h2 className={styles.subtitle}>Common Device Breakpoints</h2>
        <p className={styles.text}>
          Below is a list of commonly used media query breakpoints, from large
          desktops to small smartwatches. These values may vary depending on the
          project.
        </p>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Device</th>
              <th>Breakpoint</th>
              <th>Example Query</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Large Desktops</td>
              <td>1200px and up</td>
              <td>
                <code>@media (min-width: 1200px)</code>
              </td>
            </tr>
            <tr>
              <td>Desktops / Laptops</td>
              <td>992px – 1199px</td>
              <td>
                <code>@media (max-width: 1199px)</code>
              </td>
            </tr>
            <tr>
              <td>Tablets (Landscape)</td>
              <td>768px – 991px</td>
              <td>
                <code>@media (max-width: 991px)</code>
              </td>
            </tr>
            <tr>
              <td>Tablets (Portrait)</td>
              <td>600px – 767px</td>
              <td>
                <code>@media (max-width: 767px)</code>
              </td>
            </tr>
            <tr>
              <td>Large Phones</td>
              <td>480px – 599px</td>
              <td>
                <code>@media (max-width: 599px)</code>
              </td>
            </tr>
            <tr>
              <td>Medium Phones</td>
              <td>360px – 479px</td>
              <td>
                <code>@media (max-width: 479px)</code>
              </td>
            </tr>
            <tr>
              <td>Small Phones</td>
              <td>320px – 359px</td>
              <td>
                <code>@media (max-width: 359px)</code>
              </td>
            </tr>
            <tr>
              <td>Smartwatches</td>
              <td>below 320px</td>
              <td>
                <code>@media (max-width: 319px)</code>
              </td>
            </tr>
          </tbody>
        </table>

        {/* Example Demo */}
        <h2 className={styles.subtitle}>Responsive Example</h2>
        <div className={styles.exampleBlock}>
          <pre>{`@media (max-width: 600px) {
  .box {
    background: tomato;
  }
}

@media (min-width: 601px) and (max-width: 992px) {
  .box {
    background: orange;
  }
}

@media (min-width: 993px) {
  .box {
    background: seagreen;
  }
}`}</pre>
          <div
            className="box"
            style={{
              padding: "20px",
              color: "#fff",
              textAlign: "center",
              background: "seagreen",
            }}
          >
            Resize this box to see media query effects.
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <ul className={styles.list}>
          <li>
            Use <code>min-width</code> for mobile-first responsive design.
          </li>
          <li>
            Use <code>max-width</code> for desktop-first responsive design.
          </li>
          <li>Test your layout across multiple devices and emulators.</li>
          <li>
            Combine media queries with Flexbox and Grid for powerful layouts.
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssMediaQueries;
