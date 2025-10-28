import React, { useState } from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsInputCall = () => {
  const [inputValue, setInputValue] = useState("");
  const [submittedValue, setSubmittedValue] = useState("");

  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>📥 Getting Input Value in JavaScript</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 Definition</h2>
        <p className={styles.description}>
          In JavaScript, we can get the value entered in an <b>HTML input</b> field
          using the <code>value</code> property. This is useful for forms, search
          boxes, login pages, and any interaction where users provide data.
        </p>

        {/* Example 1 - Using getElementById */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Using <code>document.getElementById</code></h3>
          <p>
            We can select the input element by its <b>id</b> and access the{" "}
            <code>.value</code> property.
          </p>
          <pre className={styles.code}>
{`<input type="text" id="myInput">
<script>
  let val = document.getElementById("myInput").value;
  console.log(val);
</script>`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Logs the text entered in the input box.
          </div>
        </div>

        {/* Example 2 - React Live Example */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ Live Example (React)</h3>
          <p>
            In React, we can use <b>useState</b> to store the input value. The{" "}
            <code>onChange</code> event updates the state whenever the user types,
            and we can display or submit it anywhere in the UI.
          </p>
          <input
            type="text"
            placeholder="Type something..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className={styles.inputBox}
          />
          <button onClick={() => setSubmittedValue(inputValue)}>
            Get Value
          </button>
          <div className={styles.resultBox}>
            <b>Typed Value:</b> {inputValue || "Nothing typed yet"} <br />
            <b>Submitted Value:</b> {submittedValue || "Not submitted yet"}
          </div>
        </div>
      </div>
    </>
  );
};

export default JsInputCall;
