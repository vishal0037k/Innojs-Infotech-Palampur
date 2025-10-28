import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssDisplay = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Displays</h1>
        <p className={styles.description}>
          The <code>display</code> property in CSS defines how an element is
          displayed on the web page. It controls the layout behavior of elements.
        </p>

        {/* Block */}
        <h2 className={styles.subtitle}>display: block</h2>
        <p className={styles.text}>
          A block element always starts on a new line and takes up the full
          width available.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  display: block;
}`}</pre>
          <div className={styles.resultBox}>
            <div style={{ display: "block", background: "#f2f2f2", padding: "10px", margin: "5px 0" }}>
              Block element 1
            </div>
            <div style={{ display: "block", background: "#ddd", padding: "10px", margin: "5px 0" }}>
              Block element 2
            </div>
          </div>
        </div>

        {/* Inline */}
        <h2 className={styles.subtitle}>display: inline</h2>
        <p className={styles.text}>
          An inline element does not start on a new line and only takes up as
          much width as necessary.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`span {
  display: inline;
}`}</pre>
          <div className={styles.resultBox}>
            <span style={{ display: "inline", background: "#f2f2f2", padding: "5px" }}>
              Inline 1
            </span>
            <span style={{ display: "inline", background: "#ddd", padding: "5px" }}>
              Inline 2
            </span>
          </div>
        </div>

        {/* Inline-block */}
        <h2 className={styles.subtitle}>display: inline-block</h2>
        <p className={styles.text}>
          Inline-block elements flow inline like text, but allow width and
          height to be set.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`span {
  display: inline-block;
  width: 100px;
  height: 50px;
}`}</pre>
          <div className={styles.resultBox}>
            <span style={{ display: "inline-block", width: "100px", height: "50px", background: "#f2f2f2", margin: "5px" }}>
              Box 1
            </span>
            <span style={{ display: "inline-block", width: "100px", height: "50px", background: "#ddd", margin: "5px" }}>
              Box 2
            </span>
          </div>
        </div>

        {/* None */}
        <h2 className={styles.subtitle}>display: none</h2>
        <p className={styles.text}>
          The <code>none</code> value hides an element completely. It will not
          take up any space in the layout.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`p {
  display: none;
}`}</pre>
          <div className={styles.resultBox}>
            <p>This text is visible</p>
            <p style={{ display: "none" }}>This text is hidden</p>
          </div>
        </div>

        {/* Flex */}
        <h2 className={styles.subtitle}>display: flex</h2>
        <p className={styles.text}>
          The flexbox model makes it easier to design flexible and responsive
          layouts.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  display: flex;
  gap: 10px;
}`}</pre>
          <div className={styles.resultBox} style={{ display: "flex", gap: "10px" }}>
            <div style={{ background: "#f2f2f2", padding: "20px" }}>Item 1</div>
            <div style={{ background: "#ddd", padding: "20px" }}>Item 2</div>
            <div style={{ background: "#bbb", padding: "20px" }}>Item 3</div>
          </div>
        </div>

        {/* Grid */}
        <h2 className={styles.subtitle}>display: grid</h2>
        <p className={styles.text}>
          The grid layout allows you to arrange elements in rows and columns.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  display: grid;
  grid-template-columns: auto auto auto;
  gap: 10px;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              display: "grid",
              gridTemplateColumns: "auto auto auto",
              gap: "10px",
            }}
          >
            <div style={{ background: "#f2f2f2", padding: "20px" }}>1</div>
            <div style={{ background: "#ddd", padding: "20px" }}>2</div>
            <div style={{ background: "#bbb", padding: "20px" }}>3</div>
            <div style={{ background: "#f2f2f2", padding: "20px" }}>4</div>
            <div style={{ background: "#ddd", padding: "20px" }}>5</div>
            <div style={{ background: "#bbb", padding: "20px" }}>6</div>
          </div>
        </div>

        {/* Visibility */}
        <h2 className={styles.subtitle}>visibility: hidden vs display: none</h2>
        <p className={styles.text}>
          The <code>visibility</code> property hides an element but still keeps
          its space reserved, unlike <code>display: none</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`p {
  visibility: hidden;
}`}</pre>
          <div className={styles.resultBox}>
            <p>Visible text</p>
            <p style={{ visibility: "hidden" }}>Hidden but space reserved</p>
            <p>Next text</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CssDisplay;
