import React, { useState, useRef } from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsTimeEvent = () => {
  const [message, setMessage] = useState("");
  const [count, setCount] = useState(0);
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);

  // setTimeout example
  const handleTimeout = () => {
    timeoutRef.current = setTimeout(() => {
      setMessage("⏳ setTimeout executed after 2 seconds!");
    }, 2000);
  };

  const clearTimeoutExample = () => {
    clearTimeout(timeoutRef.current);
    setMessage("❌ Timeout cleared before execution.");
  };

  // setInterval example
  const startInterval = () => {
    intervalRef.current = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
  };

  const clearIntervalExample = () => {
    clearInterval(intervalRef.current);
    setMessage("🛑 Interval stopped.");
  };

  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>⏱️ JavaScript Timing Events</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 Definition</h2>
        <p className={styles.description}>
          JavaScript provides timing events to execute code after a delay or at
          repeated intervals. The main functions are <b>setTimeout</b>,{" "}
          <b>setInterval</b>, and their corresponding clearing functions{" "}
          <b>clearTimeout</b> and <b>clearInterval</b>.
        </p>

        {/* setTimeout */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ setTimeout()</h3>
          <p>
            Executes a function once after a specified delay (in milliseconds).
          </p>
          <pre className={styles.code}>
{`setTimeout(function() {
  console.log("Hello after 2 seconds");
}, 2000);`}
          </pre>
          <button onClick={handleTimeout} className={styles.block}>
            Run setTimeout ⏳
          </button>
          <div className={styles.resultBox}>
            <b>Result:</b> {message}
          </div>
        </div>

        {/* clearTimeout */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ clearTimeout()</h3>
          <p>
            Cancels a timeout that was set with <b>setTimeout</b> before it
            executes.
          </p>
          <pre className={styles.code}>
{`let timer = setTimeout(() => {
  console.log("Will not run");
}, 3000);

clearTimeout(timer);`}
          </pre>
          <button onClick={clearTimeoutExample} className={styles.block}>
            Clear Timeout ❌
          </button>
        </div>

        {/* setInterval */}
        <div className={styles.exampleBlock}>
          <h3>3️⃣ setInterval()</h3>
          <p>
            Executes a function repeatedly with a fixed time delay between each
            call.
          </p>
          <pre className={styles.code}>
{`setInterval(function() {
  console.log("Repeating every 1 second");
}, 1000);`}
          </pre>
          <button onClick={startInterval} className={styles.block}>
            Start Interval 🔁
          </button>
          <div className={styles.resultBox}>
            <b>Count:</b> {count}
          </div>
        </div>

        {/* clearInterval */}
        <div className={styles.exampleBlock}>
          <h3>4️⃣ clearInterval()</h3>
          <p>
            Cancels an interval set with <b>setInterval</b>, stopping repeated
            execution.
          </p>
          <pre className={styles.code}>
{`let counter = setInterval(() => {
  console.log("Running...");
}, 1000);

clearInterval(counter);`}
          </pre>
          <button onClick={clearIntervalExample} className={styles.block}>
            Stop Interval 🛑
          </button>
        </div>
      </div>
    </>
  );
};

export default JsTimeEvent;
