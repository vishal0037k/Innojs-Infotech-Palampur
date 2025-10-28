import React from "react";
import styles from "./JsMain.module.css";
import JsHeader from "./JsHeader";

const JsBom = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript BOM (Browser Object Model)</h1>
        <p className={styles.description}>
          The Browser Object Model (BOM) allows JavaScript to interact with the
          browser outside of the webpage’s content. It mainly represents the
          browser window and provides objects such as <code>window</code>,{" "}
          <code>navigator</code>, <code>history</code>, <code>location</code>,
          and <code>screen</code>.
        </p>

        {/* Window Object */}
        <h2 className={styles.subtitle}>1. Window Object</h2>
        <p className={styles.text}>
          The <code>window</code> object is the global object in the browser.
          Every global variable or function becomes a property of{" "}
          <code>window</code>.
        </p>
        <pre className={styles.code}>
{`console.log(window.innerHeight); // Height of window
console.log(window.innerWidth);  // Width of window
console.log(window.location.href); // Current page URL`}
        </pre>

        {/* Alert */}
        <h2 className={styles.subtitle}>2. alert()</h2>
        <p className={styles.text}>
          Displays a simple popup message. It is often used for notifications or
          debugging.
        </p>
        <pre className={styles.code}>
{`alert("Welcome to JavaScript BOM!");`}
        </pre>

        {/* Prompt */}
        <h2 className={styles.subtitle}>3. prompt()</h2>
        <p className={styles.text}>
          The <code>prompt()</code> method asks the user for input and returns
          it as a string.
        </p>
        <pre className={styles.code}>
{`let name = prompt("Enter your name:");
alert("Hello " + name);`}
        </pre>

        {/* Confirm */}
        <h2 className={styles.subtitle}>4. confirm()</h2>
        <p className={styles.text}>
          The <code>confirm()</code> method displays a dialog with "OK" and
          "Cancel". It returns <code>true</code> if OK is pressed, otherwise{" "}
          <code>false</code>.
        </p>
        <pre className={styles.code}>
{`let result = confirm("Are you sure?");
console.log(result); // true or false`}
        </pre>

        {/* Console */}
        <h2 className={styles.subtitle}>5. Console Object</h2>
        <p className={styles.text}>
          The <code>console</code> object provides methods for debugging.
        </p>
        <pre className={styles.code}>
{`console.log("Normal log");
console.warn("Warning message");
console.error("Error message");
console.table({name: "Alice", age: 22});
console.time("Timer");
// Some code here
console.timeEnd("Timer");`}
        </pre>

        {/* BOM Objects */}
        <h2 className={styles.subtitle}>6. Other Useful BOM Objects</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Object</th>
              <th>Description</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>navigator</code></td>
              <td>Gives browser and device info</td>
              <td>{"navigator.userAgent"}</td>
            </tr>
            <tr>
              <td><code>location</code></td>
              <td>Represents current page URL</td>
              <td>{"location.href"}</td>
            </tr>
            <tr>
              <td><code>history</code></td>
              <td>Browser history navigation</td>
              <td>{"history.back(), history.forward()"}</td>
            </tr>
            <tr>
              <td><code>screen</code></td>
              <td>Gives screen size and color depth</td>
              <td>{"screen.width, screen.height"}</td>
            </tr>
          </tbody>
        </table>

        {/* Array Destructuring */}
        <h2 className={styles.subtitle}>7. Array Destructuring</h2>
        <p className={styles.text}>
          Array destructuring is a convenient way to extract values from arrays
          into variables. Introduced in ES6, it makes code cleaner and more
          readable.
        </p>

        {/* Syntax */}
        <h3 className={styles.smallSubtitle}>Syntax</h3>
        <pre className={styles.code}>
{`let [var1, var2, var3] = array;`}
        </pre>

        {/* Example 1 */}
        <h3 className={styles.smallSubtitle}>Example 1: Basic Destructuring</h3>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
const [first, second, third] = fruits;
console.log(first, second, third);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Apple Banana Mango</p>
        </div>

        {/* Example 2 */}
        <h3 className={styles.smallSubtitle}>Example 2: Skipping Items</h3>
        <pre className={styles.code}>
{`const numbers = [10, 20, 30, 40];
const [x, , y] = numbers;
console.log(x, y);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 10 30</p>
        </div>

        {/* Example 3 */}
        <h3 className={styles.smallSubtitle}>Example 3: Default Values</h3>
        <pre className={styles.code}>
{`const colors = ["Red"];
const [c1, c2 = "Blue"] = colors;
console.log(c1, c2);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Red Blue</p>
        </div>

        {/* Example 4 */}
        <h3 className={styles.smallSubtitle}>Example 4: Swapping Variables</h3>
        <pre className={styles.code}>
{`let a = 5, b = 10;
[a, b] = [b, a];
console.log(a, b);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 10 5</p>
        </div>

        {/* Example 5 */}
        <h3 className={styles.smallSubtitle}>Example 5: Nested Arrays</h3>
        <pre className={styles.code}>
{`const nested = [1, [2, 3], 4];
const [one, [two, three], four] = nested;
console.log(one, two, three, four);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 1 2 3 4</p>
        </div>

        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          The BOM provides a way for JavaScript to control the browser. The{" "}
          <code>window</code> object is the root of BOM, and commonly used
          methods are <code>alert()</code>, <code>prompt()</code>,{" "}
          <code>confirm()</code>, and <code>console</code>. Other BOM objects
          like <code>navigator</code>, <code>location</code>,{" "}
          <code>history</code>, and <code>screen</code> give us access to useful
          browser information.  
          Additionally, modern ES6 features like{" "}
          <b>array destructuring</b> make it easier to work with arrays and
          assign values to variables quickly.
        </p>
      </div>
    </>
  );
};

export default JsBom;
