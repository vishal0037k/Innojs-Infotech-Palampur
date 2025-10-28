import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsValuesVariables = () => {
  return (
    <>
      <JsHeader />

      <div className={styles.introMain}>
        {/* Title */}
        <h1 className={styles.title}>JavaScript Values & Variables</h1>

        {/* Definition */}
        <p className={styles.description}>
          Variables are containers for storing data values in JavaScript. They
          allow us to store information that can be referenced and manipulated
          in a program. A variable acts like a name for a value.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Syntax</h2>
        <pre>
{`let variableName = value;
var oldVariable = value;
const constantName = value;`}
        </pre>

        {/* Variable Key & Value */}
        <h2 className={styles.subtitle}>Variable Key & Value</h2>
        <p className={styles.text}>
          A variable has two parts:
        </p>
        <ul className={styles.list}>
          <li><b>Key (Name):</b> The identifier used to access the variable.</li>
          <li><b>Value:</b> The data or information stored in the variable.</li>
        </ul>
        <pre>
{`let age = 25;
// Here: "age" is the key (name) and "25" is the value`}
        </pre>

        {/* Camel Casing */}
        <h2 className={styles.subtitle}>CamelCasing</h2>
        <p className={styles.text}>
          In JavaScript, camelCase is a naming convention where the first word
          is lowercase and each subsequent word starts with an uppercase letter.
        </p>
        <pre>
{`let myName = "John";
let totalAmount = 500;`}
        </pre>

        {/* Table for word casing rules */}
        <h2 className={styles.subtitle}>Variable Naming Rules</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Rule</th>
              <th>Allowed?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>camelCasing (second word capital)</td>
              <td>✔</td>
            </tr>
            <tr>
              <td>Underscore (_) </td>
              <td>✔</td>
            </tr>
            <tr>
              <td>Space in variable name</td>
              <td>✘</td>
            </tr>
            <tr>
              <td>Special Symbols (@, #, %, etc.)</td>
              <td>✘</td>
            </tr>
            <tr>
              <td>Start with Numbers</td>
              <td>✘</td>
            </tr>
          </tbody>
        </table>

        {/* Comments in JS */}
        <h2 className={styles.subtitle}>How to Comment Code in JavaScript</h2>
        <p className={styles.text}>
          Comments are ignored by JavaScript and are used to explain code:
        </p>
        <pre>
{`// Single-line comment

/*
   Multi-line 
   comment
*/`}
        </pre>
      </div>
    </>
  );
};

export default JsValuesVariables;
