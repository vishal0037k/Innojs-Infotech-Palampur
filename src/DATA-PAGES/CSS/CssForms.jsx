import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssForms = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Forms</h1>
        <p className={styles.description}>
          Forms allow users to enter data into a website. With CSS, you can
          style input fields, textareas, buttons, and more to make forms more
          attractive and user-friendly.
        </p>

        {/* Example 1 */}
        <h2 className={styles.subtitle}>1. Styling Text Inputs</h2>
        <p className={styles.text}>
          You can style <code>&lt;input&gt;</code> fields to improve the user
          experience.
        </p>

        <div className={styles.exampleBlock}>
          <pre>{`input[type="text"], input[type="email"] {
  padding: 10px;
  border: 2px solid #4CAF50;
  border-radius: 6px;
  width: 250px;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <input type="text" placeholder="Enter your name" /> <br />
            <br />
            <input type="email" placeholder="Enter your email" />
          </div>
        </div>

        {/* Example 2 */}
        <h2 className={styles.subtitle}>2. Styling Textarea</h2>
        <p className={styles.text}>
          The <code>&lt;textarea&gt;</code> can be styled with padding, border,
          and width.
        </p>

        <div className={styles.exampleBlock}>
          <pre>{`textarea {
  padding: 10px;
  border: 2px solid #2196F3;
  border-radius: 6px;
  width: 300px;
  height: 100px;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <textarea placeholder="Write your message here"></textarea>
          </div>
        </div>

        {/* Example 3 */}
        <h2 className={styles.subtitle}>3. Styling Submit Buttons</h2>
        <p className={styles.text}>
          Buttons can be styled with colors, padding, hover effects, and
          rounded corners.
        </p>

        <div className={styles.exampleBlock}>
          <pre>{`input[type="submit"] {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

input[type="submit"]:hover {
  background-color: #45a049;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <form>
              <input type="text" placeholder="Name" /> <br /> <br />
              <input type="email" placeholder="Email" /> <br /> <br />
              <input type="submit" value="Submit" />
            </form>
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <ul className={styles.list}>
          <li>Use <code>input[type]</code> to style different input types.</li>
          <li>
            Apply padding, borders, and width for better input field designs.
          </li>
          <li>Style <code>&lt;textarea&gt;</code> for multi-line text.</li>
          <li>
            Use hover effects on <code>&lt;button&gt;</code> or submit inputs
            for interactivity.
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssForms;
