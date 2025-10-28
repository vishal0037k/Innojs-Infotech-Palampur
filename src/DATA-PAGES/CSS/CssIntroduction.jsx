import React from "react";
import styles from "./CssIntroduction.module.css";
import CssHeader from "./CssHeader";

const CssIntroduction = () => {
  return (
    <div className={styles.introMain}>
        <CssHeader />
      {/* Title */}
      <h1 className={styles.title}>Introduction to CSS</h1>

      {/* Description */}
      <p className={styles.description}>
        <strong>CSS (Cascading Style Sheets)</strong> is a stylesheet language
        used to describe the presentation of a document written in HTML. It
        controls the layout, colors, fonts, spacing, and responsiveness of web
        pages. Without CSS, web pages would look plain and unstructured.
      </p>

      {/* Why Learn CSS */}
      <div className={styles.section}>
        <h2 className={styles.subtitle}>Why Learn CSS?</h2>
        <p className={styles.text}>
          CSS allows developers to separate content (HTML) from design. It makes
          websites visually attractive, responsive, and user-friendly. With CSS,
          you can maintain consistent styling across multiple pages, saving time
          and effort in web development.
        </p>
      </div>

      {/* Ways to Add CSS */}
      <div className={styles.section}>
        <h2 className={styles.subtitle}>Ways to Add CSS</h2>
        <p className={styles.text}>
          There are <strong>three main ways</strong> to add CSS into HTML:
        </p>
        <ol className={styles.list}>
          <li>Inline CSS</li>
          <li>Internal CSS</li>
          <li>External CSS</li>
        </ol>
      </div>

      {/* Inline CSS */}
      <div className={styles.exampleBlock}>
        <h3>1. Inline CSS</h3>
        <p>
          Inline CSS is written inside the <code>style</code> attribute of an
          HTML element. It is useful for applying unique styles to a single
          element.
        </p>

        <pre>
{`<h1 style="color: red; text-align: center;">Hello, World!</h1>`}
        </pre>

        <div className={styles.resultBox}>
          <h1 style={{ color: "red", textAlign: "center" }}>Hello, World!</h1>
        </div>
      </div>

      {/* Internal CSS */}
      <div className={styles.exampleBlock}>
        <h3>2. Internal CSS</h3>
        <p>
          Internal CSS is defined inside a <code>&lt;style&gt;</code> tag in the{" "}
          <code>&lt;head&gt;</code> section of the HTML document. It is useful
          when styling a single HTML page.
        </p>

        <pre>
{`<html>
<head>
  <style>
    h1 {
      color: blue;
      text-align: center;
    }
    p {
      color: green;
      font-size: 18px;
    }
  </style>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>This is styled with internal CSS.</p>
</body>
</html>`}
        </pre>

        <div className={styles.resultBox}>
          <h1 style={{ color: "blue", textAlign: "center" }}>Hello, World!</h1>
          <p style={{ color: "green", fontSize: "18px" }}>
            This is styled with internal CSS.
          </p>
        </div>
      </div>

      {/* External CSS */}
      <div className={styles.exampleBlock}>
        <h3>3. External CSS</h3>
        <p>
          External CSS is written in a separate <code>.css</code> file and
          linked to the HTML document using the <code>&lt;link&gt;</code> tag.
          This is the most efficient way to style multiple pages consistently.
        </p>

        <pre>
{`/* style.css */
h1 {
  color: purple;
  text-align: center;
}
p {
  color: orange;
  font-size: 18px;
}

/* index.html */
<html>
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello, World!</h1>
  <p>This is styled with external CSS.</p>
</body>
</html>`}
        </pre>

        <div className={styles.resultBox}>
          <h1 style={{ color: "purple", textAlign: "center" }}>Hello, World!</h1>
          <p style={{ color: "orange", fontSize: "18px" }}>
            This is styled with external CSS.
          </p>
        </div>
      </div>

      {/* Comparison Table */}
      <div className={styles.section}>
        <h2 className={styles.subtitle}>Difference Between Inline, Internal & External CSS</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Type</th>
              <th>Where It Is Written</th>
              <th>Advantages</th>
              <th>Disadvantages</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Inline CSS</td>
              <td>Inside the style attribute of an element</td>
              <td>Quick & easy for single elements</td>
              <td>Hard to maintain; not reusable</td>
            </tr>
            <tr>
              <td>Internal CSS</td>
              <td>Inside &lt;style&gt; tag within &lt;head&gt;</td>
              <td>Good for single-page styling</td>
              <td>Not reusable across multiple pages</td>
            </tr>
            <tr>
              <td>External CSS</td>
              <td>In a separate .css file linked via &lt;link&gt;</td>
              <td>Reusable, maintainable, best for large sites</td>
              <td>Extra HTTP request (can be cached though)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CssIntroduction;
