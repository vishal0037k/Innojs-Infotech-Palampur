import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssBorderImages = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Border Images</h1>
        <p className={styles.description}>
          CSS allows you to use images as borders with the{" "}
          <code>border-image</code> property. Instead of solid, dashed, or
          dotted lines, you can create more decorative and creative borders for
          your elements. This is commonly used in modern designs to add visual
          appeal to cards, boxes, or content containers.
        </p>

        {/* Example 1 */}
        <h2 className={styles.subtitle}>1. Basic Border Image</h2>
        <p className={styles.text}>
          The <code>border-image</code> property requires three things:
          <br />
          1. An image to be used as the border. <br />
          2. A <code>border</code> style (cannot be <code>none</code>). <br />
          3. Slice values to tell the browser how to cut the image into parts.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  border: 15px solid transparent;
  border-image: url('https://www.w3schools.com/css/border.png') 30 round;
  padding: 20px;
  width: 250px;
  text-align: center;
}`}</pre>
          <div
            style={{
              border: "15px solid transparent",
              borderImage:
                "url('https://www.w3schools.com/css/border.png') 30 round",
              padding: "20px",
              width: "250px",
              marginTop: "10px",
              textAlign: "center",
            }}
          >
            Border Image Example
          </div>
        </div>

        {/* Example 2 */}
        <h2 className={styles.subtitle}>2. Border Image with Stretch</h2>
        <p className={styles.text}>
          The keyword <code>stretch</code> stretches the image to fit the
          border. Unlike <code>round</code>, it does not repeat but stretches
          unevenly to fill the space.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  border: 20px solid transparent;
  border-image: url('https://www.w3schools.com/css/border.png') 30 stretch;
  padding: 20px;
  width: 250px;
}`}</pre>
          <div
            style={{
              border: "20px solid transparent",
              borderImage:
                "url('https://www.w3schools.com/css/border.png') 30 stretch",
              padding: "20px",
              width: "250px",
              marginTop: "10px",
            }}
          >
            Border Image Stretch
          </div>
        </div>

        {/* Example 3 */}
        <h2 className={styles.subtitle}>3. Border Image with Repeat</h2>
        <p className={styles.text}>
          Using <code>repeat</code>, the image is tiled (repeated) along the
          border edges instead of being stretched or rounded.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  border: 25px solid transparent;
  border-image: url('https://www.w3schools.com/css/border.png') 30 repeat;
  padding: 20px;
  width: 250px;
}`}</pre>
          <div
            style={{
              border: "25px solid transparent",
              borderImage:
                "url('https://www.w3schools.com/css/border.png') 30 repeat",
              padding: "20px",
              width: "250px",
              marginTop: "10px",
            }}
          >
            Border Image Repeat
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary of Border Images</h2>
        <ul className={styles.text}>
          <li>
            <code>border-image</code> allows you to use an image as the border
            of an element.
          </li>
          <li>
            It requires a defined <code>border</code> style (not{" "}
            <code>none</code>).
          </li>
          <li>
            Values: <code>stretch</code>, <code>repeat</code>, or{" "}
            <code>round</code> to control how the image fills the border.
          </li>
          <li>
            Used in creative designs, cards, posters, or decorative layouts.
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssBorderImages;
