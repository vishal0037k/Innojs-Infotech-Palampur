import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssThreedTransform = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS 3D Transforms</h1>
        <p className={styles.description}>
          CSS 3D transforms allow you to manipulate elements in a
          three-dimensional space using perspective. With 3D transforms, you can
          rotate, translate, and scale elements along the X, Y, and Z axes.
        </p>

        {/* rotateX */}
        <h2 className={styles.subtitle}>1. rotateX()</h2>
        <p className={styles.text}>
          The <code>rotateX()</code> function rotates an element around the X-axis.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: rotateX(45deg);
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "120px",
              background: "lightblue",
              transform: "rotateX(45deg)",
              margin: "20px auto",
              perspective: "400px",
            }}
          >
            rotateX
          </div>
        </div>

        {/* rotateY */}
        <h2 className={styles.subtitle}>2. rotateY()</h2>
        <p className={styles.text}>
          The <code>rotateY()</code> function rotates an element around the Y-axis.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: rotateY(60deg);
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "120px",
              background: "lightgreen",
              transform: "rotateY(60deg)",
              margin: "20px auto",
              perspective: "400px",
            }}
          >
            rotateY
          </div>
        </div>

        {/* rotateZ */}
        <h2 className={styles.subtitle}>3. rotateZ()</h2>
        <p className={styles.text}>
          The <code>rotateZ()</code> function rotates an element around the Z-axis
          (similar to 2D rotate).
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: rotateZ(45deg);
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "120px",
              background: "orange",
              transform: "rotateZ(45deg)",
              margin: "20px auto",
            }}
          >
            rotateZ
          </div>
        </div>

        {/* translateZ */}
        <h2 className={styles.subtitle}>4. translateZ()</h2>
        <p className={styles.text}>
          The <code>translateZ()</code> function moves an element closer or
          further away from the viewer (Z-axis).
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: translateZ(60px);
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "120px",
              background: "pink",
              transform: "translateZ(60px)",
              margin: "20px auto",
              transformStyle: "preserve-3d",
              perspective: "500px",
            }}
          >
            translateZ
          </div>
        </div>

        {/* perspective */}
        <h2 className={styles.subtitle}>5. perspective()</h2>
        <p className={styles.text}>
          The <code>perspective</code> property gives a 3D depth effect by
          defining how far the object is from the viewer.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  perspective: 400px;
}`}</pre>
          <div style={{ perspective: "400px" }}>
            <div
              style={{
                width: "120px",
                height: "120px",
                background: "purple",
                color: "white",
                transform: "rotateY(60deg)",
                margin: "20px auto",
              }}
            >
              With Perspective
            </div>
          </div>
        </div>

        {/* scaleZ */}
        <h2 className={styles.subtitle}>6. scaleZ()</h2>
        <p className={styles.text}>
          The <code>scaleZ()</code> function scales an element along the Z-axis.
          It is visible when perspective is applied.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transform: scaleZ(2);
}`}</pre>
          <div style={{ perspective: "500px" }}>
            <div
              style={{
                width: "120px",
                height: "120px",
                background: "red",
                color: "white",
                transform: "scaleZ(2) rotateX(45deg)",
                margin: "20px auto",
              }}
            >
              scaleZ
            </div>
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <ul className={styles.text}>
          <li>
            <code>rotateX()</code> → Rotates around X-axis
          </li>
          <li>
            <code>rotateY()</code> → Rotates around Y-axis
          </li>
          <li>
            <code>rotateZ()</code> → Rotates around Z-axis
          </li>
          <li>
            <code>translateZ()</code> → Moves closer/farther (Z-axis)
          </li>
          <li>
            <code>perspective()</code> → Adds 3D depth
          </li>
          <li>
            <code>scaleZ()</code> → Scales element along Z-axis
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssThreedTransform;
