import React, { useState } from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsDateTime = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toString());

  const updateTime = () => {
    setCurrentTime(new Date().toString());
  };

  const indianTime = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });

  const dateExample = new Date(2025, 8, 12, 13, 45, 30); // Year, Month(0-indexed), Day, Hour, Minute, Second

  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>⏰ JavaScript Date & Time</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 Definition</h2>
        <p className={styles.description}>
          The <b>Date</b> object in JavaScript is used to work with dates and
          times. It allows us to create, manipulate, and format date and time
          values. Dates are calculated in milliseconds since January 1, 1970
          (Unix Epoch).
        </p>

        {/* Syntax */}
        <div className={styles.exampleBlock}>
          <h3>📝 Syntax</h3>
          <pre className={styles.code}>
{`let date = new Date();       // current date & time
let date2 = new Date(2025, 8, 12, 13, 45, 30); // custom date`}
          </pre>
        </div>

        {/* Example Date */}
        <div className={styles.exampleBlock}>
          <h3>📌 Example Date</h3>
          <p>This is a custom date created in JavaScript.</p>
          <pre className={styles.code}>
{`let date = new Date(2025, 8, 12, 13, 45, 30);
console.log(date);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {dateExample.toString()}
          </div>
        </div>

        {/* Get Methods */}
        <div className={styles.exampleBlock}>
          <h3>📍 Get Methods</h3>
          <p>We can extract specific parts of a Date object using methods:</p>
          <pre className={styles.code}>
{`let now = new Date();
now.getFullYear();   // year
now.getMonth();      // month (0-11)
now.getDate();       // day of month
now.getDay();        // weekday (0-6)
now.getHours();      // hours
now.getMinutes();    // minutes
now.getSeconds();    // seconds
now.getMilliseconds(); // milliseconds`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b>
            <ul>
              <li>Year: {new Date().getFullYear()}</li>
              <li>Month: {new Date().getMonth()}</li>
              <li>Day: {new Date().getDate()}</li>
              <li>Weekday: {new Date().getDay()}</li>
              <li>Hour: {new Date().getHours()}</li>
              <li>Minute: {new Date().getMinutes()}</li>
              <li>Second: {new Date().getSeconds()}</li>
              <li>Millisecond: {new Date().getMilliseconds()}</li>
            </ul>
          </div>
        </div>

        {/* Current Time */}
        <div className={styles.exampleBlock}>
          <h3>🕒 Current Time</h3>
          <p>Using <b>new Date()</b> we can get the current time.</p>
          <pre className={styles.code}>
{`let now = new Date();
console.log(now.toString());`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {currentTime}
          </div>
          <button onClick={updateTime} className={styles.block}>
            Refresh Time ⏳
          </button>
        </div>

        {/* Indian Time */}
        <div className={styles.exampleBlock}>
          <h3>🇮🇳 Indian Time Format</h3>
          <p>We can show exact time in Indian format using toLocaleString().</p>
          <pre className={styles.code}>
{`let indianTime = new Date().toLocaleString("en-IN", {timeZone: "Asia/Kolkata"});
console.log(indianTime);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {indianTime}
          </div>
        </div>

        {/* Set Methods */}
        <div className={styles.exampleBlock}>
          <h3>🛠️ Set Methods</h3>
          <p>We can also set different parts of a Date.</p>
          <pre className={styles.code}>
{`let d = new Date();
d.setFullYear(2030);
d.setMonth(5);
d.setDate(15);
d.setHours(10);
d.setMinutes(30);
console.log(d);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {new Date(2030, 5, 15, 10, 30).toString()}
          </div>
        </div>

        {/* Summary of Methods */}
        <div className={styles.exampleBlock}>
          <h3>📑 Common Date Methods</h3>
          <ul className={styles.list}>
            <li><b>getFullYear()</b> → Get year</li>
            <li><b>getMonth()</b> → Get month (0-11)</li>
            <li><b>getDate()</b> → Get day of month</li>
            <li><b>getDay()</b> → Get weekday (0-6)</li>
            <li><b>getHours()</b> → Get hours</li>
            <li><b>getMinutes()</b> → Get minutes</li>
            <li><b>getSeconds()</b> → Get seconds</li>
            <li><b>getMilliseconds()</b> → Get milliseconds</li>
            <li><b>toDateString()</b> → Date only</li>
            <li><b>toTimeString()</b> → Time only</li>
            <li><b>toLocaleString()</b> → Local format</li>
            <li><b>setFullYear()</b> → Set year</li>
            <li><b>setMonth()</b> → Set month</li>
            <li><b>setDate()</b> → Set day</li>
            <li><b>setHours()</b> → Set hours</li>
            <li><b>setMinutes()</b> → Set minutes</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default JsDateTime;
