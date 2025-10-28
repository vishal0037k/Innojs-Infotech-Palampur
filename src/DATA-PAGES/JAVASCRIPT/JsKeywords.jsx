import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsKeywords = () => {
  return (
    <>
      <JsHeader />

      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Keywords: var, let, const</h1>
        <p className={styles.description}>
          In JavaScript, <b>var</b>, <b>let</b>, and <b>const</b> are used to
          declare variables. They differ in scope, re-declaration, and
          mutability.
        </p>

        {/* var */}
        <h2 className={styles.subtitle}>1. var</h2>
        <p className={styles.text}>
          <b>var</b> is the oldest way to declare variables in JavaScript. It is
          function-scoped and allows re-declaration and re-assignment. However,
          it is less preferred due to issues with block scope.
        </p>
        <pre>{`var name = "John";
var name = "Alice"; // Re-declaration allowed
console.log(name); // Output: Alice`}</pre>

        {/* let */}
        <h2 className={styles.subtitle}>2. let</h2>
        <p className={styles.text}>
          <b>let</b> was introduced in ES6. It is block-scoped and allows
          re-assignment but not re-declaration within the same scope.
        </p>
        <pre>{`let age = 25;
age = 30; // Re-assignment allowed
console.log(age); // Output: 30

// let age = 40; ❌ Error: cannot re-declare in same scope`}</pre>

        {/* const */}
        <h2 className={styles.subtitle}>3. const</h2>
        <p className={styles.text}>
          <b>const</b> is also block-scoped like <b>let</b>, but it cannot be
          re-declared or re-assigned. The value remains constant. However, for
          objects and arrays, their <b>contents</b> can still be modified.
        </p>
        <pre>{`const pi = 3.14159;
// pi = 3.14; ❌ Error: cannot re-assign

const fruits = ["Apple", "Banana"];
fruits.push("Mango"); // ✅ Allowed
console.log(fruits); // Output: ["Apple", "Banana", "Mango"]`}</pre>

        {/* Comparison Table */}
        <h2 className={styles.subtitle}>Comparison Table</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Feature</th>
              <th>var</th>
              <th>let</th>
              <th>const</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Scope</td>
              <td>Function-scoped</td>
              <td>Block-scoped</td>
              <td>Block-scoped</td>
            </tr>
            <tr>
              <td>Re-declaration</td>
              <td>Allowed</td>
              <td>Not allowed</td>
              <td>Not allowed</td>
            </tr>
            <tr>
              <td>Re-assignment</td>
              <td>Allowed</td>
              <td>Allowed</td>
              <td>Not allowed</td>
            </tr>
            <tr>
              <td>Hoisting</td>
              <td>Yes (initialized as undefined)</td>
              <td>Yes (but in Temporal Dead Zone)</td>
              <td>Yes (but in Temporal Dead Zone)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default JsKeywords;
