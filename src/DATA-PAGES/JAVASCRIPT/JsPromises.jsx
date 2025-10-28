import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsPromises = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>⚡ JavaScript Promises & This Keyword</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 What is a Promise?</h2>
        <p className={styles.description}>
          A <b>Promise</b> is a special JavaScript object used for handling 
          asynchronous operations. It acts like a placeholder for a value that 
          will be available now, later, or never. Promises prevent callback hell 
          by providing structured methods like <b>then</b>, <b>catch</b>, and 
          <b>finally</b>. They have three states: <b>pending</b>, 
          <b>fulfilled</b>, and <b>rejected</b>. Using promises makes async 
          code more readable and manageable.
        </p>

        {/* Create Promise */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Creating a Promise</h3>
          <p>
            A promise is created using the <b>Promise constructor</b> with 
            <code>(resolve, reject)</code> parameters. Inside, we perform an 
            operation and decide whether it succeeds or fails. If it succeeds, 
            we call <b>resolve()</b>, which moves the promise to the fulfilled 
            state. If it fails, we call <b>reject()</b>, moving it to the 
            rejected state. This allows us to handle results in a structured way.
          </p>
          <pre className={styles.code}>
{`const myPromise = new Promise((resolve, reject) => {
  let success = true;
  if (success) resolve("✅ Task completed!");
  else reject("❌ Task failed!");
});`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Creates a promise that can either resolve or reject.
          </div>
        </div>

        {/* Then Catch Finally */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ Using then(), catch(), and finally()</h3>
          <p>
            Once a promise is created, we handle its result with 
            <b> then()</b>, which runs when resolved. If it rejects, 
            <b> catch()</b> is triggered, allowing us to gracefully handle 
            errors. Finally, <b>finally()</b> executes regardless of whether 
            the promise succeeded or failed. This ensures cleanup or 
            final actions are always executed. Together, they provide 
            reliable async control flow.
          </p>
          <pre className={styles.code}>
{`myPromise
  .then(result => console.log(result)) 
  .catch(error => console.log(error)) 
  .finally(() => console.log("Promise settled."));`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> ✅ Task completed! <br /> Promise settled.
          </div>
        </div>

        {/* Chaining */}
        <div className={styles.exampleBlock}>
          <h3>3️⃣ Promise Chaining</h3>
          <p>
            Promises can be chained together so that one result passes into the 
            next operation. Each <b>then()</b> returns a new promise, enabling 
            continuous transformations. This avoids deeply nested callbacks. 
            For example, we can start with a number, multiply it step by step, 
            and print the final output. Chaining improves readability and makes 
            asynchronous sequences easier to follow.
          </p>
          <pre className={styles.code}>
{`new Promise((resolve) => resolve(2))
  .then(num => num * 2)
  .then(num => num * 3)
  .then(result => console.log(result));`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 12
          </div>
        </div>

        {/* Async Await */}
        <div className={styles.exampleBlock}>
          <h3>4️⃣ Async / Await</h3>
          <p>
            The <b>async</b> and <b>await</b> keywords simplify promises by 
            allowing us to write asynchronous code in a synchronous style. An 
            <b> async</b> function always returns a promise, and 
            <b> await</b> pauses execution until a promise resolves. This makes 
            the code cleaner, avoids chaining, and improves readability. With 
            async/await, handling async tasks feels natural like synchronous 
            code execution.
          </p>
          <pre className={styles.code}>
{`async function fetchData() {
  let result = await Promise.resolve("📦 Data loaded");
  console.log(result);
}
fetchData();`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> 📦 Data loaded
          </div>
        </div>

        {/* This Keyword */}
        <h1 className={styles.title} style={{ marginTop: "30px" }}>
          🔑 The this Keyword
        </h1>
        <p className={styles.description}>
          The <b>this</b> keyword refers to the current execution context in 
          JavaScript. Its value changes depending on where and how it is used. 
          In the global scope, <b>this</b> refers to the <b>window object</b>. 
          Inside objects, <b>this</b> refers to that specific object. In 
          classes, <b>this</b> refers to the class instance. Understanding 
          <b>this</b> is crucial for writing object-oriented JavaScript.
        </p>

        {/* Examples */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Global Context</h3>
          <p>
            When <b>this</b> is used in the global scope in browsers, it 
            points to the <b>window</b> object. This is the default execution 
            context when code is not inside any function or object. In strict 
            mode, however, <b>this</b> will be undefined instead of window. 
            Developers must be careful, as the meaning of <b>this</b> depends 
            on context. Global <b>this</b> is rarely used directly.
          </p>
          <pre className={styles.code}>{`console.log(this);`}</pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Window object (browser)
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>2️⃣ Inside Object</h3>
          <p>
            When <b>this</b> is used inside an object’s method, it refers to 
            the object itself. This allows access to its properties and other 
            methods. For example, we can print the object’s <b>name</b> 
            property directly. Using <b>this</b> makes code reusable across 
            different objects. Without <b>this</b>, methods wouldn’t know 
            which object they belong to.
          </p>
          <pre className={styles.code}>
{`const obj = {
  name: "Vishal",
  greet: function() {
    console.log("Hello " + this.name);
  }
};
obj.greet();`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Hello Vishal
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>3️⃣ Function Context</h3>
          <p>
            When <b>this</b> is used inside a regular function, it depends on 
            how the function is called. If called normally in non-strict mode, 
            it refers to the <b>window</b> object. In strict mode, it becomes 
            <b> undefined</b>. Unlike arrow functions, regular functions bind 
            their own <b>this</b>. Understanding this behavior is key when 
            designing reusable functions in JavaScript.
          </p>
          <pre className={styles.code}>
{`function show() {
  console.log(this);
}
show();`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Window object (non-strict mode)
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>4️⃣ Inside Class</h3>
          <p>
            Inside a class, <b>this</b> refers to the current instance of the 
            class. It allows each object created from the class to have its 
            own data and methods. For example, a class <b>Person</b> can 
            assign a unique name to each instance, and <b>this</b> ensures 
            that the right object’s property is used. Without <b>this</b>, 
            object-oriented programming in JS would not be possible.
          </p>
          <pre className={styles.code}>
{`class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    console.log("Hi " + this.name);
  }
}
const p = new Person("Vishal");
p.greet();`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Hi Vishal
          </div>
        </div>
      </div>
    </>
  );
};

export default JsPromises;
