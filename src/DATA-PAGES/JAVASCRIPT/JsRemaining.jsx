import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsRemaining = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>📝 Remaining JavaScript Concepts</h1>

        {/* JS Runtime */}
        <h2 className={styles.subtitle}>⚙️ JavaScript Runtime Environment</h2>
        <p className={styles.description}>
          JavaScript runs inside a runtime environment like browsers (Chrome,
          Firefox) or Node.js. The runtime provides features like the call stack,
          heap, and APIs such as setTimeout, DOM methods, and fetch. The runtime
          is responsible for executing JS code line by line. Without the runtime,
          JS code alone cannot interact with hardware or the web.
        </p>
        <pre className={styles.code}>
{`console.log("JS Runtime provides environment to execute code.");`}
        </pre>
        <div className={styles.resultBox}>Result: JS Runtime provides environment to execute code.</div>

        {/* Event Loop */}
        <h2 className={styles.subtitle}>🔄 Event Loop</h2>
        <p className={styles.description}>
          The Event Loop is the heart of asynchronous JavaScript. It checks the
          call stack and the callback queue continuously. If the stack is empty,
          the event loop pushes callbacks from the queue into the stack. This is
          how JavaScript handles asynchronous tasks like setTimeout or promises.
        </p>
        <pre className={styles.code}>
{`console.log("Start");
setTimeout(() => console.log("Async Task"), 1000);
console.log("End");`}
        </pre>
        <div className={styles.resultBox}>
          Result: Start → End → (after 1s) Async Task
        </div>

        {/* Hoisting */}
        <h2 className={styles.subtitle}>📌 Hoisting</h2>
        <p className={styles.description}>
          Hoisting is JavaScript’s default behavior of moving declarations to the
          top of the scope. Variables declared with var are hoisted as undefined,
          while let and const are hoisted but not initialized. Functions are also
          hoisted, allowing them to be called before their declaration in code.
        </p>
        <pre className={styles.code}>
{`console.log(x); // undefined
var x = 5;

sayHello(); // Works
function sayHello() {
  console.log("Hello, Hoisting!");
}`}</pre>
        <div className={styles.resultBox}>
          Result: undefined → Hello, Hoisting!
        </div>

        {/* Closures */}
        <h2 className={styles.subtitle}>🔒 Closures</h2>
        <p className={styles.description}>
          A closure is created when a function remembers the variables from its
          outer scope, even after the outer function has executed. Closures are
          widely used in data privacy, callbacks, and functional programming.
          They help keep variables alive and accessible in inner functions.
        </p>
        <pre className={styles.code}>
{`function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  }
}
const counter = outer();
console.log(counter()); // 1
console.log(counter()); // 2`}
        </pre>
        <div className={styles.resultBox}>
          Result: First call → 1, Second call → 2
        </div>

        {/* Event Delegation */}
        <h2 className={styles.subtitle}>📌 Event Delegation</h2>
        <p className={styles.description}>
          Event Delegation is a technique where you attach a single event listener
          to a parent element to handle events of its child elements. It works
          because of event bubbling, reducing memory usage and improving
          performance in dynamic lists.
        </p>
        <pre className={styles.code}>
{`document.getElementById("parent").addEventListener("click", (e) => {
  if (e.target && e.target.tagName === "BUTTON") {
    console.log("Button clicked:", e.target.innerText);
  }
});`}
        </pre>
        <div className={styles.resultBox}>
          Result: Logs the text of any button clicked inside the parent element.
        </div>

        {/* Event Bubbling */}
        <h2 className={styles.subtitle}>🌊 Event Bubbling</h2>
        <p className={styles.description}>
          Event Bubbling is a process where an event starts from the target
          element and bubbles up to its ancestors in the DOM tree. For example, a
          click on a button will bubble up to its parent div, then body, and
          finally the document. We can stop bubbling using stopPropagation().
        </p>
        <pre className={styles.code}>
{`<div id="parent">
  <button id="child">Click Me</button>
</div>

<script>
document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent clicked!");
});
document.getElementById("child").addEventListener("click", () => {
  console.log("Child clicked!");
});
</script>`}
        </pre>
        <div className={styles.resultBox}>
          Result: Clicking button → "Child clicked!" then "Parent clicked!"
        </div>

        {/* Casing Styles */}
        <h2 className={styles.subtitle}>🔤 Casing Styles in JavaScript</h2>
        <p className={styles.description}>
          JavaScript supports different naming conventions for variables and
          functions. CamelCase is the most common, while others like snake_case
          or kebab-case are used in CSS, APIs, or file names. Consistent casing
          improves code readability.
        </p>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Casing Style</th>
              <th>Example</th>
              <th>Usage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>CamelCase</td>
              <td>myVariableName</td>
              <td>JS Variables, Functions</td>
            </tr>
            <tr>
              <td>PascalCase</td>
              <td>MyComponent</td>
              <td>React Components, Classes</td>
            </tr>
            <tr>
              <td>snake_case</td>
              <td>my_variable_name</td>
              <td>File names, APIs</td>
            </tr>
            <tr>
              <td>kebab-case</td>
              <td>my-variable-name</td>
              <td>CSS, HTML attributes</td>
            </tr>
            <tr>
              <td>UPPER_CASE</td>
              <td>MAX_LIMIT</td>
              <td>Constants</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default JsRemaining;
