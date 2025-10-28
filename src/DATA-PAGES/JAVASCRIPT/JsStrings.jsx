import React from "react";
import styles from "./JsMain.module.css";
import JsHeader from "./JsHeader";

const JsStrings = () => {
  // Helper for reverse and palindrome
  const reverseString = (str) => str.split("").reverse().join("");
  const isPalindrome = (str) =>
    str.toLowerCase() === str.toLowerCase().split("").reverse().join("");

  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Strings</h1>
        <p className={styles.description}>
          In JavaScript, a string is a sequence of characters used to represent
          text. Strings can be created using single quotes (<code>' '</code>),
          double quotes (<code>" "</code>), or backticks (<code>` `</code>) for
          template literals. JavaScript provides many built-in methods to work
          with strings efficiently.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>String Syntax</h2>
        <pre className={styles.code}>
{`let str1 = "Hello";
let str2 = 'World';
let str3 = \`Hello, \${str2}\`;  // Template literal`}
        </pre>

        {/* Adding Strings */}
        <h2 className={styles.subtitle}>1. Adding (Concatenating) Strings</h2>
        <p className={styles.text}>
          Strings can be joined using the <code>+</code> operator or{" "}
          <code>concat()</code> method.
        </p>
        <pre className={styles.code}>
{`let first = "Hello";
let second = "World";
console.log(first + " " + second); // Hello World
console.log(first.concat(" ", second)); // Hello World`}
        </pre>

        {/* split */}
        <h2 className={styles.subtitle}>2. split()</h2>
        <p className={styles.text}>
          The <code>split()</code> method splits a string into an array based on
          a specified separator.
        </p>
        <pre className={styles.code}>
{`let text = "apple,banana,mango";
let arr = text.split(",");
console.log(arr); // ["apple", "banana", "mango"]`}
        </pre>

        {/* Reverse String */}
        <h2 className={styles.subtitle}>3. Reverse a String</h2>
        <p className={styles.text}>
          JavaScript does not have a direct <code>reverse()</code> method for
          strings, but you can convert it to an array and then reverse.
        </p>
        <pre className={styles.code}>
{`let str = "JavaScript";
let reversed = str.split("").reverse().join("");
console.log(reversed); // tpircSavaJ`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> {reverseString("JavaScript")}</p>
        </div>

        {/* Palindrome */}
        <h2 className={styles.subtitle}>4. Palindrome Check</h2>
        <p className={styles.text}>
          A palindrome is a string that reads the same backward as forward, e.g.,
          "madam" or "racecar".
        </p>
        <pre className={styles.code}>
{`function isPalindrome(str) {
  let cleaned = str.toLowerCase();
  return cleaned === cleaned.split("").reverse().join("");
}
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>"madam"</b> → {isPalindrome("madam") ? "Palindrome ✅" : "Not a Palindrome ❌"}</p>
          <p><b>"hello"</b> → {isPalindrome("hello") ? "Palindrome ✅" : "Not a Palindrome ❌"}</p>
        </div>

        {/* Useful String Methods */}
        <h2 className={styles.subtitle}>5. Common String Methods</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Method</th>
              <th>Description</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>length</code></td>
              <td>Returns length of string</td>
              <td>{"'Hello'.length → 5"}</td>
            </tr>
            <tr>
              <td><code>toUpperCase()</code></td>
              <td>Converts to uppercase</td>
              <td>{"'hello'.toUpperCase() → 'HELLO'"}</td>
            </tr>
            <tr>
              <td><code>toLowerCase()</code></td>
              <td>Converts to lowercase</td>
              <td>{"'HELLO'.toLowerCase() → 'hello'"}</td>
            </tr>
            <tr>
              <td><code>charAt()</code></td>
              <td>Returns character at index</td>
              <td>{"'Hello'.charAt(1) → 'e'"}</td>
            </tr>
            <tr>
              <td><code>indexOf()</code></td>
              <td>Finds index of substring</td>
              <td>{"'Hello'.indexOf('l') → 2"}</td>
            </tr>
            <tr>
              <td><code>slice()</code></td>
              <td>Extracts part of string</td>
              <td>{"'JavaScript'.slice(0,4) → 'Java'"}</td>
            </tr>
            <tr>
              <td><code>trim()</code></td>
              <td>Removes whitespace</td>
              <td>{"'  Hi  '.trim() → 'Hi'"}</td>
            </tr>
            <tr>
              <td><code>replace()</code></td>
              <td>Replaces text</td>
              <td>{"'I like JS'.replace('JS','JavaScript')"}</td>
            </tr>
            <tr>
              <td><code>includes()</code></td>
              <td>Checks if substring exists</td>
              <td>{"'Hello'.includes('ell') → true"}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default JsStrings;
