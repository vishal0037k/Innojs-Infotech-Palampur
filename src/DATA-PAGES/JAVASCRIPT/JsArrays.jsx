import React from "react";
import styles from "./JsMain.module.css";
import JsHeader from "./JsHeader";

const JsArrays = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Arrays</h1>
        <p className={styles.description}>
          An <b>Array</b> in JavaScript is a special variable that can hold
          multiple values under a single name. It is a container for storing
          collections of data, usually of the same type, but JavaScript arrays
          can hold mixed data types too.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Syntax</h2>
        <pre className={styles.code}>
{`// Using array literal
let arr = [item1, item2, item3];

// Using new Array() constructor
let arr2 = new Array(item1, item2, item3);`}
        </pre>

        {/* Array Literal vs Constructor */}
        <h2 className={styles.subtitle}>Array Literal vs Constructor</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Array Literal</th>
              <th>Array Constructor</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>let fruits = ["Apple", "Banana"];</td>
              <td>let fruits = new Array("Apple", "Banana");</td>
            </tr>
            <tr>
              <td>Preferred way of creating arrays</td>
              <td>Less common, sometimes confusing</td>
            </tr>
            <tr>
              <td>Simple, readable syntax</td>
              <td>Can create empty arrays with size only (e.g., new Array(5))</td>
            </tr>
          </tbody>
        </table>

        {/* Example Result */}
        <h2 className={styles.subtitle}>Example & Result</h2>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
console.log(fruits);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> ["Apple", "Banana", "Mango"]</p>
        </div>

        {/* Indexing */}
        <h2 className={styles.subtitle}>Array Indexing</h2>
        <p className={styles.text}>
          Arrays are zero-indexed in JavaScript. This means the first element is
          accessed with index <code>0</code>. The reason indexing starts from{" "}
          <code>0</code> is because it corresponds to the memory offset position
          of the first element in low-level languages like C, which influenced
          JavaScript’s design.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
console.log(fruits[0]); // Apple
console.log(fruits[1]); // Banana
console.log(fruits[2]); // Mango`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Apple, Banana, Mango</p>
        </div>

        {/* Example: Fruits with Index */}
        <h2 className={styles.subtitle}>Example: Fruits with Index</h2>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango", "Orange"];
fruits.forEach((fruit, index) => {
  console.log(index + " → " + fruit);
});`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b></p>
          <ul>
            <li>0 → Apple</li>
            <li>1 → Banana</li>
            <li>2 → Mango</li>
            <li>3 → Orange</li>
          </ul>
        </div>

        {/* .at() Keyword */}
        <h2 className={styles.subtitle}>Using .at() Method</h2>
        <p className={styles.text}>
          The <code>.at()</code> method was introduced in ES2022. It allows
          positive and negative indexing. Negative indexes count from the end.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango", "Orange"];
console.log(fruits.at(1));  // Banana
console.log(fruits.at(-1)); // Orange`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Banana, Orange</p>
        </div>

        {/* Empty Array */}
        <h2 className={styles.subtitle}>Empty Arrays</h2>
        <p className={styles.text}>
          An empty array can be created using <code>[]</code> or{" "}
          <code>new Array()</code>. It has no elements until values are added.
        </p>
        <pre className={styles.code}>
{`let arr1 = [];
let arr2 = new Array();

console.log(arr1.length); // 0
console.log(arr2.length); // 0`}
        </pre>

        {/* Array-like Objects */}
        <h2 className={styles.subtitle}>Array-like Objects</h2>
        <p className={styles.text}>
          Array-like objects look like arrays but do not have all array methods.
          For example, <code>arguments</code> inside functions and{" "}
          <code>NodeList</code> in the DOM are array-like. You can convert them
          into arrays using <code>Array.from()</code>.
        </p>
        <pre className={styles.code}>
{`function demo(a, b, c) {
  console.log(arguments); // Array-like
  const arr = Array.from(arguments);
  console.log(arr); // Real Array
}
demo(1, 2, 3);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> [1, 2, 3]</p>
        </div>
      </div>
    </>
  );
};

export default JsArrays;
