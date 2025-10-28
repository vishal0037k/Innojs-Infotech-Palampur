import React from "react";
import styles from "./JsMain.module.css";
import JsHeader from "./JsHeader";

const JsArrAccessModify = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Arrays – Access, Modify & CRUD Operations</h1>
        <p className={styles.description}>
          Arrays in JavaScript are dynamic containers. We can <b>access</b>,
          <b>modify</b>, and perform <b>CRUD (Create, Read, Update, Delete)</b> 
          operations easily with built-in methods.
        </p>

        {/* Accessing Elements */}
        <h2 className={styles.subtitle}>Accessing Array Elements</h2>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
console.log(fruits[0]); // Apple
console.log(fruits[fruits.length - 1]); // Mango`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Apple, Mango</p>
        </div>

        {/* Modifying Elements */}
        <h2 className={styles.subtitle}>Modifying Array Elements</h2>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
fruits[1] = "Orange";  
console.log(fruits);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> ["Apple", "Orange", "Mango"]</p>
        </div>

        {/* Access with .at() */}
        <h2 className={styles.subtitle}>Accessing with .at()</h2>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango", "Orange"];
console.log(fruits.at(1));   // Banana
console.log(fruits.at(-1));  // Orange`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Banana, Orange</p>
        </div>

        {/* CRUD OPERATIONS */}
        <h2 className={styles.subtitle}>Array CRUD Operations</h2>

        {/* Create - push, unshift */}
        <h3 className={styles.subtitle}>1. Create</h3>
        <p className={styles.text}>
          Add new elements using <code>push()</code> (end) and{" "}
          <code>unshift()</code> (start).
        </p>
        <pre className={styles.code}>
{`let fruits = ["Apple", "Banana"];
fruits.push("Mango");     // Add to end
fruits.unshift("Orange"); // Add to start
console.log(fruits);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> ["Orange", "Apple", "Banana", "Mango"]</p>
        </div>

        {/* Read */}
        <h3 className={styles.subtitle}>2. Read</h3>
        <p className={styles.text}>
          Reading elements is done using indexes <code>[]</code> or{" "}
          <code>.at()</code>.
        </p>
        <pre className={styles.code}>
{`console.log(fruits[0]); // Orange
console.log(fruits.at(-1)); // Mango`}
        </pre>

        {/* Update - splice, replace */}
        <h3 className={styles.subtitle}>3. Update</h3>
        <p className={styles.text}>
          Use <code>splice()</code> to replace or update elements.
        </p>
        <pre className={styles.code}>
{`let fruits = ["Apple", "Banana", "Mango"];
fruits.splice(1, 1, "Kiwi"); // Replace Banana with Kiwi
console.log(fruits);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> ["Apple", "Kiwi", "Mango"]</p>
        </div>

        {/* Delete - pop, shift, splice */}
        <h3 className={styles.subtitle}>4. Delete</h3>
        <p className={styles.text}>
          Remove elements using <code>pop()</code> (end),{" "}
          <code>shift()</code> (start), or <code>splice()</code> (custom).
        </p>
        <pre className={styles.code}>
{`let fruits = ["Apple", "Banana", "Mango"];
fruits.pop();   // Removes last (Mango)
fruits.shift(); // Removes first (Apple)
fruits.splice(0, 1); // Removes 1 element at index 0
console.log(fruits);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> [] (all removed step by step)</p>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Important Notes</h2>
        <ul className={styles.list}>
          <li><code>push()</code> → add to end.</li>
          <li><code>unshift()</code> → add to start.</li>
          <li><code>pop()</code> → remove last element.</li>
          <li><code>shift()</code> → remove first element.</li>
          <li><code>splice()</code> → versatile method (remove/replace/insert).</li>
          <li>Arrays are mutable: values can be directly changed.</li>
        </ul>
      </div>
    </>
  );
};

export default JsArrAccessModify;
