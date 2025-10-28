import React from "react";
import styles from "./CssIntroduction.module.css"; // reuse same css for consistency
import CssHeader from "./CssHeader";

const CssSyntax = () => {
  return (
    <div className={styles.introMain}>
      <div className="header">
          <CssHeader />
      </div>
      <h1 className={styles.title}>CSS Syntax</h1>

      {/* Intro */}
      <p className={styles.description}>
        CSS syntax defines how styles are written and applied to HTML elements.
        A CSS rule consists of a <strong>selector</strong>, a set of{" "}
        <strong>properties</strong>, and their corresponding{" "}
        <strong>values</strong>. Together, they control the look and feel of
        your web page.
      </p>

      {/* General Syntax */}
      <div className={styles.exampleBlock}>
        <h3>General Syntax of CSS</h3>
        <pre>{`selector {
  property: value;
}`}</pre>
        <div className={styles.resultBox}>
          <p>
            - <strong>Selector:</strong> Targets the HTML element you want to
            style.  
            - <strong>Property:</strong> Defines the style attribute (e.g.,
            color, font-size).  
            - <strong>Value:</strong> Assigns the value to the property.
          </p>
        </div>
      </div>

      {/* Example 1 */}
      <div className={styles.exampleBlock}>
        <h3>Example 1: Changing Text Color</h3>
        <pre>{`p {
  color: blue;
}`}</pre>
        <div className={styles.resultBox}>
          <p style={{ color: "blue" }}>This paragraph text is blue.</p>
        </div>
      </div>

      {/* Example 2 */}
      <div className={styles.exampleBlock}>
        <h3>Example 2: Styling a Heading</h3>
        <pre>{`h1 {
  font-size: 2.5rem;
  color: green;
  text-align: center;
}`}</pre>
        <div className={styles.resultBox}>
          <h1 style={{ fontSize: "2.5rem", color: "green", textAlign: "center" }}>
            This is a styled heading
          </h1>
        </div>
      </div>

      {/* Example 3 */}
      <div className={styles.exampleBlock}>
        <h3>Example 3: Adding Background and Padding</h3>
        <pre>{`div {
  background-color: lightyellow;
  border: 1px solid orange;
  padding: 10px;
}`}</pre>
        <div
          className={styles.resultBox}
          style={{
            backgroundColor: "lightyellow",
            border: "1px solid orange",
            padding: "10px",
          }}
        >
          This is a div with a yellow background, orange border, and padding.
        </div>
      </div>

      {/* Table Summary */}
      <h2 className={styles.subtitle}>Summary of CSS Syntax</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Part</th>
            <th>Description</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Selector</td>
            <td>Chooses the element to apply styles</td>
            <td><code>p</code>, <code>h1</code>, <code>.class</code></td>
          </tr>
          <tr>
            <td>Property</td>
            <td>The styling attribute</td>
            <td><code>color</code>, <code>font-size</code></td>
          </tr>
          <tr>
            <td>Value</td>
            <td>Defines how the property is applied</td>
            <td><code>blue</code>, <code>2rem</code></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default CssSyntax;
