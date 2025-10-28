import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";
import { FaCheckCircle } from "react-icons/fa"; // ✅ React Icons

const CssLists = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Lists</h1>
        <p className={styles.description}>
          CSS allows you to style HTML lists in different ways. You can change
          bullet types, numbering styles, positions, or even replace bullets
          with images or icons.
        </p>

        {/* Unordered List */}
        <h2 className={styles.subtitle}>Unordered Lists</h2>
        <p className={styles.text}>
          Unordered lists (<code>&lt;ul&gt;</code>) use bullets by default. You
          can change the marker style using <code>list-style-type</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`ul {
  list-style-type: square;
}`}</pre>
          <div className={styles.resultBox}>
            <ul style={{ listStyleType: "disc" }}>
              <li>Default disc</li>
            </ul>
            <ul style={{ listStyleType: "circle" }}>
              <li>Circle</li>
            </ul>
            <ul style={{ listStyleType: "square" }}>
              <li>Square</li>
            </ul>
            <ul style={{ listStyleType: "none" }}>
              <li>No bullet</li>
            </ul>
          </div>
        </div>

        {/* Ordered List */}
        <h2 className={styles.subtitle}>Ordered Lists</h2>
        <p className={styles.text}>
          Ordered lists (<code>&lt;ol&gt;</code>) use numbers by default. You
          can change numbering style with <code>list-style-type</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`ol {
  list-style-type: upper-roman;
}`}</pre>
          <div className={styles.resultBox}>
            <ol style={{ listStyleType: "decimal" }}>
              <li>Decimal (default)</li>
              <li>Second</li>
            </ol>
            <ol style={{ listStyleType: "upper-roman" }}>
              <li>Upper Roman</li>
              <li>Second</li>
            </ol>
            <ol style={{ listStyleType: "lower-alpha" }}>
              <li>Lower Alpha</li>
              <li>Second</li>
            </ol>
          </div>
        </div>

        {/* Description List */}
        <h2 className={styles.subtitle}>Description Lists</h2>
        <p className={styles.text}>
          Description lists use <code>&lt;dl&gt;</code> for the list,{" "}
          <code>&lt;dt&gt;</code> for terms, and <code>&lt;dd&gt;</code> for
          descriptions.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`dl {
  background: #f9f9f9;
  padding: 10px;
}
dt {
  font-weight: bold;
}`}</pre>
          <div className={styles.resultBox}>
            <dl>
              <dt>HTML</dt>
              <dd>Markup language for web pages.</dd>
              <dt>CSS</dt>
              <dd>Styles language for web design.</dd>
            </dl>
          </div>
        </div>

        {/* List Style Position */}
        <h2 className={styles.subtitle}>List Style Position</h2>
        <p className={styles.text}>
          The <code>list-style-position</code> property sets whether
          bullets/numbers appear inside or outside the content.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`ul.inside {
  list-style-position: inside;
}
ul.outside {
  list-style-position: outside;
}`}</pre>
          <div className={styles.resultBox}>
            <ul style={{ listStylePosition: "inside" }}>
              <li>Inside marker</li>
              <li>Aligned with text</li>
            </ul>
            <ul style={{ listStylePosition: "outside" }}>
              <li>Outside marker</li>
              <li>Default</li>
            </ul>
          </div>
        </div>

        {/* Custom Icon Bullets (React Icons) */}
        <h2 className={styles.subtitle}>Custom Bullets with Icons</h2>
        <p className={styles.text}>
          Instead of <code>list-style-image</code>, you can use React Icons for
          custom, scalable bullets.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`import { FaCheckCircle } from "react-icons/fa";

<ul>
  <li><FaCheckCircle /> Item</li>
</ul>`}</pre>
          <div className={styles.resultBox}>
            <ul className={styles.iconList}>
              <li>
                <FaCheckCircle className={styles.icon} /> Custom icon bullet
              </li>
              <li>
                <FaCheckCircle className={styles.icon} /> Second item
              </li>
            </ul>
          </div>
        </div>

        {/* Shorthand */}
        <h2 className={styles.subtitle}>List Style Shorthand</h2>
        <p className={styles.text}>
          The <code>list-style</code> shorthand sets type, position, and image
          together.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`ul {
  list-style: square inside;
}`}</pre>
          <div className={styles.resultBox}>
            <ul style={{ listStyle: "square inside" }}>
              <li>Square inside</li>
              <li>Second</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default CssLists;
