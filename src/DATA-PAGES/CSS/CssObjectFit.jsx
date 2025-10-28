import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssObjectFit = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Object-Fit</h1>
        <p className={styles.description}>
          The <code>object-fit</code> property is used to specify how an{" "}
          <code>&lt;img&gt;</code> or <code>&lt;video&gt;</code> should be resized to fit its container. 
          It defines how the content is adjusted within a given width and height, without stretching the image unnaturally.
        </p>

        {/* Cover */}
        <h2 className={styles.subtitle}>1. object-fit: cover</h2>
        <p className={styles.text}>
          The image is resized to cover the container. Some parts may be clipped to fill the box while preserving aspect ratio.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  width: 200px;
  height: 150px;
  object-fit: cover;
}`}</pre>
          <div className={styles.resultBox}>
            <img
              src="https://picsum.photos/300/200"
              alt="cover"
              style={{ width: "200px", height: "150px", objectFit: "cover" }}
            />
          </div>
        </div>

        {/* Contain */}
        <h2 className={styles.subtitle}>2. object-fit: contain</h2>
        <p className={styles.text}>
          The image is scaled to fit inside the container while maintaining aspect ratio. Empty space may appear.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  width: 200px;
  height: 150px;
  object-fit: contain;
}`}</pre>
          <div className={styles.resultBox}>
            <img
              src="https://picsum.photos/300/200"
              alt="contain"
              style={{ width: "200px", height: "150px", objectFit: "contain", background: "#eee" }}
            />
          </div>
        </div>

        {/* Fill */}
        <h2 className={styles.subtitle}>3. object-fit: fill</h2>
        <p className={styles.text}>
          The image stretches to fill the container. Aspect ratio is not preserved, so the image may look distorted.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  width: 200px;
  height: 150px;
  object-fit: fill;
}`}</pre>
          <div className={styles.resultBox}>
            <img
              src="https://picsum.photos/300/200"
              alt="fill"
              style={{ width: "200px", height: "150px", objectFit: "fill" }}
            />
          </div>
        </div>

        {/* None */}
        <h2 className={styles.subtitle}>4. object-fit: none</h2>
        <p className={styles.text}>
          The image is not resized. Only a portion of the image may be visible if it overflows the container.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  width: 200px;
  height: 150px;
  object-fit: none;
}`}</pre>
          <div className={styles.resultBox}>
            <img
              src="https://picsum.photos/300/200"
              alt="none"
              style={{ width: "200px", height: "150px", objectFit: "none" }}
            />
          </div>
        </div>

        {/* Scale-down */}
        <h2 className={styles.subtitle}>5. object-fit: scale-down</h2>
        <p className={styles.text}>
          The image is scaled down to the smallest size of either <code>none</code> or <code>contain</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  width: 200px;
  height: 150px;
  object-fit: scale-down;
}`}</pre>
          <div className={styles.resultBox}>
            <img
              src="https://picsum.photos/300/200"
              alt="scale-down"
              style={{ width: "200px", height: "150px", objectFit: "scale-down", background: "#eee" }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CssObjectFit;
