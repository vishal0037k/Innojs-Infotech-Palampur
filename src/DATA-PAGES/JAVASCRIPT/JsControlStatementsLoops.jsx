import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsControlStatementsLoops = () => {
  return (
    <>
      <JsHeader />

      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Control Statements & Loops</h1>
        <p className={styles.description}>
          Control statements and loops help in making decisions and executing a
          block of code multiple times. They are essential for controlling the
          flow of a program.
        </p>

        {/* if-else */}
        <h2 className={styles.subtitle}>1. if - else</h2>
        <p className={styles.text}>
          The <code>if</code> statement executes a block of code if a condition
          is true. You can add <code>else if</code> for multiple conditions and{" "}
          <code>else</code> for the default case.
        </p>
        <pre>{`let age = 18;

if (age < 13) {
  console.log("Child");
} else if (age < 20) {
  console.log("Teenager");
} else {
  console.log("Adult");
}`}</pre>

        {/* Switch */}
        <h2 className={styles.subtitle}>2. Switch Statement</h2>
        <p className={styles.text}>
          The <code>switch</code> statement is used when you want to execute one
          block of code from multiple choices.
        </p>
        <pre>{`let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of the week");
    break;
  case "Friday":
    console.log("End of the week");
    break;
  default:
    console.log("Midweek");
}`}</pre>

        {/* While Loop */}
        <h2 className={styles.subtitle}>3. While Loop</h2>
        <p className={styles.text}>
          The <code>while</code> loop keeps running as long as the condition is
          true.
        </p>
        <pre>{`let i = 1;
while (i <= 5) {
  console.log(i);
  i++;
}`}</pre>

        {/* Do While Loop */}
        <h2 className={styles.subtitle}>4. Do...While Loop</h2>
        <p className={styles.text}>
          The <code>do...while</code> loop runs the code block at least once,
          and then repeats as long as the condition is true.
        </p>
        <pre>{`let j = 1;
do {
  console.log(j);
  j++;
} while (j <= 5);`}</pre>

        {/* For Loop */}
        <h2 className={styles.subtitle}>5. For Loop</h2>
        <p className={styles.text}>
          The <code>for</code> loop is commonly used when the number of
          iterations is known.
        </p>
        <pre>{`for (let k = 1; k <= 5; k++) {
  console.log(k);
}`}</pre>

        {/* For...in Loop */}
        <h2 className={styles.subtitle}>6. For...in Loop</h2>
        <p className={styles.text}>
          The <code>for...in</code> loop iterates over the keys of an object.
        </p>
        <pre>{`let person = {name: "Alice", age: 25, city: "London"};

for (let key in person) {
  console.log(key + ": " + person[key]);
}`}</pre>

        {/* For...of Loop */}
        <h2 className={styles.subtitle}>7. For...of Loop</h2>
        <p className={styles.text}>
          The <code>for...of</code> loop iterates over the values of an
          iterable object like arrays or strings.
        </p>
        <pre>{`let fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
  console.log(fruit);
}`}</pre>
      </div>
    </>
  );
};

export default JsControlStatementsLoops;
