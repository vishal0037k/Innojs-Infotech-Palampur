import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsDatatypes = () => {
  return (
    <>
      <JsHeader />

      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Data Types</h1>
        <p className={styles.description}>
          In JavaScript, data types define the kind of data that can be stored
          and manipulated within a program. Data types are categorized into{" "}
          <b>Primitive</b> and <b>Non-Primitive (Reference)</b> types.
        </p>

        {/* Primitive Data Types */}
        <h2 className={styles.subtitle}>1. Primitive Data Types</h2>
        <p className={styles.text}>
          Primitive data types are the most basic data types in JavaScript.
          They store single values and are immutable (cannot be changed).
        </p>

        <ul className={styles.list}>
          <li>
            <b>Number:</b> Represents numeric values.
            <pre>{`let age = 25;
let price = 99.99;`}</pre>
          </li>
          <li>
            <b>String:</b> Represents textual data enclosed in quotes.
            <pre>{`let name = "John";
let message = 'Hello World';`}</pre>
          </li>
          <li>
            <b>Boolean:</b> Represents logical values <code>true</code> or{" "}
            <code>false</code>.
            <pre>{`let isOnline = true;
let isAdmin = false;`}</pre>
          </li>
          <li>
            <b>Undefined:</b> A variable declared but not assigned a value.
            <pre>{`let data;
console.log(data); // undefined`}</pre>
          </li>
          <li>
            <b>Null:</b> Represents an intentional empty or "nothing" value.
            <pre>{`let car = null;`}</pre>
          </li>
          <li>
            <b>Symbol:</b> Used for creating unique identifiers.
            <pre>{`let id = Symbol("uniqueID");`}</pre>
          </li>
          <li>
            <b>BigInt:</b> Used to represent very large integers.
            <pre>{`let bigNumber = 123456789012345678901234567890n;`}</pre>
          </li>
        </ul>

        {/* Non-Primitive Data Types */}
        <h2 className={styles.subtitle}>2. Non-Primitive (Reference) Data Types</h2>
        <p className={styles.text}>
          Non-primitive types can hold multiple values and are mutable (can be
          changed). They are stored and accessed by reference.
        </p>

        <ul className={styles.list}>
          <li>
            <b>Object:</b> A collection of key-value pairs.
            <pre>{`let person = { 
  name: "Alice", 
  age: 30, 
  isStudent: false 
};`}</pre>
          </li>
          <li>
            <b>Array:</b> An ordered list of values.
            <pre>{`let fruits = ["Apple", "Banana", "Mango"];`}</pre>
          </li>
          <li>
            <b>Function:</b> A block of code designed to perform a task.
            <pre>{`function greet() {
  return "Hello, World!";
}`}</pre>
          </li>
          <li>
            <b>Date:</b> Used to work with dates and times.
            <pre>{`let today = new Date();`}</pre>
          </li>
        </ul>

        {/* Checking Data Type */}
        <h2 className={styles.subtitle}>3. Checking Data Type</h2>
        <p className={styles.text}>
          To check the type of any value or variable, JavaScript provides the{" "}
          <code>typeof</code> operator. It returns a string describing the data
          type.
        </p>
        <div className={styles.exampleBlock}>
          <h3>Example</h3>
          <pre>{`console.log(typeof 123);       // "number"
console.log(typeof "Hello");   // "string"
console.log(typeof true);      // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null);      // "object"  (special case in JS)
console.log(typeof {});        // "object"
console.log(typeof []);        // "object"
console.log(typeof function(){}); // "function"`}</pre>
        </div>
      </div>
    </>
  );
};

export default JsDatatypes;
