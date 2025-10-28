import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsSyncAsync = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>⚡ JavaScript: Synchronous vs Asynchronous</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 Introduction</h2>
        <p className={styles.description}>
          JavaScript is <b>single-threaded</b>, meaning it executes one task at
          a time. By default, code runs <b>synchronously</b>, line by line in
          order. But many tasks like fetching data, timers, or file loading are
          better handled <b>asynchronously</b>, where JS doesn’t wait for them
          and continues executing the next code. This balance between sync and
          async makes JavaScript powerful for modern apps.
        </p>

        {/* Synchronous */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Synchronous Execution</h3>
          <p>
            In synchronous programming, each line of code is executed one after
            another in the exact order. The next task only starts when the
            previous one finishes. This is simple to understand but can block
            the main thread if a task takes too long. For example, a loop or
            heavy calculation will freeze the page until it is done.
          </p>
          <pre className={styles.code}>
{`console.log("Task 1");
console.log("Task 2");
console.log("Task 3");`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Task 1 → Task 2 → Task 3 (in order).
          </div>
        </div>

        {/* Asynchronous with setTimeout */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ Asynchronous Execution (setTimeout)</h3>
          <p>
            Asynchronous programming allows code to run without blocking other
            operations. With functions like <b>setTimeout</b>, tasks can be
            scheduled to execute later, while other code continues. This helps
            avoid freezing the browser and keeps apps responsive. Async code is
            especially important for user interactions and network requests.
          </p>
          <pre className={styles.code}>
{`console.log("Task 1");
setTimeout(() => console.log("Task 2 (delayed)"), 1000);
console.log("Task 3");`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Task 1 → Task 3 → Task 2 (after 1 second).
          </div>
        </div>

        {/* Promises */}
        <div className={styles.exampleBlock}>
          <h3>3️⃣ Asynchronous with Promises</h3>
          <p>
            Promises are a modern way to handle asynchronous operations. They
            represent a value that may be available now, later, or never. Using
            <b> then()</b> and <b>catch()</b>, we can manage async results more
            cleanly compared to callbacks. Promises help structure asynchronous
            flows and prevent deeply nested callback hell.
          </p>
          <pre className={styles.code}>
{`const promise = new Promise((resolve) => {
  setTimeout(() => resolve("✅ Data loaded"), 1500);
});
promise.then(result => console.log(result));`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> ✅ Data loaded (after 1.5 seconds).
          </div>
        </div>

        {/* Async/Await */}
        <div className={styles.exampleBlock}>
          <h3>4️⃣ Asynchronous with Async/Await</h3>
          <p>
            The <b>async</b> and <b>await</b> keywords simplify asynchronous
            code. An <b>async</b> function always returns a promise, and
            <b> await</b> pauses execution until the promise resolves. This
            makes async code look like synchronous code, improving readability.
            It is widely used with API calls and modern JS projects.
          </p>
          <pre className={styles.code}>
{`async function fetchData() {
  const data = await new Promise(resolve =>
    setTimeout(() => resolve("📦 Data fetched"), 1000)
  );
  console.log(data);
}
fetchData();`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 📦 Data fetched (after 1 second).
          </div>
        </div>
      </div>
    </>
  );
};

export default JsSyncAsync;
