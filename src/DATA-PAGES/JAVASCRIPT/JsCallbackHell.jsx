import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsCallbackHell = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>⚠️ JavaScript Callback Hell</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 What is Callback Hell?</h2>
        <p className={styles.description}>
          Callback Hell happens when multiple asynchronous functions are nested
          inside each other, creating code that is hard to read and maintain.
          This is also known as the <b>Pyramid of Doom</b>. As the nesting
          grows, it becomes confusing to handle errors, manage flow, and debug.
          Callback Hell was a common issue before Promises and Async/Await were
          introduced in JavaScript.
        </p>

        {/* Example */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Example of Callback Hell</h3>
          <pre className={styles.code}>
{`function step1(callback) {
  setTimeout(() => {
    console.log("Step 1 complete");
    callback();
  }, 1000);
}

function step2(callback) {
  setTimeout(() => {
    console.log("Step 2 complete");
    callback();
  }, 1000);
}

function step3(callback) {
  setTimeout(() => {
    console.log("Step 3 complete");
    callback();
  }, 1000);
}

// Nested callbacks (Pyramid of Doom)
step1(() => {
  step2(() => {
    step3(() => {
      console.log("✅ All steps done!");
    });
  });
});`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b>
            <br /> Step 1 complete → Step 2 complete → Step 3 complete → ✅ All
            steps done!
          </div>
        </div>

        {/* Solution */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ Solution (Using Promises)</h3>
          <p>
            Promises solve Callback Hell by flattening the chain of async
            operations. Instead of nesting functions inside functions, we can
            use <b>then()</b> and <b>catch()</b> to handle results in a cleaner
            way. This makes the flow easier to understand and maintain.
          </p>
          <pre className={styles.code}>
{`const step1 = () => new Promise(resolve =>
  setTimeout(() => resolve("Step 1 complete"), 1000)
);

const step2 = () => new Promise(resolve =>
  setTimeout(() => resolve("Step 2 complete"), 1000)
);

const step3 = () => new Promise(resolve =>
  setTimeout(() => resolve("Step 3 complete"), 1000)
);

step1()
  .then(res => { console.log(res); return step2(); })
  .then(res => { console.log(res); return step3(); })
  .then(res => { console.log(res); console.log("✅ All steps done!"); });`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b>
            <br /> Step 1 complete → Step 2 complete → Step 3 complete → ✅ All
            steps done!
          </div>
        </div>

        {/* Async/Await */}
        <div className={styles.exampleBlock}>
          <h3>3️⃣ Solution (Using Async/Await)</h3>
          <p>
            The <b>async/await</b> syntax makes asynchronous code look like
            synchronous code. It is the most readable way to handle multiple
            asynchronous tasks without nesting. This approach is widely used in
            modern JavaScript projects.
          </p>
          <pre className={styles.code}>
{`const step1 = () => new Promise(resolve =>
  setTimeout(() => resolve("Step 1 complete"), 1000)
);

const step2 = () => new Promise(resolve =>
  setTimeout(() => resolve("Step 2 complete"), 1000)
);

const step3 = () => new Promise(resolve =>
  setTimeout(() => resolve("Step 3 complete"), 1000)
);

async function runSteps() {
  console.log(await step1());
  console.log(await step2());
  console.log(await step3());
  console.log("✅ All steps done!");
}

runSteps();`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b>
            <br /> Step 1 complete → Step 2 complete → Step 3 complete → ✅ All
            steps done!
          </div>
        </div>
      </div>
    </>
  );
};

export default JsCallbackHell;
