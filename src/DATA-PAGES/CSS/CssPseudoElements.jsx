import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssPseudoElements = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Pseudo-elements</h1>
        <p className={styles.description}>
          CSS pseudo-elements are used to style specific parts of an element. 
          They are written with two colons (<code>::</code>) before the keyword.
        </p>

        {/* First-line */}
        <h2 className={styles.subtitle}>1. ::first-line</h2>
        <p className={styles.text}>Applies styles to the first line of a block of text.</p>
        <div className={styles.exampleBlock}>
          <pre>{`p::first-line {
  color: red;
  font-weight: bold;
}`}</pre>
          <p style={{ maxWidth: "350px" }}>
            This is an example paragraph. The first line of this text will be 
            styled differently using <code>::first-line</code>.
          </p>
        </div>

        {/* First-letter */}
        <h2 className={styles.subtitle}>2. ::first-letter</h2>
        <p className={styles.text}>Styles the first letter of a block element.</p>
        <div className={styles.exampleBlock}>
          <pre>{`p::first-letter {
  font-size: 200%;
  color: green;
}`}</pre>
          <p>
            This paragraph starts with a big green letter using{" "}
            <code>::first-letter</code>.
          </p>
        </div>

        {/* Before */}
        <h2 className={styles.subtitle}>3. ::before</h2>
        <p className={styles.text}>
          Inserts content before the content of an element.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`p::before {
  content: "👉 ";
  color: blue;
}`}</pre>
          <p>
            This paragraph has an icon inserted before it using{" "}
            <code>::before</code>.
          </p>
        </div>

        {/* After */}
        <h2 className={styles.subtitle}>4. ::after</h2>
        <p className={styles.text}>
          Inserts content after the content of an element.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`p::after {
  content: " ✅";
  color: orange;
}`}</pre>
          <p>
            This paragraph has a checkmark after it using <code>::after</code>.
          </p>
        </div>

        {/* Marker */}
        <h2 className={styles.subtitle}>5. ::marker</h2>
        <p className={styles.text}>Used to style list item markers (bullets/numbers).</p>
        <div className={styles.exampleBlock}>
          <pre>{`li::marker {
  color: red;
  font-size: 20px;
}`}</pre>
          <ul>
            <li>First item</li>
            <li>Second item</li>
          </ul>
        </div>

        {/* Selection */}
        <h2 className={styles.subtitle}>6. ::selection</h2>
        <p className={styles.text}>Applies style to the part of text selected by user.</p>
        <div className={styles.exampleBlock}>
          <pre>{`p::selection {
  background-color: yellow;
  color: black;
}`}</pre>
          <p>
            Try selecting this text. The background color changes using{" "}
            <code>::selection</code>.
          </p>
        </div>

        {/* Summary Table */}
        <h2 className={styles.subtitle}>CSS Pseudo-elements Summary</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Pseudo-element</th>
              <th>Description</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>::first-line</td>
              <td>Styles the first line of text</td>
              <td>p::first-line</td>
            </tr>
            <tr>
              <td>::first-letter</td>
              <td>Styles the first letter</td>
              <td>p::first-letter</td>
            </tr>
            <tr>
              <td>::before</td>
              <td>Inserts content before an element</td>
              <td>p::before</td>
            </tr>
            <tr>
              <td>::after</td>
              <td>Inserts content after an element</td>
              <td>p::after</td>
            </tr>
            <tr>
              <td>::marker</td>
              <td>Styles list bullets or numbers</td>
              <td>li::marker</td>
            </tr>
            <tr>
              <td>::selection</td>
              <td>Styles user-selected text</td>
              <td>p::selection</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssPseudoElements;
