import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssShadowEffects = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Shadow Effects</h1>
        <p className={styles.description}>
          CSS allows us to apply shadow effects to both text and elements. These
          shadows enhance the visual appearance, making content look more
          attractive, realistic, or highlighted. The two most common shadow
          effects are <b>text-shadow</b> and <b>box-shadow</b>.
        </p>

        {/* Text Shadow */}
        <h2 className={styles.subtitle}>1. Text Shadow</h2>
        <p className={styles.text}>
          The <code>text-shadow</code> property is used to add shadow effects to
          text. You can specify horizontal and vertical offsets, blur radius,
          and color. Multiple shadows can also be applied to the same text.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`h2 {
  text-shadow: 2px 2px 5px gray;
}`}</pre>
          <h2
            style={{
              textShadow: "2px 2px 5px gray",
              marginTop: "10px",
            }}
          >
            Shadowed Text
          </h2>
        </div>

        {/* Box Shadow */}
        <h2 className={styles.subtitle}>2. Box Shadow</h2>
        <p className={styles.text}>
          The <code>box-shadow</code> property applies shadows to HTML elements
          (like divs, buttons, cards). You can control horizontal offset,
          vertical offset, blur, spread, and color. Shadows can also be inset to
          create inner shadow effects.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div {
  width: 200px;
  height: 100px;
  background: lightblue;
  box-shadow: 5px 5px 15px rgba(0,0,0,0.4);
}`}</pre>
          <div
            style={{
              width: "200px",
              height: "100px",
              background: "lightblue",
              boxShadow: "5px 5px 15px rgba(0,0,0,0.4)",
              marginTop: "10px",
              borderRadius: "8px",
            }}
          ></div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary of Shadow Effects</h2>
        <ul className={styles.text}>
          <li>
            <b>Text-shadow:</b> Used to add shadows to text for better
            readability and style.
          </li>
          <li>
            <b>Box-shadow:</b> Used to create depth and highlight elements.
          </li>
          <li>
            Shadows can be combined with blur and color transparency for
            realistic effects.
          </li>
          <li>
            Inset shadows can create inner effects for unique designs.
          </li>
          <li>
            Commonly used in buttons, cards, headings, and modals to enhance UI
            design.
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssShadowEffects;
