import React from "react";
import styles from "./JsMain.module.css";
import JsHeader from "./JsHeader";

const JsHistory = () => {
  return (
    <>
        <JsHeader />
    
      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript History</h1>
        <p className={styles.description}>
          JavaScript improves the user experience of a web page by converting it
          from a static page into an interactive one. It also adds behavior to
          the webpage.
        </p>
        <p className={styles.text}>
          <b>Why?</b> → It's the No.1 programming language worldwide.
        </p>

        <h2 className={styles.subtitle}>History of JavaScript</h2>
        <ul className={styles.list}>
          <li>
            In 1995, JavaScript was created in just 10 days by{" "}
            <b>Brendan Eich</b> at Netscape.
          </li>
          <li>
            Name updation: <b>Mocha → LiveScript → JavaScript</b>
          </li>
          <li>
            For marketing: Java was very popular, so the name was changed from
            LiveScript to JavaScript.
          </li>
          <li>
            Popular in 1996 → Submitted to ECMA International in 1997 as{" "}
            <b>ECMAScript</b>.
          </li>
        </ul>

        <h2 className={styles.subtitle}>Types of JavaScript</h2>
        <ul className={styles.list}>
          <li>
            <b>Inline JS:</b> Example →{" "}
            <code>
              {`<button onclick="alert('Hello World')">Click</button>`}
            </code>
          </li>
          <li>
            <b>Internal JS:</b> Use <code>{`<script>`}</code> tag inside HTML.
          </li>
          <li>
            <b>External JS:</b> Use an external file and link with{" "}
            <code>{`<script src="script.js"></script>`}</code>
          </li>
        </ul>

        <h2 className={styles.subtitle}>How to Write JavaScript</h2>
        <ul className={styles.list}>
          <li>In browser's console.</li>
          <li>
            Using <code>{`<script>`}</code> tag inside HTML.
          </li>
          <li>
            In an external file (<code>script.js</code>) and link to HTML.
          </li>
        </ul>

        <div className={styles.exampleBlock}>
          <h3>Example</h3>
          <pre>
{`<body>
  <script>
    alert("Hello World");
  </script>
</body>`}
          </pre>
        </div>

        <h2 className={styles.subtitle}>Editors for JavaScript</h2>
        <p className={styles.text}>
          Sublime, Notepad, Atom, VS Code, New Beam, etc.
        </p>
      </div>
    </>
  );
};

export default JsHistory;
