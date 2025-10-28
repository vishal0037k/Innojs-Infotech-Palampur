import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsFunction = () => {
  return (
    <>
      <JsHeader />

      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Functions</h1>
        <p className={styles.description}>
          A <b>function</b> in JavaScript is a block of code designed to perform
          a specific task. Functions help in code reusability, modularity, and
          better organization.
        </p>

        {/* Function Syntax */}
        <h2 className={styles.subtitle}>Function Syntax</h2>
        <p className={styles.text}>
          The basic syntax of a function in JavaScript includes:
        </p>
        <ul className={styles.list}>
          <li>
            <b>function keyword:</b> Used to declare a function.
          </li>
          <li>
            <b>function name:</b> The identifier for the function.
          </li>
          <li>
            <b>parentheses ( ) :</b> Used to pass parameters (optional).
          </li>
          <li>
            <b>parameters:</b> Input values separated by commas.
          </li>
          <li>
            <b>curly braces {"{ }"}:</b> Contain the block of code to execute.
          </li>
          <li>
            <b>semicolon ;</b> Used at the end of function expressions.
          </li>
        </ul>

        <pre>{`function functionName(parameter1, parameter2) {
  // code to be executed
}`}</pre>

        {/* Function Declaration */}
        <h2 className={styles.subtitle}>1. Function Declaration</h2>
        <p className={styles.text}>
          A function declaration defines a named function. It can be called
          before or after its definition because of <b>hoisting</b>.
        </p>
        <pre>{`function greet() {
  return "Hello, World!";
}

console.log(greet()); // Output: Hello, World!`}</pre>

        {/* Function Expression */}
        <h2 className={styles.subtitle}>2. Function Expression</h2>
        <p className={styles.text}>
          A function expression is stored in a variable. Unlike declarations,
          these functions are not hoisted.
        </p>
        <pre>{`const greet = function() {
  return "Hello from function expression!";
};

console.log(greet());`}</pre>

        {/* Arrow Function */}
        <h2 className={styles.subtitle}>3. Arrow Function</h2>
        <p className={styles.text}>
          Arrow functions provide a shorter syntax for writing functions. They
          do not have their own <code>this</code> binding.
        </p>
        <pre>{`const add = (a, b) => a + b;

console.log(add(5, 3)); // Output: 8`}</pre>

        {/* Parameters and Return */}
        <h2 className={styles.subtitle}>4. Parameters & Return</h2>
        <p className={styles.text}>
          Functions can take input values called <b>parameters</b> and return
          results using the <code>return</code> statement.
        </p>
        <pre>{`function multiply(x, y) {
  return x * y;
}

let result = multiply(4, 6);
console.log(result); // Output: 24`}</pre>

        {/* Anonymous Function */}
        <h2 className={styles.subtitle}>5. Anonymous Function</h2>
        <p className={styles.text}>
          Anonymous functions do not have a name. They are often used as
          callbacks.
        </p>
        <pre>{`setTimeout(function() {
  console.log("This runs after 2 seconds");
}, 2000);`}</pre>

        {/* Self-Invoking Function */}
        <h2 className={styles.subtitle}>
          6. Immediately Invoked Function Expression (IIFE)
        </h2>
        <p className={styles.text}>
          An IIFE runs as soon as it is defined. It is wrapped in parentheses.
        </p>
        <pre>{`(function() {
  console.log("IIFE executed!");
})();`}</pre>
      </div>
    </>
  );
};

export default JsFunction;
