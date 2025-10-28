import React from "react";
import styles from "./JsMain.module.css";
import JsHeader from "./JsHeader";

const JsArrayLoops = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>JavaScript Array Loops</h1>
        <p className={styles.description}>
          Array loops are essential in JavaScript for performing repetitive
          tasks on each element in an array. They make it possible to traverse
          large datasets, apply transformations, or filter out unwanted items
          without writing repetitive code. JavaScript provides both traditional
          and modern looping techniques, giving developers flexibility depending
          on the scenario. Understanding these loops in depth is critical to
          writing clean, efficient, and scalable code.
        </p>

        {/* for loop */}
        <h2 className={styles.subtitle}>1. for Loop</h2>
        <p className={styles.text}>
          The <code>for</code> loop is the most traditional looping mechanism in
          JavaScript. It works with an initializer, a condition, and an
          increment or decrement expression. The loop continues until the
          condition becomes false. It is highly flexible because you can control
          the start, stop, and step of iteration. You can also break or continue
          at any point using <code>break</code> or <code>continue</code>. This
          loop is best when you need precise index control. For example, you can
          iterate backward or skip elements using index manipulation. Although
          modern methods are easier, the <code>for</code> loop remains the
          backbone of iteration and is still widely used in algorithms where
          index control is critical.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Apple, Banana, Mango</p>
        </div>

        {/* for...of */}
        <h2 className={styles.subtitle}>2. for...of Loop</h2>
        <p className={styles.text}>
          The <code>for...of</code> loop was introduced in ES6 and is designed
          specifically for iterating over iterable objects such as arrays,
          strings, maps, and sets. Unlike the traditional <code>for</code> loop,
          you don’t have to worry about index management—it directly gives you
          the value of each item. This makes the code cleaner and more readable.
          The loop stops automatically once all elements are iterated. However,
          it cannot be used to directly access indexes unless combined with
          <code>entries()</code>. For most array-based tasks where you just need
          values, this is one of the simplest and most recommended approaches.
          It improves readability and reduces errors caused by index-based
          operations.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
for (const fruit of fruits) {
  console.log(fruit);
}`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Apple, Banana, Mango</p>
        </div>

        {/* for...in */}
        <h2 className={styles.subtitle}>3. for...in Loop</h2>
        <p className={styles.text}>
          The <code>for...in</code> loop iterates over the enumerable properties
          of an object. When applied to arrays, it iterates over indexes instead
          of values. This loop is not generally recommended for arrays because
          it can also iterate over custom properties added to the array object.
          However, it is extremely useful for looping through objects where keys
          are required. In arrays, it still has educational value because it
          shows how indexes are assigned to elements. If you need both index and
          value, you can combine it with array access. Although not the best for
          arrays, it remains essential in object traversal scenarios.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
for (const index in fruits) {
  console.log(index, fruits[index]);
}`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 0 Apple, 1 Banana, 2 Mango</p>
        </div>

        {/* forEach */}
        <h2 className={styles.subtitle}>4. forEach()</h2>
        <p className={styles.text}>
          The <code>forEach()</code> method is an array prototype method that
          executes a callback function on each element of the array. It is one
          of the most readable and commonly used approaches for looping through
          arrays. Unlike <code>for</code>, it does not require managing indexes.
          However, it cannot be stopped or broken early (except by throwing an
          error). This makes it less flexible compared to <code>for</code>, but
          it is ideal for tasks where you must perform an action on every
          element. It also passes the index and the entire array as optional
          parameters, making it powerful for transformations, logging, and
          computations.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
fruits.forEach((fruit, index) => {
  console.log(index, fruit);
});`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> 0 Apple, 1 Banana, 2 Mango</p>
        </div>

        {/* map */}
        <h2 className={styles.subtitle}>5. map()</h2>
        <p className={styles.text}>
          The <code>map()</code> method is similar to <code>forEach()</code> but
          has one major difference—it returns a new array. This makes it
          extremely powerful for transformations, such as converting an array of
          numbers to their squares or formatting an array of objects. It does
          not modify the original array, ensuring immutability. Each element is
          passed through the callback function, and the results are collected
          into a new array. Since it always creates a new array, it is widely
          used in functional programming patterns. <code>map()</code> is ideal
          when you need to transform data for rendering in UI frameworks like
          React.
        </p>
        <pre className={styles.code}>
{`const numbers = [1, 2, 3];
const squares = numbers.map(num => num * num);
console.log(squares);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> [1, 4, 9]</p>
        </div>

        {/* while loop */}
        <h2 className={styles.subtitle}>6. while Loop</h2>
        <p className={styles.text}>
          The <code>while</code> loop runs as long as its condition evaluates to
          true. It is useful when you don’t know in advance how many iterations
          are required. For example, reading data from a file until the end is
          reached, or looping until a user input is valid. However, it requires
          careful condition management because it can lead to infinite loops if
          the condition never becomes false. Compared to <code>for</code>, it is
          more suited for condition-based iteration rather than index-based
          iteration. It emphasizes logic over counting.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
let i = 0;
while (i < fruits.length) {
  console.log(fruits[i]);
  i++;
}`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Apple, Banana, Mango</p>
        </div>

        {/* do...while */}
        <h2 className={styles.subtitle}>7. do...while Loop</h2>
        <p className={styles.text}>
          The <code>do...while</code> loop is similar to the
          <code>while</code> loop, except that it guarantees at least one
          execution before checking the condition. This makes it useful in
          scenarios where you need to perform an action first and then decide
          whether to continue. For example, prompting a user for input until
          they provide a valid value is a classic use case. The risk of infinite
          loops still exists if the condition never fails, so careful
          implementation is needed. Its uniqueness lies in the fact that the
          body executes once, regardless of the condition.
        </p>
        <pre className={styles.code}>
{`const fruits = ["Apple", "Banana", "Mango"];
let i = 0;
do {
  console.log(fruits[i]);
  i++;
} while (i < fruits.length);`}
        </pre>
        <div className={styles.resultBox}>
          <p><b>Output:</b> Apple, Banana, Mango</p>
        </div>
      </div>
    </>
  );
};

export default JsArrayLoops;
