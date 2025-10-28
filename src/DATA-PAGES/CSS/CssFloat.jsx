import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssFloat = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Float</h1>
        <p className={styles.description}>
          The <code>float</code> property is used to position elements to the
          left or right of their container, allowing text or inline elements to
          wrap around them. It is commonly used for images and layouts.
        </p>

        {/* float left */}
        <h2 className={styles.subtitle}>1. float: left</h2>
        <p className={styles.text}>
          The element is floated to the left, and other content wraps around its
          right side.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  float: left;
  margin-right: 10px;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <img
              src="https://via.placeholder.com/80"
              alt="example"
              style={{ float: "left", marginRight: "10px" }}
            />
            This text will wrap around the left-floated image.
          </div>
        </div>

        {/* float right */}
        <h2 className={styles.subtitle}>2. float: right</h2>
        <p className={styles.text}>
          The element is floated to the right, and other content wraps around
          its left side.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  float: right;
  margin-left: 10px;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <img
              src="https://via.placeholder.com/80"
              alt="example"
              style={{ float: "right", marginLeft: "10px" }}
            />
            This text will wrap around the right-floated image.
          </div>
        </div>

        {/* clear */}
        <h2 className={styles.subtitle}>3. The clear property</h2>
        <p className={styles.text}>
          The <code>clear</code> property is used to control the behavior of
          elements that follow floated elements.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  clear: both;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <div
              style={{
                float: "left",
                width: "100px",
                height: "50px",
                background: "lightblue",
                marginRight: "10px",
              }}
            >
              Box 1
            </div>
            <div
              style={{
                float: "left",
                width: "100px",
                height: "50px",
                background: "lightgreen",
              }}
            >
              Box 2
            </div>
            <div style={{ clear: "both", paddingTop: "10px" }}>
              This div clears the floats and moves below the floated boxes.
            </div>
          </div>
        </div>

        {/* Summary Table */}
        <h2 className={styles.subtitle}>Float Property Values</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Value</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>left</td>
              <td>Floats the element to the left.</td>
            </tr>
            <tr>
              <td>right</td>
              <td>Floats the element to the right.</td>
            </tr>
            <tr>
              <td>none</td>
              <td>Default. Element does not float.</td>
            </tr>
            <tr>
              <td>inherit</td>
              <td>Inherits the float value from its parent.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssFloat;
