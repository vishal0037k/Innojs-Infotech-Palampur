import React from "react";
import styles from "./JsMain.module.css";
import JsHeader from "./JsHeader";

const JsStringMethod = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript String Methods</h1>
        <p className={styles.description}>
          JavaScript provides a wide variety of methods to manipulate and work
          with strings. Strings are sequences of characters, and methods help us
          extract, transform, compare, and modify them efficiently. Below are
          some commonly used string methods explained with examples.
        </p>

        {/* at() */}
        <h2 className={styles.subtitle}>1. at()</h2>
        <p className={styles.text}>
          The <code>at()</code> method allows us to access characters from a
          string by index. Unlike bracket notation, it supports negative
          indexing, which makes it easier to retrieve characters from the end of
          the string. This method is useful when dealing with variable-length
          strings where the last character might be needed. It is modern and
          safer than traditional approaches. Overall, it improves readability.
        </p>
        <pre className={styles.code}>
{`const str = "JavaScript";
console.log(str.at(0));   // J
console.log(str.at(-1));  // t`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> J, t</p>
        </div>

        {/* charAt() */}
        <h2 className={styles.subtitle}>2. charAt()</h2>
        <p className={styles.text}>
          The <code>charAt()</code> method returns the character at a specified
          index in a string. Unlike array indexing, it guarantees returning an
          empty string when the index is out of range. It is one of the oldest
          methods for character access. It is commonly used in string
          processing, loops, and validations. It does not support negative
          indexing.
        </p>
        <pre className={styles.code}>
{`const str = "Hello";
console.log(str.charAt(1));  // e`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> e</p>
        </div>

        {/* charCodeAt() */}
        <h2 className={styles.subtitle}>3. charCodeAt()</h2>
        <p className={styles.text}>
          The <code>charCodeAt()</code> method returns the Unicode of the
          character at a specified index. Unicode values are numeric
          representations of characters. This is helpful in encryption,
          algorithms, or when performing ASCII-based logic. It does not support
          negative indexes. Instead, it always starts from zero-based indexing.
        </p>
        <pre className={styles.code}>
{`const str = "ABC";
console.log(str.charCodeAt(0)); // 65`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 65</p>
        </div>

        {/* toUpperCase */}
        <h2 className={styles.subtitle}>4. toUpperCase()</h2>
        <p className={styles.text}>
          The <code>toUpperCase()</code> method converts a string to uppercase
          letters. It does not change the original string, but returns a new
          one. This is commonly used when standardizing input data, especially
          for case-insensitive comparisons. It ensures consistency when
          displaying or validating user inputs. Since it is widely supported, it
          works across all browsers.
        </p>
        <pre className={styles.code}>
{`const str = "hello world";
console.log(str.toUpperCase());`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> HELLO WORLD</p>
        </div>

        {/* toLowerCase */}
        <h2 className={styles.subtitle}>5. toLowerCase()</h2>
        <p className={styles.text}>
          The <code>toLowerCase()</code> method converts all characters in a
          string to lowercase. Like <code>toUpperCase()</code>, it returns a new
          string and does not modify the original. It is particularly useful for
          handling case-insensitive operations such as searching, sorting, and
          comparing. It improves uniformity in applications. Thus, it is very
          reliable.
        </p>
        <pre className={styles.code}>
{`const str = "HELLO WORLD";
console.log(str.toLowerCase());`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> hello world</p>
        </div>

        {/* Palindrome */}
        <h2 className={styles.subtitle}>6. Palindrome String</h2>
        <p className={styles.text}>
          A palindrome string is a string that reads the same forwards and
          backwards. To check if a string is a palindrome, we reverse it and
          compare with the original. Palindromes are common in puzzles and text
          validations. They also serve as good examples for string reversal
          logic. This method combines multiple string techniques for
          implementation.
        </p>
        <pre className={styles.code}>
{`const str = "madam";
const isPalindrome = str === str.split("").reverse().join("");
console.log(isPalindrome);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> true</p>
        </div>

        {/* Reverse String */}
        <h2 className={styles.subtitle}>7. Reverse String</h2>
        <p className={styles.text}>
          Reversing a string means flipping its characters from end to start.
          JavaScript does not have a built-in method for this, but we can
          achieve it using <code>split()</code>, <code>reverse()</code>, and{" "}
          <code>join()</code>. It is widely used in algorithms, text
          manipulations, and games. Understanding string reversal builds
          problem-solving skills. It is also helpful in palindrome checks.
        </p>
        <pre className={styles.code}>
{`const str = "hello";
const reversed = str.split("").reverse().join("");
console.log(reversed);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> olleh</p>
        </div>

        {/* split */}
        <h2 className={styles.subtitle}>8. split()</h2>
        <p className={styles.text}>
          The <code>split()</code> method splits a string into an array of
          substrings based on a separator. It is commonly used to break text
          into words, characters, or lines. The separator can be a space, comma,
          or any character. It is essential in text parsing and processing.
          Split is extremely powerful in data manipulation.
        </p>
        <pre className={styles.code}>
{`const str = "apple,banana,grapes";
const arr = str.split(",");
console.log(arr);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> ["apple", "banana", "grapes"]</p>
        </div>

        {/* slice */}
        <h2 className={styles.subtitle}>9. slice()</h2>
        <p className={styles.text}>
          The <code>slice()</code> method extracts a section of a string and
          returns it as a new string. It takes two arguments: start index and
          end index. The original string remains unchanged. It is commonly used
          to extract substrings, manipulate text, or trim unnecessary parts.
          Negative indexes are supported as well. Slice is both flexible and
          reliable.
        </p>
        <pre className={styles.code}>
{`const str = "JavaScript";
console.log(str.slice(0, 4));
console.log(str.slice(-6));`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Java, Script</p>
        </div>

        {/* includes */}
        <h2 className={styles.subtitle}>10. includes()</h2>
        <p className={styles.text}>
          The <code>includes()</code> method checks if a string contains a
          specified substring. It returns <code>true</code> if found, otherwise{" "}
          <code>false</code>. It is widely used in search and filter operations.
          Case sensitivity applies, so it differentiates between uppercase and
          lowercase. It improves readability compared to older methods like{" "}
          <code>indexOf()</code>.
        </p>
        <pre className={styles.code}>
{`const str = "I love JavaScript";
console.log(str.includes("Java"));   // true
console.log(str.includes("java"));   // false`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> true, false</p>
        </div>
      </div>
    </>
  );
};

export default JsStringMethod;
