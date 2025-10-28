import React, { useState } from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsSessionStorage = () => {
  const [storedValue, setStoredValue] = useState("");

  // Functions for live example
  const saveData = () => {
    sessionStorage.setItem("username", "Vishal");
    setStoredValue("Data saved: Vishal");
  };

  const getData = () => {
    const value = sessionStorage.getItem("username");
    setStoredValue(value ? `Retrieved Data: ${value}` : "No data found");
  };

  const removeData = () => {
    sessionStorage.removeItem("username");
    setStoredValue("Data removed");
  };

  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>🗄️ JavaScript Session Storage</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 What is Session Storage?</h2>
        <p className={styles.description}>
          Session Storage is part of the <b>Web Storage API</b>. It allows you to
          store data in the browser for a single session. Data is deleted
          automatically when the tab or browser is closed.
        </p>
        <p className={styles.description}>
          🔍 You can check Session Storage in the browser by pressing{" "}
          <b>F12 → Application Tab → Storage → Session Storage</b>.
        </p>

        {/* Difference */}
        <div className={styles.exampleBlock}>
          <h3>🔄 Difference between Local Storage & Session Storage</h3>
          <ul className={styles.list}>
            <li>Local Storage data persists even after the browser is closed.</li>
            <li>Session Storage data is cleared when the tab/browser is closed.</li>
            <li>Both store data as key-value pairs.</li>
            <li>Both only store <b>strings</b>.</li>
          </ul>
        </div>

        {/* Add Data */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Adding Data</h3>
          <p>
            Use <code>sessionStorage.setItem(key, value)</code> to store data in
            session storage.
          </p>
          <pre className={styles.code}>
{`sessionStorage.setItem("username", "Vishal");`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Stores the key "username" with value "Vishal".
          </div>
        </div>

        {/* Get Data */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ Getting Data</h3>
          <p>
            Use <code>sessionStorage.getItem(key)</code> to retrieve stored data.
          </p>
          <pre className={styles.code}>
{`let user = sessionStorage.getItem("username"); 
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
            Use <code>sessionStorage.removeItem(key)</code> to delete a key-value
            pair from session storage.
          </p>
          <pre className={styles.code}>
{`sessionStorage.removeItem("username");`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Deletes the "username" entry from storage.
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

export default JsSessionStorage;
