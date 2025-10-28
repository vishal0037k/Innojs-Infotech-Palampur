import React, { useState } from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsJson = () => {
  const [jsonResult, setJsonResult] = useState("");

  // Demo object
  const person = { name: "Vishal", age: 25, city: "Palampur" };

  const stringifyData = () => {
    const result = JSON.stringify(person);
    setJsonResult(result);
  };

  const parseData = () => {
    const str = '{"name":"Vishal","age":25,"city":"Palampur"}';
    const result = JSON.parse(str);
    setJsonResult(`Name: ${result.name}, Age: ${result.age}, City: ${result.city}`);
  };

  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>📦 JavaScript JSON (JavaScript Object Notation)</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 Definition</h2>
        <p className={styles.description}>
          JSON stands for <b>JavaScript Object Notation</b>. It is a lightweight
          format for storing and transporting data. JSON is often used when data
          is sent from a server to a web page. It is easy for humans to read and
          write, and easy for machines to parse and generate.
        </p>

        {/* Why JSON */}
        <div className={styles.exampleBlock}>
          <h3>🌍 Why JSON?</h3>
          <ul className={styles.list}>
            <li>Language-independent data format</li>
            <li>Lightweight and easy to use</li>
            <li>Used for APIs and server communication</li>
            <li>Can store objects, arrays, numbers, strings, booleans, null</li>
          </ul>
        </div>

        {/* JSON.stringify */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ JSON.stringify()</h3>
          <p>
            Converts a JavaScript object into a JSON string. Useful for storing
            objects in <b>localStorage</b> or sending data to a server.
          </p>
          <pre className={styles.code}>
{`let obj = { name: "Vishal", age: 25 };
let str = JSON.stringify(obj);
console.log(str);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {"{\"name\":\"Vishal\",\"age\":25}"}
          </div>
        </div>

        {/* JSON.parse */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ JSON.parse()</h3>
          <p>
            Converts a JSON string into a JavaScript object. Useful for reading
            stored or API data.
          </p>
          <pre className={styles.code}>
{`let str = '{"name":"Vishal","age":25}';
let obj = JSON.parse(str);
console.log(obj.name);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Vishal
          </div>
        </div>

        {/* Nested JSON */}
        <div className={styles.exampleBlock}>
          <h3>3️⃣ Nested JSON</h3>
          <p>
            JSON can contain nested objects and arrays, making it powerful for
            representing structured data.
          </p>
          <pre className={styles.code}>
{`let data = {
  name: "Vishal",
  hobbies: ["coding", "music"],
  address: { city: "Palampur", country: "India" }
};

let jsonStr = JSON.stringify(data);
console.log(jsonStr);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> JSON string with arrays and nested objects.
          </div>
        </div>

        {/* JSON with localStorage */}
        <div className={styles.exampleBlock}>
          <h3>4️⃣ JSON with Local Storage</h3>
          <p>
            JSON is often used with <b>localStorage</b> because storage only
            supports strings.
          </p>
          <pre className={styles.code}>
{`let user = { name: "Vishal", age: 25 };
localStorage.setItem("user", JSON.stringify(user));

let stored = JSON.parse(localStorage.getItem("user"));
console.log(stored.name);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Retrieves "Vishal" from localStorage.
          </div>
        </div>

        {/* Live Example */}
        <h2 className={styles.subtitle}>🎯 Live Example</h2>
        <button onClick={stringifyData} className={styles.block}>
          Convert Object → JSON
        </button>
        <button onClick={parseData} className={styles.block}>
          Convert JSON → Object
        </button>
        <div className={styles.resultBox}>{jsonResult}</div>
      </div>
    </>
  );
};

export default JsJson;
