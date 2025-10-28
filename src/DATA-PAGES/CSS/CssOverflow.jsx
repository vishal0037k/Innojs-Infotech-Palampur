import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssOverflow = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Overflow</h1>
        <p className={styles.description}>
          The <code>overflow</code> property controls what happens when content
          overflows an element’s box. By default, content that does not fit will
          just flow outside the container.
        </p>

        {/* visible */}
        <h2 className={styles.subtitle}>1. overflow: visible (default)</h2>
        <p className={styles.text}>
          Content overflows and is visible outside the container.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.box {
  width: 150px;
  height: 80px;
  border: 1px solid black;
  overflow: visible; /* default */
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              width: "150px",
              height: "80px",
              border: "1px solid black",
              overflow: "visible",
              margin: "10px 0",
            }}
          >
            This is some long text that will overflow the box without being cut
            or hidden.
          </div>
        </div>

        {/* hidden */}
        <h2 className={styles.subtitle}>2. overflow: hidden</h2>
        <p className={styles.text}>
          Extra content is clipped, and the rest is invisible.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.box {
  width: 150px;
  height: 80px;
  border: 1px solid black;
  overflow: hidden;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              width: "150px",
              height: "80px",
              border: "1px solid black",
              overflow: "hidden",
              margin: "10px 0",
            }}
          >
            This is some long text that will be clipped and not visible.
          </div>
        </div>

        {/* scroll */}
        <h2 className={styles.subtitle}>3. overflow: scroll</h2>
        <p className={styles.text}>
          Always adds scrollbars (horizontal/vertical) to see the hidden
          content.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.box {
  width: 150px;
  height: 80px;
  border: 1px solid black;
  overflow: scroll;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              width: "150px",
              height: "80px",
              border: "1px solid black",
              overflow: "scroll",
              margin: "10px 0",
            }}
          >
            This is some long text that will require scrollbars to read fully.
          </div>
        </div>

        {/* auto */}
        <h2 className={styles.subtitle}>4. overflow: auto</h2>
        <p className={styles.text}>
          Adds scrollbars only if needed (depending on the content size).
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.box {
  width: 150px;
  height: 80px;
  border: 1px solid black;
  overflow: auto;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              width: "150px",
              height: "80px",
              border: "1px solid black",
              overflow: "auto",
              margin: "10px 0",
            }}
          >
            This is some long text that will trigger scrollbars only if the text
            does not fit inside the box.
          </div>
        </div>

        {/* x and y */}
        <h2 className={styles.subtitle}>5. overflow-x and overflow-y</h2>
        <p className={styles.text}>
          You can control overflow separately for the horizontal (x) and
          vertical (y) directions.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.box {
  width: 150px;
  height: 80px;
  border: 1px solid black;
  overflow-x: scroll;
  overflow-y: hidden;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{
              width: "150px",
              height: "80px",
              border: "1px solid black",
              overflowX: "scroll",
              overflowY: "hidden",
              margin: "10px 0",
              whiteSpace: "nowrap",
            }}
          >
            ThisIsAVeryLongWordWithoutSpacesThatWillCauseHorizontalScrolling
          </div>
        </div>

        {/* Summary Table */}
        <h2 className={styles.subtitle}>Overflow Property Values</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Value</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>visible</td>
              <td>Default. Content is not clipped and may overflow.</td>
            </tr>
            <tr>
              <td>hidden</td>
              <td>Content is clipped, and the rest is hidden.</td>
            </tr>
            <tr>
              <td>scroll</td>
              <td>Scrollbars are always added, regardless of need.</td>
            </tr>
            <tr>
              <td>auto</td>
              <td>Scrollbars appear only when content overflows.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssOverflow;
