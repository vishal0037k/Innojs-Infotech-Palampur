import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssGradients = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Gradients</h1>
        <p className={styles.description}>
          CSS gradients let you display smooth transitions between two or more
          colors without using any images. Gradients are powerful tools for
          creating beautiful backgrounds, buttons, and visual effects. CSS
          supports <b>linear gradients</b>, <b>radial gradients</b>, and{" "}
          <b>conic gradients</b>.
        </p>

        {/* Linear Gradient */}
        <h2 className={styles.subtitle}>1. Linear Gradient</h2>
        <p className={styles.text}>
          A <b>linear gradient</b> creates a transition of colors along a
          straight line. You can set the direction (top, bottom, left, right,
          diagonal) and define multiple color stops.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  background: linear-gradient(to right, red, yellow, green);
  height: 100px;
  width: 300px;
}`}</pre>
          <div
            style={{
              background: "linear-gradient(to right, red, yellow, green)",
              height: "100px",
              width: "300px",
              marginTop: "10px",
              borderRadius: "8px",
            }}
          ></div>
        </div>

        {/* Radial Gradient */}
        <h2 className={styles.subtitle}>2. Radial Gradient</h2>
        <p className={styles.text}>
          A <b>radial gradient</b> creates a gradient that starts from the
          center and radiates outwards in a circular or elliptical shape. You
          can control the shape and size.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  background: radial-gradient(circle, blue, lightblue, white);
  height: 100px;
  width: 300px;
}`}</pre>
          <div
            style={{
              background: "radial-gradient(circle, blue, lightblue, white)",
              height: "100px",
              width: "300px",
              marginTop: "10px",
              borderRadius: "8px",
            }}
          ></div>
        </div>

        {/* Conic Gradient */}
        <h2 className={styles.subtitle}>3. Conic Gradient</h2>
        <p className={styles.text}>
          A <b>conic gradient</b> creates a gradient that is rotated around a
          center point. It is useful for pie charts, color wheels, or circular
          effects.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  background: conic-gradient(red, yellow, green, blue, red);
  height: 150px;
  width: 150px;
  border-radius: 50%;
}`}</pre>
          <div
            style={{
              background: "conic-gradient(red, yellow, green, blue, red)",
              height: "150px",
              width: "150px",
              borderRadius: "50%",
              marginTop: "10px",
            }}
          ></div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary of CSS Gradients</h2>
        <ul className={styles.text}>
          <li>
            <b>Linear Gradient:</b> Straight-line transitions of colors.
          </li>
          <li>
            <b>Radial Gradient:</b> Colors spread from the center outward in a
            circle or ellipse.
          </li>
          <li>
            <b>Conic Gradient:</b> Colors rotate around a central point.
          </li>
          <li>
            Gradients eliminate the need for image backgrounds.
          </li>
          <li>
            Widely used in modern UI for backgrounds, buttons, and charts.
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssGradients;
