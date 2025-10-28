import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssTwodTransform = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS 2D Transforms</h1>
        <p className={styles.description}>
          CSS 2D transforms allow you to move, rotate, scale, and skew elements
          in a two-dimensional space. These transformations give designers the
          ability to manipulate elements without disturbing the document flow.
        </p>

        {/* Translate */}
        <h2 className={styles.subtitle}>1. translate()</h2>
        <p className={styles.text}>
          The <code>translate()</code> function moves an element from its
          current position. It takes values in <code>x</code> and{" "}
          <code>y</code> directions.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: translate(50px, 20px);
}`}</pre>
          <div
            style={{
              width: "100px",
              height: "100px",
              background: "lightblue",
              transform: "translate(50px, 20px)",
              margin: "20px",
            }}
          >
            Moved Box
          </div>
        </div>

        {/* Rotate */}
        <h2 className={styles.subtitle}>2. rotate()</h2>
        <p className={styles.text}>
          The <code>rotate()</code> function rotates an element clockwise or
          counter-clockwise by the given angle.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: rotate(30deg);
}`}</pre>
          <div
            style={{
              width: "100px",
              height: "100px",
              background: "lightgreen",
              transform: "rotate(30deg)",
              margin: "20px",
            }}
          >
            Rotated
          </div>
        </div>

        {/* Scale */}
        <h2 className={styles.subtitle}>3. scale()</h2>
        <p className={styles.text}>
          The <code>scale()</code> function increases or decreases the size of
          an element. <code>scale(2,1.5)</code> doubles width and makes height
          1.5 times bigger.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: scale(1.5, 1.2);
}`}</pre>
          <div
            style={{
              width: "100px",
              height: "100px",
              background: "orange",
              transform: "scale(1.5, 1.2)",
              margin: "20px",
            }}
          >
            Scaled
          </div>
        </div>

        {/* Skew */}
        <h2 className={styles.subtitle}>4. skew()</h2>
        <p className={styles.text}>
          The <code>skew()</code> function skews an element along the X and Y
          axes.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: skew(20deg, 10deg);
}`}</pre>
          <div
            style={{
              width: "100px",
              height: "100px",
              background: "pink",
              transform: "skew(20deg, 10deg)",
              margin: "20px",
            }}
          >
            Skewed
          </div>
        </div>

        {/* Matrix */}
        <h2 className={styles.subtitle}>5. matrix()</h2>
        <p className={styles.text}>
          The <code>matrix()</code> function combines all 2D transform methods
          into one. Its parameters represent scaling, skewing, and translation.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: matrix(1, 0.5, -0.5, 1, 30, 20);
}`}</pre>
          <div
            style={{
              width: "100px",
              height: "100px",
              background: "purple",
              color: "white",
              transform: "matrix(1, 0.5, -0.5, 1, 30, 20)",
              margin: "20px",
            }}
          >
            Matrix
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <ul className={styles.text}>
          <li>
            <code>translate()</code> → moves elements.
          </li>
          <li>
            <code>rotate()</code> → rotates elements by an angle.
          </li>
          <li>
            <code>scale()</code> → resizes elements.
          </li>
          <li>
            <code>skew()</code> → skews elements along axes.
          </li>
          <li>
            <code>matrix()</code> → combines multiple transformations.
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssTwodTransform;
