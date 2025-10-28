import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsEvents = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>⚡ JavaScript Events</h1>
        <p className={styles.description}>
          Events in JavaScript allow us to respond to user actions such as
          clicks, typing, or mouse movement. They make webpages dynamic and
          interactive. Events can be handled in multiple ways such as inline
          events, DOM properties, or event listeners.
        </p>

        {/* Inline Events */}
        <div className={styles.exampleBlock}>
          <h2>1️⃣ Inline Events</h2>
          <p>
            Inline events are written directly inside HTML attributes like{" "}
            <b>onclick</b>, <b>onmouseover</b>, etc. They are simple to use but
            not recommended for larger projects since they mix HTML and
            JavaScript code together.
          </p>
          <pre className={styles.code}>
{`<button onclick="alert('Hello!')">Click Me</button>`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> When clicked, the button shows an alert "Hello!".
          </div>
        </div>

        {/* DOM Events */}
        <div className={styles.exampleBlock}>
          <h2>2️⃣ DOM Event (Property Method)</h2>
          <p>
            Using DOM events, we select an element and assign a function to its
            event property. This approach replaces any previously set event
            handler for that property, meaning only one handler can be assigned
            at a time.
          </p>
          <pre className={styles.code}>
{`document.getElementById("btn").onclick = function() {
  alert("Button clicked using DOM property!");
};`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Clicking the button triggers the assigned alert.
          </div>
        </div>

        {/* addEventListener */}
        <div className={styles.exampleBlock}>
          <h2>3️⃣ addEventListener()</h2>
          <p>
            The <b>addEventListener</b> method allows attaching multiple
            functions to the same event without overwriting previous ones. It’s
            the modern and recommended way to handle events in JavaScript. It
            also works for custom events and advanced use cases.
          </p>
          <pre className={styles.code}>
{`document.getElementById("btn").addEventListener("click", function() {
  alert("Clicked with addEventListener!");
});`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Button click shows the alert message.
          </div>
        </div>

        {/* Mouse Events */}
        <div className={styles.exampleBlock}>
          <h2>4️⃣ Mouse Events</h2>
          <p>
            Mouse events include <b>onclick</b>, <b>onmouseover</b>,{" "}
            <b>onmouseout</b>, <b>ondblclick</b>, etc. They allow developers to
            track user interactions with the mouse. This makes features like
            hover effects, drag-and-drop, and custom interactions possible.
          </p>
          <pre className={styles.code}>
{`document.getElementById("box").onmouseover = function() {
  this.style.backgroundColor = "yellow";
};`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> When the mouse hovers over the element, its background turns yellow.
          </div>
        </div>

        {/* Keyboard Events */}
        <div className={styles.exampleBlock}>
          <h2>5️⃣ Keyboard Events</h2>
          <p>
            Keyboard events let us detect when users press or release keys.
            Common events include <b>onkeydown</b>, <b>onkeyup</b>, and{" "}
            <b>onkeypress</b>. They are often used for shortcuts, form
            validation, or game controls in web applications.
          </p>
          <pre className={styles.code}>
{`document.addEventListener("keydown", function(event) {
  console.log("Key pressed:", event.key);
});`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> When a key is pressed, its name is logged in the console.
          </div>
        </div>
      </div>
    </>
  );
};

export default JsEvents;
