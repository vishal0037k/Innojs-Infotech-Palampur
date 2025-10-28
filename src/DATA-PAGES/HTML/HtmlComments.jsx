import React from "react";
import styles from "./HtmlComments.module.css";
import HtmlHeader from "./HtmlHeader";

const HtmlComments = () => {
  return (
    <>
      <HtmlHeader />
      <div className={styles.commentsMain}>
        <h1>HTML Comments</h1>
        <p>
          Comments in HTML are used to insert notes or explanations in the code
          that are not displayed in the browser. They are useful for developers
          to make the code more readable and to leave instructions for future
          editing. Comments are ignored by the browser and do not affect the
          output of the webpage.
        </p>

        {/* Basic Comment */}
        <div className={styles.example}>
          <h3>Example 1: Basic HTML Comment</h3>
          <pre>
            <code>{`<!-- This is a comment -->
<p>This paragraph will be visible.</p>`}</code>
          </pre>
          <div className={styles.result}>
            <p>This paragraph will be visible.</p>
          </div>
        </div>

        {/* Multiple Line Comment */}
        <div className={styles.example}>
          <h3>Example 2: Multi-line Comment</h3>
          <pre>
            <code>{`<!-- 
This is a multi-line comment. 
You can add notes across multiple lines.
-->
<h2>Visible Heading</h2>`}</code>
          </pre>
          <div className={styles.result}>
            <h2>Visible Heading</h2>
          </div>
        </div>

        {/* Commenting Out Code */}
        <div className={styles.example}>
          <h3>Example 3: Commenting Out Code</h3>
          <pre>
            <code>{`<p>This paragraph is visible.</p>
<!-- <p>This paragraph is hidden because it is inside a comment.</p> -->`}</code>
          </pre>
          <div className={styles.result}>
            <p>This paragraph is visible.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlComments;
