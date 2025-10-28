import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssAnimation = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Animations</h1>
        <p className={styles.description}>
          CSS animations allow elements to change styles gradually over time
          using <code>@keyframes</code>. Unlike transitions, animations can run
          automatically, loop infinitely, and control multiple stages of an
          effect.
        </p>

        {/* Basic Animation */}
        <h2 className={styles.subtitle}>1. Basic Animation</h2>
        <p className={styles.text}>
          The <code>@keyframes</code> rule defines the animation steps. You then
          apply it to an element with the <code>animation</code> property.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`@keyframes example {
  from { background: red; }
  to { background: yellow; }
}

div {
  animation: example 3s;
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "80px",
              background: "red",
              animation: "exampleAnim 3s infinite alternate",
              margin: "20px auto",
            }}
          >
            Basic
          </div>
          <style>{`
            @keyframes exampleAnim {
              from { background: red; }
              to { background: yellow; }
            }
          `}</style>
        </div>

        {/* Animation with Multiple Steps */}
        <h2 className={styles.subtitle}>2. Multiple Steps</h2>
        <p className={styles.text}>
          You can define animations with percentages (0% → 100%) to control
          multiple states.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`@keyframes colorChange {
  0% { background: red; }
  50% { background: blue; }
  100% { background: green; }
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "80px",
              background: "red",
              animation: "colorChange 4s infinite",
              margin: "20px auto",
            }}
          >
            Steps
          </div>
          <style>{`
            @keyframes colorChange {
              0% { background: red; }
              50% { background: blue; }
              100% { background: green; }
            }
          `}</style>
        </div>

        {/* Infinite Animation */}
        <h2 className={styles.subtitle}>3. Infinite Animation</h2>
        <p className={styles.text}>
          By setting <code>animation-iteration-count: infinite;</code> the
          animation runs forever.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  animation: bounce 2s infinite;
}`}</pre>
          <div
            style={{
              width: "80px",
              height: "80px",
              background: "orange",
              animation: "bounce 2s infinite",
              margin: "20px auto",
              borderRadius: "50%",
            }}
          >
            Bounce
          </div>
          <style>{`
            @keyframes bounce {
              0%   { transform: translateY(0); }
              50%  { transform: translateY(-60px); }
              100% { transform: translateY(0); }
            }
          `}</style>
        </div>

        {/* Animation Delay */}
        <h2 className={styles.subtitle}>4. Animation Delay</h2>
        <p className={styles.text}>
          You can delay the start of an animation using{" "}
          <code>animation-delay</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  animation: fadeIn 2s ease 2s;
}`}</pre>
          <div
            style={{
              width: "120px",
              height: "80px",
              background: "lightblue",
              opacity: 0,
              animation: "fadeIn 2s ease 2s forwards",
              margin: "20px auto",
            }}
          >
            Delay
          </div>
          <style>{`
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
          `}</style>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary of Animation Properties</h2>
        <ul className={styles.text}>
          <li>
            <code>@keyframes</code> → Defines the animation sequence
          </li>
          <li>
            <code>animation-name</code> → Which keyframes to apply
          </li>
          <li>
            <code>animation-duration</code> → How long one cycle takes
          </li>
          <li>
            <code>animation-timing-function</code> → Speed curve
          </li>
          <li>
            <code>animation-delay</code> → Delay before starting
          </li>
          <li>
            <code>animation-iteration-count</code> → How many times (or infinite)
          </li>
          <li>
            <code>animation-direction</code> → Normal, reverse, alternate
          </li>
          <li>
            <code>animation</code> → Shorthand for all properties
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssAnimation;
