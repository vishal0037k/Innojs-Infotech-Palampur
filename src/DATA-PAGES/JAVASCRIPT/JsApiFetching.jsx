import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsApiFetching = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>🌐 JavaScript API Fetching</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 Definition</h2>
        <p className={styles.description}>
          API Fetching in JavaScript is the process of requesting data from a
          server or external service. We mostly use the <b>fetch()</b> API, which
          returns a Promise. Fetch allows us to make HTTP requests such as GET,
          POST, PUT, and DELETE. This is very common for working with REST APIs,
          JSON data, and backend communication.
        </p>

        {/* GET Request */}
        <h2 className={styles.subtitle}>✅ GET Request</h2>
        <p>
          A GET request is used to fetch data from a server. With fetch(), we
          pass the API URL and it returns a Promise. Then we convert the response
          into JSON and display it. This is the most basic way to retrieve data
          from APIs.
        </p>
        <pre className={styles.code}>
{`fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => response.json())
  .then(data => console.log(data));`}
        </pre>
        <div className={styles.resultBox}>
          Result: Logs a JSON object of post id=1.
        </div>

        {/* POST Request */}
        <h2 className={styles.subtitle}>📤 POST Request</h2>
        <p>
          A POST request is used to send data to a server, usually to create new
          records. We pass the method, headers, and body inside fetch(). The body
          is usually in JSON format. The server responds with confirmation or the
          created object.
        </p>
        <pre className={styles.code}>
{`fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "New Post", body: "Hello World" })
})
  .then(response => response.json())
  .then(data => console.log(data));`}
        </pre>
        <div className={styles.resultBox}>
          Result: Logs a new post object with id.
        </div>

        {/* Async/Await */}
        <h2 className={styles.subtitle}>⚡ Using Async/Await</h2>
        <p>
          Instead of chaining .then(), we can use async/await for cleaner code.
          Async functions always return a Promise, and await pauses execution
          until the promise is resolved. This makes API fetching look more like
          synchronous code and is easier to read.
        </p>
        <pre className={styles.code}>
{`async function fetchData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/2");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error:", error);
  }
}
fetchData();`}
        </pre>
        <div className={styles.resultBox}>
          Result: Logs a JSON object of post id=2.
        </div>

        {/* Error Handling */}
        <h2 className={styles.subtitle}>⚠️ Error Handling</h2>
        <p>
          When fetching APIs, errors may occur due to network issues, server
          downtime, or invalid URLs. We handle errors using try/catch with
          async/await, or .catch() with promises. Proper error handling prevents
          app crashes and improves user experience.
        </p>
        <pre className={styles.code}>
{`fetch("https://invalid-api.com/data")
  .then(response => response.json())
  .catch(error => console.error("Error:", error));`}
        </pre>
        <div className={styles.resultBox}>
          Result: Logs an error message if API is not reachable.
        </div>
      </div>
    </>
  );
};

export default JsApiFetching;
