import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssLinks = () => {
  return (
    <>
      <div className={styles.introMain}>
        {/* Header */}
        <CssHeader />

        {/* Title */}
        <h1 className={styles.title}>CSS Links</h1>
        <p className={styles.description}>
          CSS allows you to style links in different states using pseudo-classes like 
          <code>:link</code>, <code>:visited</code>, <code>:hover</code>, <code>:active</code>, 
          and pseudo-elements like <code>::before</code> and <code>::after</code>. 
          You can also control the mouse cursor with <code>cursor</code> property.
        </p>

        {/* Basic States */}
        <h2 className={styles.subtitle}>Link States</h2>
        <pre>{`a:link { color: blue; }
a:visited { color: purple; }
a:hover { color: red; }
a:active { color: green; }`}</pre>

        <div className={styles.resultBox}>
          <a href="https://google.com" target="_blank" rel="noreferrer" className={styles.linkDemo}>Google</a> <br />
          <a href="https://wikipedia.org" target="_blank" rel="noreferrer" className={styles.linkDemo}>Wikipedia</a>
        </div>

        {/* LVHA order */}
        <h2 className={styles.subtitle}>Correct Order (LVHA)</h2>
        <p className={styles.text}>Always write pseudo-classes in this order:</p>
        <ul>
          <li><b>:link</b> → Normal (unvisited)</li>
          <li><b>:visited</b> → After visiting</li>
          <li><b>:hover</b> → On mouse over</li>
          <li><b>:active</b> → On click</li>
        </ul>

        {/* Before / After */}
        <h2 className={styles.subtitle}>Using ::before and ::after</h2>
        <p className={styles.text}>
          Pseudo-elements can add extra content before or after a link, without changing HTML.
        </p>
        <pre>{`a.beforeAfter::before { content: "👉 "; }
a.beforeAfter::after { content: " 🔗"; }`}</pre>

        <div className={styles.resultBox}>
          <a href="https://example.com" target="_blank" rel="noreferrer" className={`${styles.linkDemo} ${styles.beforeAfter}`}>
            Example Link
          </a>
        </div>

        {/* Cursor */}
        <h2 className={styles.subtitle}>Cursor Property</h2>
        <p className={styles.text}>
          The <code>cursor</code> property defines the mouse pointer style when hovering over a link.
        </p>
        <pre>{`a.pointer { cursor: pointer; }
a.crosshair { cursor: crosshair; }
a.wait { cursor: wait; }
a.help { cursor: help; }`}</pre>

        <div className={styles.resultBox}>
          <a href="#" className={`${styles.linkDemo} ${styles.pointer}`}>Pointer Cursor</a> <br />
          <a href="#" className={`${styles.linkDemo} ${styles.crosshair}`}>Crosshair Cursor</a> <br />
          <a href="#" className={`${styles.linkDemo} ${styles.wait}`}>Wait Cursor</a> <br />
          <a href="#" className={`${styles.linkDemo} ${styles.help}`}>Help Cursor</a>
        </div>

        {/* Button Example */}
        <h2 className={styles.subtitle}>Links as Buttons</h2>
        <pre>{`a.button {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  text-decoration: none;
  border-radius: 5px;
}
a.button:hover {
  background-color: #45a049;
}`}</pre>
        <div className={styles.resultBox}>
          <a href="https://www.example.com" target="_blank" rel="noreferrer" className={styles.buttonDemo}>
            Visit Example
          </a>
        </div>
      </div>
    </>
  );
};

export default CssLinks;
