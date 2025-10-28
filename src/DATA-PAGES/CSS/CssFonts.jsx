import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssFonts = () => {
  return (
    <>
      <div className={styles.introMain}>
        {/* Header */}
        <CssHeader />

        {/* Page Title */}
        <h1 className={styles.title}>CSS Fonts</h1>
        <p className={styles.description}>
          The CSS <code>font</code> properties define the style, size, weight, and family
          of text. Fonts make web pages more attractive and easier to read.
        </p>

        {/* Font Family */}
        <h2 className={styles.subtitle}>Font Family</h2>
        <p className={styles.text}>
          The <code>font-family</code> property specifies the typeface. You can list
          multiple fonts as a fallback:
        </p>
        <pre>{`p {
  font-family: "Arial", "Helvetica", sans-serif;
}`}</pre>

        <div className={styles.resultBox}>
          <p style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
            This paragraph uses <b>Arial</b> with fallbacks.
          </p>
        </div>

        {/* Font Size */}
        <h2 className={styles.subtitle}>Font Size</h2>
        <p className={styles.text}>
          The <code>font-size</code> property sets the size of the text. It can be defined in
          pixels (<code>px</code>), em/rem (relative units), or percentages.
        </p>
        <pre>{`h1 { font-size: 32px; }
h2 { font-size: 2em; }
p  { font-size: 120%; }`}</pre>

        <div className={styles.resultBox}>
          <h1 style={{ fontSize: "32px" }}>Heading with 32px</h1>
          <h2 style={{ fontSize: "2em" }}>Heading with 2em</h2>
          <p style={{ fontSize: "120%" }}>Paragraph with 120%</p>
        </div>

        {/* Font Style */}
        <h2 className={styles.subtitle}>Font Style</h2>
        <p className={styles.text}>
          The <code>font-style</code> property is mostly used to make text italic.
        </p>
        <pre>{`p { font-style: italic; }`}</pre>
        <div className={styles.resultBox}>
          <p style={{ fontStyle: "italic" }}>This text is italic.</p>
        </div>

        {/* Font Weight */}
        <h2 className={styles.subtitle}>Font Weight</h2>
        <p className={styles.text}>
          The <code>font-weight</code> property controls the thickness of text.
        </p>
        <pre>{`h1 { font-weight: bold; }
p  { font-weight: 300; }`}</pre>
        <div className={styles.resultBox}>
          <p style={{ fontWeight: "normal" }}>Normal weight</p>
          <p style={{ fontWeight: "bold" }}>Bold weight</p>
          <p style={{ fontWeight: "300" }}>Light (300)</p>
        </div>

        {/* Google Fonts */}
        <h2 className={styles.subtitle}>Using Google Fonts</h2>
        <p className={styles.text}>
          You can import custom fonts from Google Fonts. Example with{" "}
          <b>Roboto</b>:
        </p>
        <pre>{`/* In CSS file */
@import url('https://fonts.googleapis.com/css2?family=Roboto&display=swap');

p {
  font-family: 'Roboto', sans-serif;
}`}</pre>
        <div className={styles.resultBox}>
          <p style={{ fontFamily: "'Roboto', sans-serif" }}>
            This paragraph uses <b>Roboto</b> from Google Fonts.
          </p>
        </div>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Font Properties Comparison</h2>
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
              <td>font-family</td>
              <td>font-family: Arial, sans-serif;</td>
              <td>Defines the typeface</td>
            </tr>
            <tr>
              <td>font-size</td>
              <td>font-size: 16px;</td>
              <td>Sets the size of the text</td>
            </tr>
            <tr>
              <td>font-style</td>
              <td>font-style: italic;</td>
              <td>Makes text italic</td>
            </tr>
            <tr>
              <td>font-weight</td>
              <td>font-weight: bold;</td>
              <td>Defines thickness of text</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssFonts;
