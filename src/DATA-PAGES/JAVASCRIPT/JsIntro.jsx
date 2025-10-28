import React from "react";
import styles from "./JsMain.module.css"; // reusing your CSS
import JsHeader from "./JsHeader";

const JsIntro = () => {
  return (
    <>
    <div className="header">
        <JsHeader />
    </div>
    <div className={styles.introMain}>
      <h1 className={styles.title}>JavaScript Introduction</h1>
      <p className={styles.description}>
        JavaScript (JS) is a lightweight, interpreted programming language that
        makes web pages interactive. It is one of the core technologies of the
        web, alongside HTML and CSS. While HTML structures content and CSS
        styles it, JavaScript adds dynamic behavior.
      </p>

      {/* Why Use JS */}
      <h2 className={styles.subtitle}>Why Use JavaScript?</h2>
      <ul className={styles.list}>
        <li>Adds interactivity to web pages</li>
        <li>Handles events such as clicks and keypresses</li>
        <li>Can change HTML and CSS dynamically</li>
        <li>Validates form inputs</li>
        <li>Creates animations and effects</li>
        <li>Used in backend (Node.js) and frontend development</li>
      </ul>

      {/* Example */}
      <h2 className={styles.subtitle}>Basic Example</h2>
      <div className={styles.exampleBlock}>
        <pre>{`<!DOCTYPE html>
<html>
  <body>
    <h2>My First JavaScript</h2>
    <button onclick="document.getElementById('demo').innerHTML='Hello JavaScript!'">
      Click Me
    </button>
    <p id="demo"></p>
  </body>
</html>`}</pre>

        <div className={styles.resultBox}>
          <h2>My First JavaScript</h2>
          <button
            onClick={() =>
              (document.getElementById("jsDemo").innerHTML = "Hello JavaScript!")
            }
          >
            Click Me
          </button>
          <p id="jsDemo"></p>
        </div>
      </div>

      {/* Summary */}
      <h2 className={styles.subtitle}>Summary</h2>
      <p className={styles.text}>
        JavaScript is essential for modern web development. It can manipulate
        the DOM, control multimedia, animate elements, and handle user
        interactions. Beyond the browser, JavaScript powers servers, mobile apps
        (React Native), and even desktop apps (Electron). Learning JavaScript is
        the first step towards becoming a full-stack developer.
      </p>
    </div>
    </>
  );
};

export default JsIntro;
