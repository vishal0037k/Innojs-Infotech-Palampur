import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssOpacity = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Opacity</h1>
        <p className={styles.description}>
          The <code>opacity</code> property in CSS specifies the transparency of an element. 
          It takes a value between <code>0.0</code> (fully transparent) and <code>1.0</code> (fully opaque).
        </p>

        {/* Example 1 */}
        <h2 className={styles.subtitle}>1. Basic Opacity</h2>
        <p className={styles.text}>
          In this example, the opacity is set to <code>0.5</code> (50% transparent).
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  opacity: 0.5;
}`}</pre>
          <img
            src="https://via.placeholder.com/150"
            alt="Example"
            style={{ opacity: 0.5 }}
          />
        </div>

        {/* Example 2 */}
        <h2 className={styles.subtitle}>2. Hover with Opacity</h2>
        <p className={styles.text}>
          You can change opacity on hover for interactive effects.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  opacity: 0.3;
}

img:hover {
  opacity: 1.0;
}`}</pre>
          <img
            src="https://via.placeholder.com/150"
            alt="Hover Example"
            style={{ opacity: 0.3, transition: "opacity 0.3s" }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseOut={(e) => (e.currentTarget.style.opacity = "0.3")}
          />
        </div>

        {/* Example 3 */}
        <h2 className={styles.subtitle}>3. Opacity on Container</h2>
        <p className={styles.text}>
          When you apply <code>opacity</code> to a container, all child elements inherit 
          the transparency.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  opacity: 0.5;
}`}</pre>
          <div
            style={{
              backgroundColor: "lightblue",
              padding: "20px",
              opacity: 0.5,
              width: "200px",
            }}
          >
            <h4>Container</h4>
            <p>Both text and background become semi-transparent.</p>
          </div>
        </div>

        {/* Summary Table */}
        <h2 className={styles.subtitle}>CSS Opacity Values</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Opacity Value</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Default value (fully visible)</td>
            </tr>
            <tr>
              <td>0.5</td>
              <td>50% transparent</td>
            </tr>
            <tr>
              <td>0</td>
              <td>Fully transparent</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssOpacity;
