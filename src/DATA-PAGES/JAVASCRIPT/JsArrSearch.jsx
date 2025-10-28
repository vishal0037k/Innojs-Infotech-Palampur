import React, { useState } from "react";
import styles from "./JsMain.module.css";
import JsHeader from "./JsHeader";

const JsArrSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const fruits = ["Apple", "Banana", "Mango", "Orange", "Apple", "Grapes"];

  const filteredFruits = fruits.filter(fruit =>
    fruit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Array Search Methods</h1>
        <p className={styles.description}>
          JavaScript provides multiple methods to search, filter, and manipulate 
          arrays. These methods are powerful tools when working with lists, 
          datasets, or any collection of values. Below are the most important ones 
          with examples.
        </p>

        {/* indexOf */}
        <h2 className={styles.subtitle}>1. indexOf()</h2>
        <p className={styles.text}>
          The <code>indexOf()</code> method returns the first index of a given
          element in the array. If the element is not found, it returns -1.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango", "Apple"];
console.log(fruits.indexOf("Apple")); // 0
console.log(fruits.indexOf("Mango")); // 2
console.log(fruits.indexOf("Pineapple")); // -1`}
        </pre>

        {/* lastIndexOf */}
        <h2 className={styles.subtitle}>2. lastIndexOf()</h2>
        <p className={styles.text}>
          The <code>lastIndexOf()</code> method returns the last occurrence of
          the specified element in the array.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango", "Apple"];
console.log(fruits.lastIndexOf("Apple")); // 3`}
        </pre>

        {/* includes */}
        <h2 className={styles.subtitle}>3. includes()</h2>
        <p className={styles.text}>
          The <code>includes()</code> method checks if an element exists in the
          array. It returns <code>true</code> or <code>false</code>.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
console.log(fruits.includes("Banana")); // true
console.log(fruits.includes("Grapes")); // false`}
        </pre>

        {/* find */}
        <h2 className={styles.subtitle}>4. find()</h2>
        <p className={styles.text}>
          The <code>find()</code> method returns the first element that matches
          the condition provided in the callback function.
        </p>
        <pre className={styles.code}>
{`const numbers = [10, 20, 30, 40];
const result = numbers.find(num => num > 25);
console.log(result); // 30`}
        </pre>

        {/* findIndex */}
        <h2 className={styles.subtitle}>5. findIndex()</h2>
        <p className={styles.text}>
          The <code>findIndex()</code> method returns the index of the first
          element that matches the condition. If no element is found, it returns
          -1.
        </p>
        <pre className={styles.code}>
{`const numbers = [10, 20, 30, 40];
const index = numbers.findIndex(num => num > 25);
console.log(index); // 2`}
        </pre>

        {/* filter */}
        <h2 className={styles.subtitle}>6. filter()</h2>
        <p className={styles.text}>
          The <code>filter()</code> method returns a new array with all elements
          that pass the test implemented by the callback function.
        </p>
        <pre className={styles.code}>
{`const numbers = [5, 10, 15, 20];
const result = numbers.filter(num => num > 10);
console.log(result); // [15, 20]`}
        </pre>

        {/* Example: Search Bar */}
        <h2 className={styles.subtitle}>7. Example: Search Fruits</h2>
        <input
          type="text"
          placeholder="Search fruits..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.inputBox}
        />
        <ul className={styles.listBox}>
          {filteredFruits.length > 0 ? (
            filteredFruits.map((fruit, index) => <li key={index}>{fruit}</li>)
          ) : (
            <li>No match found</li>
          )}
        </ul>

        {/* unique values */}
        <h2 className={styles.subtitle}>8. Unique Values</h2>
        <p className={styles.text}>
          You can remove duplicate values from an array using{" "}
          <code>Set</code>.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Apple", "Mango"];
const uniqueFruits = [...new Set(fruits)];
console.log(uniqueFruits); // ["Apple", "Banana", "Mango"]`}
        </pre>

        {/* sort with 1,-1 */}
        <h2 className={styles.subtitle}>9. sort()</h2>
        <p className={styles.text}>
          The <code>sort()</code> method sorts arrays alphabetically by default.
          For numbers or custom sorting, you can use a comparison function that
          returns <code>1</code>, <code>-1</code>, or <code>0</code>.
        </p>
        <pre className={styles.code}>
{`const numbers = [5, 2, 10, 1];
numbers.sort((a, b) => a - b); 
console.log(numbers); // [1, 2, 5, 10]  (ascending)

numbers.sort((a, b) => b - a); 
console.log(numbers); // [10, 5, 2, 1] (descending)`}
        </pre>

        {/* reduce */}
        <h2 className={styles.subtitle}>10. reduce()</h2>
        <p className={styles.text}>
          The <code>reduce()</code> method executes a reducer function on each 
          element of the array, resulting in a single output value. 
          It is commonly used for summing numbers, finding averages, or flattening arrays.
        </p>
        <pre className={styles.code}>
{`const numbers = [10, 20, 30, 40];
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 100

// With strings
const words = ["Hello", "World"];
const sentence = words.reduce((acc, curr) => acc + " " + curr);
console.log(sentence); // "Hello World"`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 100 and "Hello World"</p>
        </div>
      </div>
    </>
  );
};

export default JsArrSearch;
