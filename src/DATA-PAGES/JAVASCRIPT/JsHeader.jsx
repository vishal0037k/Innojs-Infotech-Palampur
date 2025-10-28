import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./JsHeader.module.css";

const JsHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.wrapper}>
      {/* Toggle Button */}
      <button className={styles.toggleBtn} onClick={toggleSidebar}>
        {isOpen ? "✖ Close" : "☰ Menu"}
      </button>

      {/* Sidebar */}
      <div className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <h2 className={styles.title}>JavaScript Tutorials</h2>
        <hr />
        <ul className={styles.menu}>
          <Link to="/js-intro"><li>JavaScript Introduction</li></Link>
          <Link to="/js-history"><li>Js History</li></Link>
          <Link to="/js-values-variables"><li>Js Values & Variables</li></Link>
          <Link to="/js-datatypes"><li>Js Datatypes</li></Link>
          <Link to="/js-expressions"><li>Js Expressions</li></Link>
          <Link to="/js-types-of-operators"><li>Js Types Of Operators</li></Link>
          <Link to="/js-control-loop"><li>Js Control Statements & Loops </li></Link>
          <Link to="/js-function"><li>Js Functions </li></Link>
          <Link to="/js-keywords"><li>Js Keywords </li></Link>
          <Link to="/js-arrow-fn"><li>Js Arrow Functions </li></Link>
          <Link to="/js-arrays"><li>Js Arrays </li></Link>
          <Link to="/js-access-modify"><li>Js Arrays Accesing & Modifying </li></Link>
          <Link to="/js-array-loops"><li>Js Array Loops </li></Link>
          <Link to="/js-array-search"><li>Js Array Search & Filter </li></Link>
          <Link to="/js-strings"><li>Js Array Strings & Methods </li></Link>
          <br />
          <hr />
          <br />
          <h2 className={styles.title}>JavaScript ES6 FEATURES</h2>
          <hr />
          <Link to="/js-bom"><li>Js BOM</li></Link>
          <Link to="/js-string-methods"><li>Js String Methods</li></Link>
          <Link to="/js-dom"><li>Js DOM</li></Link>
          <Link to="/js-math"><li>Js Maths Formulas</li></Link>
          <Link to="/js-input-call"><li>Js Input Calling</li></Link>
           <br />
          <hr />
          <br />
          <h2 className={styles.title}>Advance Javascript</h2>
          <hr />
          <Link to="/js-events"><li>Js Events</li></Link>
          <Link to="/js-local-storage"><li>Js Local Storage</li></Link>
          <Link to="/js-session-storage"><li>Js Session Storage</li></Link>
          <Link to="/js-json"><li>Js JSON</li></Link>
          <Link to="/js-date-time"><li>Js Date & Time</li></Link>
          <Link to="/js-time-event"><li>Js Timing Based Events</li></Link>
          <Link to="/js-objects"><li>Js Objects</li></Link>
          <Link to="/js-promises"><li>Js Promises</li></Link>
          <Link to="/js-sync-async"><li>Js Sync Vs Async</li></Link>
          <Link to="/js-hell"><li>Js Callback Hell</li></Link>
          <Link to="/js-api"><li>Js API Fetching</li></Link>
          <Link to="/js-remaining"><li>Js Remaining Topics</li></Link>
          <Link to="/js-working"><li>How Js Works</li></Link>

        </ul>
      </div>
    </div>
  );
};

export default JsHeader;
