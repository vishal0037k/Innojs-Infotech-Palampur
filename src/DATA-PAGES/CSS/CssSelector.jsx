import React from "react";
import styles from "./CssIntroduction.module.css"; 
import CssHeader from "./CssHeader";

const CssSelector = () => {
  return (
    <>
      <div className={styles.introMain}>
        {/* Header */}
        <CssHeader />

        {/* Page Title */}
        <h1 className={styles.title}>CSS Selectors</h1>
        <p className={styles.description}>
          CSS selectors are used to "find" (or select) the HTML elements you want to style. 
          They are the backbone of CSS, letting you target elements based on their name, class, id, attributes, and more.
        </p>

        {/* Types of Selectors */}
        <h2 className={styles.subtitle}>Types of CSS Selectors</h2>
        <ul className={styles.list}>
          <li><b>Universal Selector</b> (<code>*</code>) - Selects all elements.</li>
          <li><b>Element Selector</b> - Selects elements by their tag name (e.g., <code>p</code>, <code>div</code>).</li>
          <li><b>ID Selector</b> (<code>#id</code>) - Selects a specific element with an ID.</li>
          <li><b>Class Selector</b> (<code>.class</code>) - Selects all elements with a given class.</li>
          <li><b>Group Selector</b> (<code>div, p</code>) - Selects multiple elements.</li>
        </ul>

        {/* Example Block */}
        <div className={styles.exampleBlock}>
          <h3>Example: Using Different Selectors</h3>
          <pre>{`/* Universal selector */
* {
  font-family: Arial;
}

/* Element selector */
p {
  color: blue;
}

/* ID selector */
#main {
  background-color: lightgray;
}

/* Class selector */
.intro {
  font-size: 18px;
  color: green;
}

/* Group selector */
h1, h2, p {
  text-align: center;
}`}</pre>

          <div className={styles.resultBox}>
            <h1>Heading 1</h1>
            <h2>Heading 2</h2>
            <p>This is a paragraph styled with element selector.</p>
            <p id="main">This paragraph has an ID selector applied.</p>
            <p className="intro">This is a paragraph with a class selector.</p>
          </div>
        </div>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Comparison of Selectors</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Selector</th>
              <th>Example</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Universal</td>
              <td>*</td>
              <td>Selects all elements</td>
            </tr>
            <tr>
              <td>Element</td>
              <td>p</td>
              <td>Selects all &lt;p&gt; elements</td>
            </tr>
            <tr>
              <td>ID</td>
              <td>#main</td>
              <td>Selects the element with ID="main"</td>
            </tr>
            <tr>
              <td>Class</td>
              <td>.intro</td>
              <td>Selects all elements with class="intro"</td>
            </tr>
            <tr>
              <td>Group</td>
              <td>h1, p</td>
              <td>Selects all &lt;h1&gt; and &lt;p&gt; elements</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssSelector;