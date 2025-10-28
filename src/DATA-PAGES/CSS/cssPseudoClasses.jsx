import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssPseudoClasses = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Pseudo-classes</h1>
        <p className={styles.description}>
          CSS pseudo-classes define the special state of an element. They are
          written with a colon (<code>:</code>) before the keyword.
        </p>

        {/* Link States */}
        <h2 className={styles.subtitle}>1. Link States</h2>
        <p className={styles.text}>
          Pseudo-classes for links: <code>:link</code>, <code>:visited</code>,{" "}
          <code>:hover</code>, and <code>:active</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`a:link { color: blue; }
a:visited { color: purple; }
a:hover { color: red; }
a:active { color: green; }`}</pre>
          <a
            href="https://www.example.com"
            target="_blank"
            rel="noreferrer"
            className={styles.demoLink}
          >
            Example Link
          </a>
        </div>

        {/* Hover on Elements */}
        <h2 className={styles.subtitle}>2. :hover</h2>
        <p className={styles.text}>
          The <code>:hover</code> pseudo-class applies when the user hovers over
          an element.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`button:hover {
  background-color: orange;
  color: white;
}`}</pre>
          <button className={styles.demoButton}>Hover Me</button>
        </div>

        {/* First-child */}
        <h2 className={styles.subtitle}>3. :first-child</h2>
        <p className={styles.text}>
          Selects the first child of its parent element.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`p:first-child {
  font-weight: bold;
}`}</pre>
          <div>
            <p>I am the first child (bold ✅)</p>
            <p>I am the second child</p>
          </div>
        </div>

        {/* Last-child */}
        <h2 className={styles.subtitle}>4. :last-child</h2>
        <p className={styles.text}>Selects the last child of its parent.</p>
        <div className={styles.exampleBlock}>
          <pre>{`p:last-child {
  color: green;
}`}</pre>
          <div>
            <p>First child</p>
            <p>Last child (green ✅)</p>
          </div>
        </div>

        {/* nth-child */}
        <h2 className={styles.subtitle}>5. :nth-child(n)</h2>
        <p className={styles.text}>
          Selects elements based on their position in the parent.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`li:nth-child(2) {
  color: red;
}`}</pre>
          <ul>
            <li>Item 1</li>
            <li style={{ color: "red" }}>Item 2 (selected ✅)</li>
            <li>Item 3</li>
          </ul>
        </div>

        {/* Focus */}
        <h2 className={styles.subtitle}>6. :focus</h2>
        <p className={styles.text}>
          Applies when an element (like input) is focused.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`input:focus {
  border: 2px solid blue;
}`}</pre>
          <input
            type="text"
            placeholder="Click me"
            className={styles.demoInput}
          />
        </div>

        {/* Summary Table */}
        <h2 className={styles.subtitle}>CSS Pseudo-classes Summary</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Pseudo-class</th>
              <th>Description</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>:link</td>
              <td>Selects unvisited links</td>
              <td>a:link</td>
            </tr>
            <tr>
              <td>:visited</td>
              <td>Selects visited links</td>
              <td>a:visited</td>
            </tr>
            <tr>
              <td>:hover</td>
              <td>When user hovers</td>
              <td>button:hover</td>
            </tr>
            <tr>
              <td>:active</td>
              <td>When element is active</td>
              <td>a:active</td>
            </tr>
            <tr>
              <td>:first-child</td>
              <td>Selects first child</td>
              <td>p:first-child</td>
            </tr>
            <tr>
              <td>:last-child</td>
              <td>Selects last child</td>
              <td>p:last-child</td>
            </tr>
            <tr>
              <td>:nth-child(n)</td>
              <td>Selects nth child</td>
              <td>li:nth-child(2)</td>
            </tr>
            <tr>
              <td>:focus</td>
              <td>When input is focused</td>
              <td>input:focus</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default CssPseudoClasses;
