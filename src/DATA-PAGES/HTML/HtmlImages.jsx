import React from "react";
import HtmlHeader from "./HtmlHeader";
import styles from "./HtmlImages.module.css";

const HtmlImages = () => {
  return (
    <>
      {/* Header */}
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      {/* Main Content */}
      <div className={styles.imagesMain}>
        <h1 className={styles.title}>HTML Images</h1>

        {/* 10-line Explanation */}
        <p className={styles.description}>
          Images are one of the most commonly used elements in web pages.
          They make content visually appealing and help provide context to text.
          In HTML, images are added using the <code>&lt;img&gt;</code> tag,
          which is self-closing. The most important attributes are{" "}
          <code>src</code> (image path) and <code>alt</code> (alternative text).
          If the image fails to load, the <code>alt</code> text is displayed.
          It is also read by screen readers, improving accessibility.
          You can define size with <code>width</code> and <code>height</code>.
          By default, images are inline elements unless styled as block.
          Using optimized formats like JPG, PNG, or WebP improves performance.
          Compressing images helps reduce load time for a smoother experience.
        </p>

        {/* Image Syntax Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Image Syntax</h2>
          <p>
            The <code>&lt;img&gt;</code> tag requires at least{" "}
            <code>src</code> and <code>alt</code>.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<img src="example.jpg" alt="A beautiful scenery">`}</code>
            </pre>
            <h3>Result:</h3>
            <img
              src="https://www.w3schools.com/html/pic_trulli.jpg"
              alt="Trulli, Italy"
              width="300"
            />
          </div>
        </div>

        {/* Image Attributes Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Image Attributes</h2>
          <ul className={styles.list}>
            <li><code>src</code> → Path of the image file.</li>
            <li><code>alt</code> → Text shown if image fails & for accessibility.</li>
            <li><code>width</code> & <code>height</code> → Defines size.</li>
          </ul>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<img src="pic.jpg" alt="Forest" width="200" height="150">`}</code>
            </pre>
            <h3>Result:</h3>
            <img
              src="https://www.w3schools.com/html/img_girl.jpg"
              alt="Forest"
              width="200"
              height="150"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlImages;
