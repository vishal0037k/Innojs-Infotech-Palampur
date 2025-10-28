import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsDom = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>🌐 JavaScript DOM (Document Object Model)</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 Definition</h2>
        <p className={styles.description}>
          DOM stands for <b>Document Object Model</b>. It is a programming
          interface for HTML and XML documents. It represents the page so that
          programs can change the document structure, style, and content. The DOM
          connects web pages to scripts or programming languages like JavaScript.
        </p>

        {/* Four Pillars */}
        <h2 className={styles.subtitle}>🏛️ Four Pillars of DOM</h2>

        {/* Selection */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Selection of Elements</h3>
          <p>
            To manipulate HTML, first we need to select elements. We can select
            by <b>id</b>, <b>class</b>, or using <b>querySelector</b>.
          </p>
          <pre className={styles.code}>
{`document.getElementById("title");     
document.getElementsByClassName("box"); 
document.querySelector(".box");        
document.querySelectorAll(".box");`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Returns the matching element(s) that we can use in JS.
          </div>
        </div>

        {/* Changing HTML */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ Changing HTML</h3>
          <p>
            We can dynamically change the inner HTML content of elements. This
            makes the webpage interactive without reloading.
          </p>
          <pre className={styles.code}>
{`document.getElementById("demo").innerHTML = "Hello World!";`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> The text inside the element with id="demo" will change.
          </div>
        </div>

        {/* Changing CSS */}
        <div className={styles.exampleBlock}>
          <h3>3️⃣ Changing CSS</h3>
          <p>
            JavaScript can also change the style of elements directly using the
            DOM. This helps in animations, dynamic color changes, and responsive
            behavior.
          </p>
          <pre className={styles.code}>
{`document.getElementById("demo").style.color = "red";`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> The text color of element with id="demo" becomes red.
          </div>
        </div>

        {/* Adding Event Listeners */}
        <div className={styles.exampleBlock}>
          <h3>4️⃣ Adding Event Listeners</h3>
          <p>
            Event listeners let us react to user interactions such as clicks,
            mouse movements, or keyboard presses. Modern JS uses{" "}
            <b>addEventListener</b>.
          </p>
          <pre className={styles.code}>
{`document.getElementById("btn").addEventListener("click", function() {
  alert("Button was clicked!");
});`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> When the button is clicked, an alert message appears.
          </div>
        </div>

        {/* Live Example */}
        <h2 className={styles.subtitle}>🎯 Live Example</h2>
        <div
          id="demo-box"
          style={{
            padding: "10px",
            border: "1px solid black",
            borderRadius: "6px",
            marginBottom: "10px",
          }}
        >
          Original Text
        </div>
        <button
          className={styles.block}
          onClick={() => {
            document.getElementById("demo-box").innerHTML = "Text Changed!";
            document.getElementById("demo-box").style.color = "blue";
          }}
        >
          Change Text & Color
        </button>
      </div>
    </>
  );
};

export default JsDom;
