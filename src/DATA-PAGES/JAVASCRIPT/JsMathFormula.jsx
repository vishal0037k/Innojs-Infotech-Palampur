import React from "react";
import JsHeader from "./JsHeader"; 
import styles from "./JsMain.module.css";

const JsMathFormula = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>🧮 JavaScript Math Formulas</h1>

        {/* Introduction */}
        <p className={styles.description}>
          JavaScript provides a built-in <b>Math</b> object with properties and
          methods for mathematical operations. Below are the most commonly used
          formulas with examples and results.
        </p>

        {/* Math.max */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Math.max()</h3>
          <p>
            Returns the <b>largest</b> number from the given arguments.
          </p>
          <pre className={styles.code}>
{`Math.max(10, 20, 5);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 20
          </div>
        </div>

        {/* Math.min */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ Math.min()</h3>
          <p>
            Returns the <b>smallest</b> number from the given arguments.
          </p>
          <pre className={styles.code}>
{`Math.min(10, 20, 5);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 5
          </div>
        </div>

        {/* Math.round */}
        <div className={styles.exampleBlock}>
          <h3>3️⃣ Math.round()</h3>
          <p>
            Rounds a number to the <b>nearest integer</b>.
          </p>
          <pre className={styles.code}>
{`Math.round(4.6); 
Math.round(4.4);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 5 and 4
          </div>
        </div>

        {/* Math.floor */}
        <div className={styles.exampleBlock}>
          <h3>4️⃣ Math.floor()</h3>
          <p>
            Rounds a number <b>downward</b> to the nearest integer.
          </p>
          <pre className={styles.code}>
{`Math.floor(4.9);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 4
          </div>
        </div>

        {/* Math.ceil */}
        <div className={styles.exampleBlock}>
          <h3>5️⃣ Math.ceil()</h3>
          <p>
            Rounds a number <b>upward</b> to the nearest integer.
          </p>
          <pre className={styles.code}>
{`Math.ceil(4.1);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 5
          </div>
        </div>

        {/* Math.sqrt */}
        <div className={styles.exampleBlock}>
          <h3>6️⃣ Math.sqrt()</h3>
          <p>
            Returns the <b>square root</b> of a number.
          </p>
          <pre className={styles.code}>
{`Math.sqrt(25);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 5
          </div>
        </div>

        {/* Math.pow */}
        <div className={styles.exampleBlock}>
          <h3>7️⃣ Math.pow()</h3>
          <p>
            Returns the value of a number raised to a <b>power</b>.
          </p>
          <pre className={styles.code}>
{`Math.pow(2, 3);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 8
          </div>
        </div>

        {/* Math.abs */}
        <div className={styles.exampleBlock}>
          <h3>8️⃣ Math.abs()</h3>
          <p>
            Returns the <b>absolute value</b> (positive value) of a number.
          </p>
          <pre className={styles.code}>
{`Math.abs(-10);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 10
          </div>
        </div>

        {/* Math.random */}
        <div className={styles.exampleBlock}>
          <h3>9️⃣ Math.random()</h3>
          <p>
            Returns a <b>random number</b> between 0 (inclusive) and 1
            (exclusive).
          </p>
          <pre className={styles.code}>
{`Math.random();`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> A random value like 0.5342
          </div>
        </div>

        {/* Math.trunc */}
        <div className={styles.exampleBlock}>
          <h3>🔟 Math.trunc()</h3>
          <p>
            Removes the <b>decimal part</b> and returns only the integer part.
          </p>
          <pre className={styles.code}>
{`Math.trunc(4.9);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 4
          </div>
        </div>
      </div>
    </>
  );
};

export default JsMathFormula;
