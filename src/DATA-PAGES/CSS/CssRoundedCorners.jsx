import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssRoundedCorners = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Rounded Corners</h1>
        <p className={styles.description}>
          CSS allows you to create smooth, rounded corners on elements without
          using images. This is achieved using the <code>border-radius</code>{" "}
          property, which gives elements a modern and softer look. Rounded
          corners are widely used in buttons, cards, containers, and other UI
          components to improve design aesthetics.
        </p>

        {/* Example 1 */}
        <h2 className={styles.subtitle}>1. Basic Rounded Corners</h2>
        <p className={styles.text}>
          The <code>border-radius</code> property can be applied to any element.
          The value defines how round the corners will be. You can use pixels,
          percentages, or other CSS units.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  border: 2px solid black;
  border-radius: 15px;
  padding: 20px;
  width: 200px;
  text-align: center;
}`}</pre>
          <div
            style={{
              border: "2px solid black",
              borderRadius: "15px",
              padding: "20px",
              width: "200px",
              marginTop: "10px",
              textAlign: "center",
            }}
          >
            Rounded Corners Box
          </div>
        </div>

        {/* Example 2 */}
        <h2 className={styles.subtitle}>2. Circle using border-radius</h2>
        <p className={styles.text}>
          If you set <code>border-radius: 50%</code> on a square element, it
          becomes a perfect circle. This is useful for profile pictures,
          circular buttons, and icons.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  border-radius: 50%;
  width: 100px;
  height: 100px;
}`}</pre>
          <div
            style={{
              width: "100px",
              height: "100px",
              background: "skyblue",
              borderRadius: "50%",
              marginTop: "10px",
            }}
          ></div>
        </div>

        {/* Example 3 */}
        <h2 className={styles.subtitle}>3. Different Radius for Each Corner</h2>
        <p className={styles.text}>
          You can set different radius values for each corner using{" "}
          <code>border-radius</code> with four values (top-left, top-right,
          bottom-right, bottom-left).
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  border: 2px solid black;
  border-radius: 30px 10px 50px 5px;
  padding: 20px;
  width: 220px;
  text-align: center;
}`}</pre>
          <div
            style={{
              border: "2px solid black",
              borderRadius: "30px 10px 50px 5px",
              padding: "20px",
              width: "220px",
              marginTop: "10px",
              textAlign: "center",
            }}
          >
            Different Radius Corners
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary of border-radius</h2>
        <ul className={styles.text}>
          <li>
            <code>border-radius</code> makes corners smooth and rounded.
          </li>
          <li>
            It can take one value (all corners same) or multiple values (each
            corner different).
          </li>
          <li>
            <code>border-radius: 50%</code> can make circles or ellipses.
          </li>
          <li>
            Works on any block element, images, buttons, or containers.
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssRoundedCorners;
