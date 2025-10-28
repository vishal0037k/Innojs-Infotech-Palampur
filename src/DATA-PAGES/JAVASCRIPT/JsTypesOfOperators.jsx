import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsTypesOfOperators = () => {
  return (
    <>
      <JsHeader />

      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Types of Operators</h1>
        <p className={styles.description}>
          Operators are special symbols used to perform operations on values and
          variables. JavaScript provides different types of operators to handle
          assignments, arithmetic, comparisons, logical conditions, strings, and
          more.
        </p>

        {/* Assignment Operator */}
        <h2 className={styles.subtitle}>1. Assignment Operator (=)</h2>
        <p className={styles.text}>
          The assignment operator is used to assign a value to a variable. It
          stores the value on the right-hand side into the variable on the
          left-hand side. Variations like <code>+=</code>, <code>-=</code>,
          <code>*=</code>, and <code>/=</code> update the variable in place.
        </p>
        <pre>{`let x = 10;
x += 5; // x = x + 5 → 15`}</pre>

        {/* Arithmetic Operator */}
        <h2 className={styles.subtitle}>2. Arithmetic Operators</h2>
        <p className={styles.text}>
          Arithmetic operators are used to perform basic mathematical
          calculations. They include <code>+</code> (addition), <code>-</code>{" "}
          (subtraction), <code>*</code> (multiplication), <code>/</code>{" "}
          (division), and <code>%</code> (modulus). They always return a number.
        </p>
        <pre>{`let a = 10, b = 3;
console.log(a + b); // 13
console.log(a % b); // 1`}</pre>

        {/* Comparison Operator */}
        <h2 className={styles.subtitle}>3. Comparison Operators</h2>
        <p className={styles.text}>
          Comparison operators compare two values and return a boolean (
          <code>true</code> or <code>false</code>). Common operators include{" "}
          <code>==</code> (equal to), <code>===</code> (strict equal),
          <code>!=</code> (not equal), <code>&gt;</code> (greater), and{" "}
          <code>&lt;</code> (less).
        </p>
        <pre>{`let x = 5, y = "5";
console.log(x == y);  // true (value only)
console.log(x === y); // false (value + type)`}</pre>

        {/* Logical Operator */}
        <h2 className={styles.subtitle}>4. Logical Operators</h2>
        <p className={styles.text}>
          Logical operators are used to combine or invert conditions. They
          include <code>&&</code> (AND), <code>||</code> (OR), and{" "}
          <code>!</code> (NOT). They are often used in decision making and
          conditional statements.
        </p>
        <pre>{`let age = 20;
console.log(age > 18 && age < 30); // true`}</pre>

        {/* String Operator */}
        <h2 className={styles.subtitle}>5. String Operator (+)</h2>
        <p className={styles.text}>
          The <code>+</code> operator can also be used to concatenate (join)
          strings together. This allows combining multiple strings into one
          message or variable.
        </p>
        <pre>{`let first = "Hello";
let second = "World";
console.log(first + " " + second); // "Hello World"`}</pre>

        {/* Unary Operator */}
        <h2 className={styles.subtitle}>6. Unary Operators</h2>
        <p className={styles.text}>
          Unary operators work with a single operand. Examples include{" "}
          <code>++</code> (increment), <code>--</code> (decrement), and{" "}
          <code>typeof</code> (to check datatype). They simplify short updates
          or type checking.
        </p>
        <pre>{`let num = 5;
num++;
console.log(num); // 6`}</pre>

        {/* Ternary Operator */}
        <h2 className={styles.subtitle}>
          7. Ternary (Conditional) Operator (? :)
        </h2>
        <p className={styles.text}>
          The ternary operator is a shorthand for <code>if...else</code>. It
          takes three operands: a condition, a value if true, and a value if
          false. It helps make quick decisions in one line.
        </p>
        <pre>{`let age = 18;
let result = (age >= 18) ? "Adult" : "Minor";
console.log(result); // "Adult"`}</pre>

        {/* typeof Operator */}
        <h2 className={styles.subtitle}>8. typeof Operator</h2>
        <p className={styles.text}>
          The <code>typeof</code> operator returns the datatype of a variable or
          value. It is useful when checking whether a variable holds a string,
          number, object, or other datatype.
        </p>
        <pre>{`console.log(typeof 123);       // "number"
console.log(typeof "Hello");  // "string"
console.log(typeof true);     // "boolean"
console.log(typeof {});       // "object"`}</pre>
      </div>
    </>
  );
};

export default JsTypesOfOperators;
