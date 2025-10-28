import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssTransition = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Transitions</h1>
        <p className={styles.description}>
          CSS transitions allow you to change property values smoothly (from one
          state to another) over a specified duration. They are commonly used
          with hover effects, button animations, and UI interactions.
        </p>

        {/* Basic Transition */}
        <h2 className={styles.subtitle}>1. Basic Transition</h2>
        <p className={styles.text}>
          You can add a smooth transition to properties like <code>background</code>,{" "}
          <code>color</code>, <code>width</code>, etc.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transition: background 0.5s;
}
div:hover {
  background: orange;
}`}</pre>
          <div
            style={{
              width: "150px",
              height: "80px",
              background: "lightblue",
              transition: "background 0.5s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "20px auto",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "orange")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "lightblue")}
          >
            Hover me
          </div>
        </div>

        {/* Multiple Properties */}
        <h2 className={styles.subtitle}>2. Multiple Properties</h2>
        <p className={styles.text}>
          You can animate multiple CSS properties at once by separating them
          with commas.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transition: width 0.5s, height 0.5s;
}
div:hover {
  width: 200px;
  height: 120px;
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "80px",
              background: "lightgreen",
              transition: "width 0.5s, height 0.5s",
              margin: "20px auto",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.width = "200px";
              e.currentTarget.style.height = "120px";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.width = "120px";
              e.currentTarget.style.height = "80px";
            }}
          >
            Resize me
          </div>
        </div>

        {/* Transition Timing Functions */}
        <h2 className={styles.subtitle}>3. Transition Timing Functions</h2>
        <p className={styles.text}>
          The <code>transition-timing-function</code> defines the speed curve of
          the transition effect.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transition: all 1s ease-in-out;
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "80px",
              background: "pink",
              transition: "all 1s ease-in-out",
              margin: "20px auto",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.width = "200px";
              e.currentTarget.style.background = "purple";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.width = "120px";
              e.currentTarget.style.background = "pink";
              e.currentTarget.style.color = "black";
            }}
          >
            Ease In-Out
          </div>
        </div>

        {/* Transition Shorthand */}
        <h2 className={styles.subtitle}>4. Transition Shorthand</h2>
        <p className={styles.text}>
          The shorthand <code>transition</code> property allows you to set all
          transition properties (property, duration, timing function, delay) in
          one line.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  transition: all 0.5s ease 0.2s;
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "80px",
              background: "lightcoral",
              transition: "all 0.5s ease 0.2s",
              margin: "20px auto",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            Scale Me
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <ul className={styles.text}>
          <li>
            <code>transition-property</code> → Which property to animate
          </li>
          <li>
            <code>transition-duration</code> → How long it takes
          </li>
          <li>
            <code>transition-timing-function</code> → Speed curve
          </li>
          <li>
            <code>transition-delay</code> → When the transition starts
          </li>
          <li>
            <code>transition</code> → Shorthand for all of the above
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssTransition;