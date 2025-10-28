import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssMasking = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Masking</h1>
        <p className={styles.description}>
          CSS masking allows you to hide or reveal parts of an element using a mask image or gradient. 
          It controls the visibility of certain areas while keeping the rest hidden. 
          This is often used for effects like custom shapes, transparent cutouts, or highlighting.
        </p>

        {/* Mask with Image */}
        <h2 className={styles.subtitle}>1. Mask with an Image</h2>
        <p className={styles.text}>
          You can apply a mask using an external image. The visible areas are defined by the mask’s 
          alpha (transparency) or luminance.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  width: 200px;
  height: 200px;
  background: url('https://picsum.photos/300') center/cover;
  -webkit-mask-image: url('https://upload.wikimedia.org/wikipedia/commons/7/70/Solid_black.svg');
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-size: contain;
}`}</pre>
          <div className={styles.resultBox}>
            <div
              style={{
                width: "200px",
                height: "200px",
                background: "url('https://picsum.photos/300') center/cover",
                WebkitMaskImage:
                  "url('https://upload.wikimedia.org/wikipedia/commons/9/99/Star_icon-72a7cf.svg')",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskSize: "contain",
              }}
            ></div>
          </div>
        </div>

        {/* Mask with Gradient */}
        <h2 className={styles.subtitle}>2. Mask with Gradient</h2>
        <p className={styles.text}>
          Instead of an image, you can use gradients to smoothly fade content. 
          This is useful for creating fade-out effects on images or backgrounds.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  width: 250px;
  height: 150px;
  background: url('https://picsum.photos/400/200') center/cover;
  -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,1), rgba(0,0,0,0));
  -webkit-mask-repeat: no-repeat;
}`}</pre>
          <div className={styles.resultBox}>
            <div
              style={{
                width: "250px",
                height: "150px",
                background: "url('https://picsum.photos/400/200') center/cover",
                WebkitMaskImage:
                  "linear-gradient(to right, rgba(0,0,0,1), rgba(0,0,0,0))",
                WebkitMaskRepeat: "no-repeat",
              }}
            ></div>
          </div>
        </div>

        {/* Mask with Text */}
        <h2 className={styles.subtitle}>3. Text Masking</h2>
        <p className={styles.text}>
          Masking can also be applied to text, filling the letters with an image or gradient.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`.masked-text {
  font-size: 40px;
  font-weight: bold;
  background: url('https://picsum.photos/500/200') center/cover;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}`}</pre>
          <div className={styles.resultBox}>
            <h2
              style={{
                fontSize: "40px",
                fontWeight: "bold",
                background: "url('https://picsum.photos/500/200') center/cover",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Masked Text
            </h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default CssMasking;
