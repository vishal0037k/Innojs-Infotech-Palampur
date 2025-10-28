import React, { useState } from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsLocalStorage = () => {
  const [storedValue, setStoredValue] = useState("");

  // Functions for live example
  const saveData = () => {
    localStorage.setItem("username", "Vishal");
    setStoredValue("Data saved: Vishal");
  };

  const getData = () => {
    const value = localStorage.getItem("username");
    setStoredValue(value ? `Retrieved Data: ${value}` : "No data found");
  };

  const removeData = () => {
    localStorage.removeItem("username");
    setStoredValue("Data removed");
  };

  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>💾 JavaScript Local Storage</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 What is Local Storage?</h2>
        <p className={styles.description}>
          Local Storage is part of the <b>Web Storage API</b>. It allows websites
          to store data in the browser persistently (without expiry), even after
          the page is reloaded or the browser is closed. Data is saved as key-value
          pairs and can be easily added, retrieved, or removed using JavaScript.
        </p>
        <p className={styles.description}>
          🔍 You can see Local Storage data in the browser by pressing{" "}
          <b>F12 → Application Tab → Storage → Local Storage</b>.
        </p>

        {/* Add Data */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Adding Data</h3>
          <p>
            Use <code>localStorage.setItem(key, value)</code> to store data in
            local storage. Both key and value must be strings.
          </p>
          <pre className={styles.code}>
{`localStorage.setItem("username", "Vishal");`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Stores the key "username" with value "Vishal".
          </div>
        </div>

        {/* Get Data */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ Getting Data</h3>
          <p>
            Use <code>localStorage.getItem(key)</code> to retrieve the data stored
            under a key. If the key does not exist, it returns <code>null</code>.
          </p>
          <pre className={styles.code}>
{`let user = localStorage.getItem("username"); 
console.log(user);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Prints the stored value, e.g., "Vishal".
          </div>
        </div>

        {/* Remove Data */}
        <div className={styles.exampleBlock}>
          <h3>3️⃣ Removing Data</h3>
          <p>
            Use <code>localStorage.removeItem(key)</code> to delete a key-value
            pair from local storage.
          </p>
          <pre className={styles.code}>
{`localStorage.removeItem("username");`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> The key "username" is deleted from storage.
          </div>
        </div>

        {/* Live Example */}
        <h2 className={styles.subtitle}>🎯 Live Example</h2>
        <button onClick={saveData} className={styles.block}>
          Save Data
        </button>
        <button onClick={getData} className={styles.block}>
          Get Data
        </button>
        <button onClick={removeData} className={styles.block}>
          Remove Data
        </button>
        <div className={styles.resultBox}>{storedValue}</div>
      </div>
    </>
  );
};

export default JsLocalStorage;
