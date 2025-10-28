import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsExpressions = () => {
  return (
    <>
      <JsHeader />

      <div className={styles.introMain}>
        {/* Title */}
        <h1 className={styles.title}>JavaScript Expressions</h1>

        {/* Definition */}
        <p className={styles.description}>
          An <b>expression</b> in JavaScript is a piece of code that produces a
          value. It can contain variables, values, and operators that JavaScript
          evaluates.
        </p>

        {/* Explanation */}
        <p className={styles.text}>
          In simple terms: <b>Operand + Operator = Expression</b>
        </p>

        {/* Example */}
        <div className={styles.exampleBlock}>
          <h3>Example</h3>
          <pre>{`let result = 5 + 10;
console.log(result); // 15`}</pre>
          <div className={styles.resultBox}>
            <p>
              Here:
              <br />• <b>5</b> → Operand
              <br />• <b>10</b> → Operand
              <br />• <b>+</b> → Operator
              <br />• <b>5 + 10</b> → Expression
              <br />• Result → <b>15</b>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default JsExpressions;
