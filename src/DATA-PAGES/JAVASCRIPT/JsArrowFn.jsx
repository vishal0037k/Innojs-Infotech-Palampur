import React from "react";
import styles from "./JsMain.module.css";
import JsHeader from "./JsHeader";

const JsArrowFn = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Arrow Functions</h1>
        <p className={styles.description}>
          Arrow functions, introduced in ES6, provide a shorter and cleaner way
          to write functions in JavaScript. They are especially useful when
          working with callbacks or functional programming methods like{" "}
          <code>map()</code>, <code>filter()</code>, and <code>reduce()</code>.
          Unlike regular functions, arrow functions do not have their own{" "}
          <code>this</code> binding, making them behave differently in certain
          contexts such as object methods or constructors.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Syntax</h2>
        <pre className={styles.code}>
          {`() => expression
(param1, param2) => { 
  // code block 
}
`}
        </pre>

        {/* Function Name */}
        <h2 className={styles.subtitle}>1. Function Name</h2>
        <p className={styles.text}>
          Arrow functions are usually anonymous, meaning they don’t have a
          specific name. However, when assigned to a variable, that variable acts
          as the function name.
        </p>
        <pre className={styles.code}>
          {`const greet = () => "Hello!";
console.log(greet());`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Hello!</p>
        </div>

        {/* Parameters */}
        <h2 className={styles.subtitle}>2. Parameters</h2>
        <p className={styles.text}>
          Arrow functions can take parameters just like normal functions. If
          there is only one parameter, parentheses are optional. For multiple
          parameters, parentheses are required.
        </p>
        <pre className={styles.code}>
          {`const square = num => num * num;
const add = (a, b) => a + b;

console.log(square(5));
console.log(add(3, 7));`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 25 and 10</p>
        </div>

        {/* Default Parameters */}
        <h2 className={styles.subtitle}>3. Default Parameters</h2>
        <p className={styles.text}>
          Arrow functions can also have default parameter values. If a value is
          not provided during the function call, the default value is used.
        </p>
        <pre className={styles.code}>
          {`const multiply = (a, b = 2) => a * b;

console.log(multiply(5));
console.log(multiply(5, 3));`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 10 and 15</p>
        </div>

        {/* Return */}
        <h2 className={styles.subtitle}>4. Return Statement</h2>
        <p className={styles.text}>
          If the function body contains a single expression, arrow functions
          return the result automatically without needing the <code>return</code>{" "}
          keyword. For multi-line functions, the <code>return</code> keyword must
          be explicitly used.
        </p>
        <pre className={styles.code}>
          {`const double = n => n * 2;
const fullName = (first, last) => {
  return first + " " + last;
};

console.log(double(6));
console.log(fullName("John", "Doe"));`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 12 and John Doe</p>
        </div>

        {/* Function Call */}
        <h2 className={styles.subtitle}>5. Calling the Function</h2>
        <p className={styles.text}>
          Arrow functions are called the same way as regular functions by using
          parentheses. They can be used for simple operations, as callbacks, or
          for functional programming methods like <code>map()</code>,{" "}
          <code>filter()</code>, and <code>reduce()</code>.
        </p>
        <pre className={styles.code}>
          {`const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);
const doubled = numbers.map(num => num * 2);

console.log(evenNumbers);
console.log(doubled);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> [2, 4] and [2, 4, 6, 8, 10]</p>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Important Notes</h2>
        <ul className={styles.list}>
          <li>Arrow functions do not have their own <code>this</code> context.</li>
          <li>They are not suitable for object methods that use <code>this</code>.</li>
          <li>They cannot be used as constructors with <code>new</code>.</li>
        </ul>
      </div>
    </>
  );
};

export default JsArrowFn;
