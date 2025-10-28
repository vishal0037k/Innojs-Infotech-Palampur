import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsWorking = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>⚙️ How JavaScript Works Behind the Scene</h1>

        {/* Engine */}
        <h2 className={styles.subtitle}>🚀 JavaScript Engine</h2>
        <p>
          JavaScript runs inside engines such as <b>V8 (Chrome, Node.js)</b> or
          <b> SpiderMonkey (Firefox)</b>. These engines have two main parts:
          <b> Memory Heap</b> (where data is stored) and <b>Call Stack</b> (where
          code executes line by line). The engine translates JS code into
          machine code for the computer to understand.
        </p>

        {/* Execution Context */}
        <h2 className={styles.subtitle}>🧩 Execution Context</h2>
        <p>
          Every time a function is called, an <b>Execution Context</b> is created.
          It contains the function’s variables, scope, and the value of
          <b> this</b>. JavaScript starts with a <b>Global Execution Context</b>
          when the page loads, and each function creates a new one on top of the
          call stack.
        </p>
        <pre className={styles.code}>
{`function greet() {
  let name = "Vishal";
  console.log("Hello " + name);
}
greet();`}
        </pre>
        <div className={styles.resultBox}>
          Result: Prints <b>Hello Vishal</b>. A new execution context was created
          for greet().
        </div>

        {/* Call Stack */}
        <h2 className={styles.subtitle}>📚 Call Stack</h2>
        <p>
          The <b>Call Stack</b> is a data structure that keeps track of function
          calls. When a function is invoked, it is pushed on top of the stack.
          When it finishes, it is popped out. JavaScript executes from top to
          bottom, one function at a time, because it is single-threaded.
        </p>
        <pre className={styles.code}>
{`function a() { console.log("a"); }
function b() { a(); console.log("b"); }
b();`}
        </pre>
        <div className={styles.resultBox}>
          Result: First "a" then "b" → because a() was called inside b() and
          executed first.
        </div>

        {/* Event Loop */}
        <h2 className={styles.subtitle}>🔄 Event Loop</h2>
        <p>
          The <b>Event Loop</b> allows JS to handle asynchronous tasks. When an
          async operation (like setTimeout) is called, it is sent to Web APIs.
          Once complete, the callback goes into the <b>Callback Queue</b>, and
          the event loop pushes it into the call stack when it’s free.
        </p>
        <pre className={styles.code}>
{`console.log("Start");
setTimeout(() => console.log("Inside Timeout"), 0);
console.log("End");`}
        </pre>
        <div className={styles.resultBox}>
          Result: "Start" → "End" → "Inside Timeout" (because of event loop).
        </div>

        {/* Single-threaded */}
        <h2 className={styles.subtitle}>🧵 Single-Threaded Nature</h2>
        <p>
          JavaScript is <b>single-threaded</b>, meaning it executes one line at a
          time. However, with the help of <b>event loop and Web APIs</b>, it can
          perform asynchronous operations efficiently. This is why JS feels
          non-blocking even though it executes code synchronously.
        </p>
      </div>
    </>
  );
};

export default JsWorking;
