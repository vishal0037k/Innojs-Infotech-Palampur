import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssPadding = () => {
  return (
    <>
      <div className={styles.introMain}>
        {/* Header */}
        <CssHeader />

        {/* Page Title */}
        <h1 className={styles.title}>CSS Padding</h1>
        <p className={styles.description}>
          The CSS <code>padding</code> property is used to create space inside an element,
          between its content and its border. Padding adds inner spacing, unlike
          margins which add outer spacing.
        </p>

        {/* Padding Properties */}
        <h2 className={styles.subtitle}>Padding Properties</h2>
        <ul className={styles.list}>
          <li><b>padding-top</b> – Sets the top padding.</li>
          <li><b>padding-right</b> – Sets the right padding.</li>
          <li><b>padding-bottom</b> – Sets the bottom padding.</li>
          <li><b>padding-left</b> – Sets the left padding.</li>
          <li><b>padding (shorthand)</b> – Sets all padding values in one line.</li>
        </ul>

        {/* Example Block */}
        <div className={styles.exampleBlock}>
          <h3>Example: Different Padding</h3>
          <pre>{`/* Individual sides */
p {
  padding-top: 20px;
  padding-bottom: 30px;
}

/* Shorthand (top, right, bottom, left) */
div {
  padding: 10px 20px 30px 40px;
}

/* Shorthand (top/bottom, left/right) */
h1 {
  padding: 20px 40px;
}`}</pre>

          <div className={styles.resultBox}>
            <p
              style={{
                paddingTop: "20px",
                paddingBottom: "30px",
                border: "1px solid #ccc",
              }}
            >
              Paragraph with <b>top</b> and <b>bottom</b> padding
            </p>
            <div
              style={{
                padding: "10px 20px 30px 40px",
                border: "1px solid blue",
                marginTop: "10px",
              }}
            >
              Div with <b>shorthand padding</b> (10px 20px 30px 40px)
            </div>
            <h1
              style={{
                padding: "20px 40px",
                border: "1px solid green",
                marginTop: "10px",
                fontSize: "1.2rem",
              }}
            >
              H1 with shorthand (20px 40px)
            </h1>
          </div>
        </div>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Padding Property Comparison</h2>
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
              <td>padding-top</td>
              <td>padding-top: 20px;</td>
              <td>Sets space inside the top of the element</td>
            </tr>
            <tr>
              <td>padding-right</td>
              <td>padding-right: 15px;</td>
              <td>Sets space inside the right side</td>
            </tr>
            <tr>
              <td>padding-bottom</td>
              <td>padding-bottom: 30px;</td>
              <td>Sets space inside the bottom of the element</td>
            </tr>
            <tr>
              <td>padding-left</td>
              <td>padding-left: 25px;</td>
              <td>Sets space inside the left side</td>
            </tr>
            <tr>
              <td>padding (shorthand)</td>
              <td>padding: 10px 20px 30px 40px;</td>
              <td>Sets padding for all sides in one line</td>
            </tr>
          </tbody>
        </table>

        {/* Padding vs Margin */}
        <h2 className={styles.subtitle}>Padding vs Margin</h2>
        <p className={styles.text}>
          The main difference is:
        </p>
        <ul className={styles.list}>
          <li><b>Padding</b> adds space <u>inside</u> the element, between content and border.</li>
          <li><b>Margin</b> adds space <u>outside</u> the element, between elements.</li>
        </ul>
        <div className={styles.resultBox}>
          <div
            style={{
              padding: "20px",
              margin: "20px",
              border: "2px solid red",
              backgroundColor: "#f9f9f9",
            }}
          >
            This box has <b>padding (inside space)</b> and <b>margin (outside space)</b>
          </div>
        </div>
      </div>
    </>
  );
};

export default CssPadding;
