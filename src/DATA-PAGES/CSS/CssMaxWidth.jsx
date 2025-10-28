import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssMaxWidth = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS max-width</h1>
        <p className={styles.description}>
          The <code>max-width</code> property in CSS defines the maximum width
          of an element. It prevents an element from growing wider than the
          specified value.
        </p>

        {/* Basic Example */}
        <h2 className={styles.subtitle}>Basic Example</h2>
        <p className={styles.text}>
          If the content is smaller, the element shrinks. If the content is
          larger, it will wrap or overflow depending on other CSS rules.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  max-width: 400px;
  background: lightblue;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              maxWidth: "400px",
              background: "lightblue",
              padding: "10px",
            }}
          >
            This div has <code>max-width: 400px</code>. Resize the browser
            window to see how it behaves!
          </div>
        </div>

        {/* max-width vs width */}
        <h2 className={styles.subtitle}>max-width vs width</h2>
        <p className={styles.text}>
          Unlike <code>width</code>, the <code>max-width</code> property allows
          flexibility. The element can shrink below the set value but will never
          grow beyond it.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.fixed {
  width: 400px;
}

div.responsive {
  max-width: 400px;
}`}</pre>
          <div className={styles.resultBox}>
            <div
              style={{
                width: "400px",
                background: "#f2f2f2",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              Fixed width (400px)
            </div>
            <div
              style={{
                maxWidth: "400px",
                background: "#ddd",
                padding: "10px",
              }}
            >
              Responsive with max-width (400px)
            </div>
          </div>
        </div>

        {/* Using max-width for images */}
        <h2 className={styles.subtitle}>max-width with Images</h2>
        <p className={styles.text}>
          A common use of <code>max-width</code> is to make images responsive.
          This ensures images don’t overflow their container.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  max-width: 100%;
  height: auto;
}`}</pre>
          <div className={styles.resultBox} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <img
              src="https://via.placeholder.com/800x300"
              alt="Example"
              style={{ maxWidth: "100%", height: "auto" }}
            />
          </div>
        </div>

        {/* None vs Specific Values */}
        <h2 className={styles.subtitle}>Values of max-width</h2>
        <ul className={styles.list}>
          <li>
            <code>none</code> – Default value (no maximum width applied)
          </li>
          <li>
            <code>length</code> – A fixed max width (e.g., <code>600px</code>)
          </li>
          <li>
            <code>percentage</code> – Relative to parent width (e.g.,
            <code>80%</code>)
          </li>
          <li>
            <code>inherit</code> – Inherits max-width from parent
          </li>
        </ul>

        {/* Responsive Layout */}
        <h2 className={styles.subtitle}>Responsive Layout Example</h2>
        <p className={styles.text}>
          Using <code>max-width</code> with percentages makes elements adapt to
          different screen sizes.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  max-width: 80%;
  margin: auto;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              maxWidth: "80%",
              margin: "auto",
              background: "#f9f9f9",
              padding: "10px",
            }}
          >
            This container has <code>max-width: 80%</code>. Try resizing the
            window!
          </div>
        </div>
      </div>
    </>
  );
};

export default CssMaxWidth;
