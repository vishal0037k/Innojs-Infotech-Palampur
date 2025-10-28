import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssAttributeSelector = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Attribute Selectors</h1>
        <p className={styles.description}>
          CSS Attribute selectors are used to style elements based on their
          attributes or attribute values. They are useful for targeting links,
          inputs, or custom data attributes without using extra classes or IDs.
        </p>

        {/* Example 1 */}
        <h2 className={styles.subtitle}>1. Basic Attribute Selector</h2>
        <p className={styles.text}>
          The <code>[attribute]</code> selector targets elements with a specific
          attribute.
        </p>

        <div className={styles.exampleBlock}>
          <pre>{`a[target] {
  color: green;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <p>
              <a href="https://example.com" target="_blank">
                Open in New Tab (styled)
              </a>
              <br />
              <a href="https://example.com">Normal Link</a>
            </p>
          </div>
        </div>

        {/* Example 2 */}
        <h2 className={styles.subtitle}>2. Attribute Equals Selector</h2>
        <p className={styles.text}>
          The <code>[attribute="value"]</code> selector matches elements with an
          exact attribute value.
        </p>

        <div className={styles.exampleBlock}>
          <pre>{`input[type="text"] {
  border: 2px solid blue;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <input type="text" placeholder="Text input (styled)" />
            <br />
            <input type="password" placeholder="Password input (not styled)" />
          </div>
        </div>

        {/* Example 3 */}
        <h2 className={styles.subtitle}>3. Attribute Starts With</h2>
        <p className={styles.text}>
          The <code>[attribute^="value"]</code> selector targets attributes that
          start with a certain value.
        </p>

        <div className={styles.exampleBlock}>
          <pre>{`a[href^="https"] {
  color: orange;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <a href="https://secure.com">Secure Link (https)</a>
            <br />
            <a href="http://insecure.com">Insecure Link (http)</a>
          </div>
        </div>

        {/* Example 4 */}
        <h2 className={styles.subtitle}>4. Attribute Contains</h2>
        <p className={styles.text}>
          The <code>[attribute*="value"]</code> selector matches if the
          attribute contains a specific substring.
        </p>

        <div className={styles.exampleBlock}>
          <pre>{`a[href*="google"] {
  color: red;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <a href="https://www.google.com">Google Link (styled)</a>
            <br />
            <a href="https://www.bing.com">Bing Link</a>
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <ul className={styles.list}>
          <li>
            <code>[attr]</code> → Elements with the attribute.
          </li>
          <li>
            <code>[attr="value"]</code> → Elements with exact value.
          </li>
          <li>
            <code>[attr^="value"]</code> → Attribute starts with value.
          </li>
          <li>
            <code>[attr*="value"]</code> → Attribute contains value.
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssAttributeSelector;
