import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssBackgrounds = () => {
  return (
    <>
      <div className={styles.introMain}>
        {/* Header */}
        <CssHeader />

        {/* Page Title */}
        <h1 className={styles.title}>CSS Backgrounds</h1>
        <p className={styles.description}>
          CSS background properties are used to define the background effects
          of an element. You can set a background color, image, position,
          repeat, attachment, and even gradients.
        </p>

        {/* Types of Backgrounds */}
        <h2 className={styles.subtitle}>Types of Background Properties</h2>
        <ul className={styles.list}>
          <li><b>background-color</b> – Sets a solid color as background.</li>
          <li><b>background-image</b> – Sets an image as background.</li>
          <li><b>background-repeat</b> – Controls repeating of background image.</li>
          <li><b>background-position</b> – Defines the starting position of background image.</li>
          <li><b>background-attachment</b> – Defines whether background scrolls with page or is fixed.</li>
          <li><b>background (shorthand)</b> – Sets all background properties in one line.</li>
        </ul>

        {/* Example Block */}
        <div className={styles.exampleBlock}>
          <h3>Example: Different Background Properties</h3>
          <pre>{`/* Background color */
body {
  background-color: lightblue;
}

/* Background image */
div {
  background-image: url("background.jpg");
}

/* Background repeat */
div {
  background-repeat: no-repeat;
}

/* Background position */
div {
  background-position: center;
}

/* Background attachment */
div {
  background-attachment: fixed;
}

/* Shorthand */
div {
  background: url("background.jpg") no-repeat center fixed;
}`}</pre>

          <div className={styles.resultBox}>
            <div
              style={{
                backgroundColor: "lightblue",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              This box has <b>background-color</b>
            </div>
            <div
              style={{
                backgroundImage:
                  "url('https://via.placeholder.com/150x80/87CEEB/333?text=BG')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: "cover",
                color: "white",
                padding: "20px",
                borderRadius: "8px",
              }}
            >
              This box has <b>background-image</b> with <b>no-repeat</b> and{" "}
              <b>center</b> position
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Background Properties Comparison</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Property</th>
              <th>Example</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>background-color</td>
              <td>background-color: lightblue;</td>
              <td>Sets a solid background color</td>
            </tr>
            <tr>
              <td>background-image</td>
              <td>background-image: url("image.png");</td>
              <td>Sets an image as background</td>
            </tr>
            <tr>
              <td>background-repeat</td>
              <td>background-repeat: no-repeat;</td>
              <td>Controls repetition of background image</td>
            </tr>
            <tr>
              <td>background-position</td>
              <td>background-position: center;</td>
              <td>Defines where the background image starts</td>
            </tr>
            <tr>
              <td>background-attachment</td>
              <td>background-attachment: fixed;</td>
              <td>Keeps background fixed when scrolling</td>
            </tr>
            <tr>
              <td>background (shorthand)</td>
              <td>background: url("image.png") no-repeat center fixed;</td>
              <td>Sets all background properties in one line</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssBackgrounds;
