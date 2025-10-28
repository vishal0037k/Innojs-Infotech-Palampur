import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssCombinators = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Combinators</h1>
        <p className={styles.description}>
          CSS combinators define relationships between selectors. They help you
          target elements based on their position in the HTML hierarchy.
        </p>

        {/* Descendant Selector */}
        <h2 className={styles.subtitle}>1. Descendant Selector (space)</h2>
        <p className={styles.text}>
          Selects all elements inside another element, no matter how deep.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div p {
  color: blue;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <div>
              <p>This paragraph is inside a div (selected ✅).</p>
              <span>
                <p>
                  This is nested inside span but still inside div (selected ✅).
                </p>
              </span>
            </div>
            <p>This paragraph is outside div (❌ not selected).</p>
          </div>
        </div>

        {/* Child Selector */}
        <h2 className={styles.subtitle}>
          2. Child Selector (<code>&gt;</code>)
        </h2>
        <p className={styles.text}>
          Selects elements that are direct children of a parent.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div > p {
  color: green;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <div>
              <p>This is a direct child of div (selected ✅).</p>
              <span>
                <p>This is inside span, not a direct child (❌ not selected).</p>
              </span>
            </div>
          </div>
        </div>

        {/* Adjacent Sibling Selector */}
        <h2 className={styles.subtitle}>3. Adjacent Sibling Selector (+)</h2>
        <p className={styles.text}>
          Selects the element that is immediately after another element.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`h2 + p {
  color: red;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <h2>Heading</h2>
            <p>This paragraph comes right after h2 (selected ✅).</p>
            <p>This paragraph comes later (❌ not selected).</p>
          </div>
        </div>

        {/* General Sibling Selector */}
        <h2 className={styles.subtitle}>4. General Sibling Selector (~)</h2>
        <p className={styles.text}>
          Selects all siblings of an element that appear after it.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`h2 ~ p {
  color: purple;
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <h2>Heading</h2>
            <p>This paragraph is after h2 (selected ✅).</p>
            <p>This paragraph is also after h2 (selected ✅).</p>
          </div>
        </div>

        {/* Summary Table */}
        <h2 className={styles.subtitle}>CSS Combinators Summary</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Combinator</th>
              <th>Meaning</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>(space)</td>
              <td>Selects all descendants</td>
              <td>
                <code>div p</code>
              </td>
            </tr>
            <tr>
              <td>
                <code>&gt;</code>
              </td>
              <td>Selects direct children</td>
              <td>
                <code>div &gt; p</code>
              </td>
            </tr>
            <tr>
              <td>+</td>
              <td>Selects immediate next sibling</td>
              <td>
                <code>h2 + p</code>
              </td>
            </tr>
            <tr>
              <td>~</td>
              <td>Selects all following siblings</td>
              <td>
                <code>h2 ~ p</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssCombinators;
