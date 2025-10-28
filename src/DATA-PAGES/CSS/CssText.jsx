import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssText = () => {
  return (
    <>
      <div className={styles.introMain}>
        {/* Header */}
        <CssHeader />

        {/* Page Title */}
        <h1 className={styles.title}>CSS Text</h1>
        <p className={styles.description}>
          CSS provides several properties to style text, including color,
          alignment, decoration, transformation, spacing, and line height.
        </p>

        {/* Text Color */}
        <h2 className={styles.subtitle}>Text Color</h2>
        <p className={styles.text}>
          Use the <code>color</code> property to change the color of text.
        </p>
        <pre>{`p { color: red; }`}</pre>
        <div className={styles.resultBox}>
          <p style={{ color: "red" }}>This is red text.</p>
          <p style={{ color: "blue" }}>This is blue text.</p>
          <p style={{ color: "green" }}>This is green text.</p>
        </div>

        {/* Text Alignment */}
        <h2 className={styles.subtitle}>Text Alignment</h2>
        <p className={styles.text}>
          The <code>text-align</code> property is used to align text inside its
          container.
        </p>
        <pre>{`h1 { text-align: center; }
p  { text-align: justify; }`}</pre>
        <div className={styles.resultBox}>
          <p style={{ textAlign: "left" }}>This text is left aligned.</p>
          <p style={{ textAlign: "center" }}>This text is center aligned.</p>
          <p style={{ textAlign: "right" }}>This text is right aligned.</p>
          <p style={{ textAlign: "justify" }}>
            This is justified text. It is spaced so that each line has equal
            width on both sides.
          </p>
        </div>

        {/* Text Decoration */}
        <h2 className={styles.subtitle}>Text Decoration</h2>
        <p className={styles.text}>
          The <code>text-decoration</code> property adds or removes decorations
          like underline, overline, or line-through.
        </p>
        <pre>{`a { text-decoration: none; }
p { text-decoration: underline; }`}</pre>
        <div className={styles.resultBox}>
          <p style={{ textDecoration: "underline" }}>This text is underlined.</p>
          <p style={{ textDecoration: "overline" }}>This text has an overline.</p>
          <p style={{ textDecoration: "line-through" }}>
            This text has a line-through.
          </p>
        </div>

        {/* Text Transform */}
        <h2 className={styles.subtitle}>Text Transform</h2>
        <p className={styles.text}>
          The <code>text-transform</code> property controls the capitalization
          of text.
        </p>
        <pre>{`p.upper { text-transform: uppercase; }
p.lower { text-transform: lowercase; }
p.cap   { text-transform: capitalize; }`}</pre>
        <div className={styles.resultBox}>
          <p style={{ textTransform: "uppercase" }}>
            this text is uppercase
          </p>
          <p style={{ textTransform: "lowercase" }}>
            THIS TEXT IS LOWERCASE
          </p>
          <p style={{ textTransform: "capitalize" }}>
            this text is capitalized
          </p>
        </div>

        {/* Letter & Word Spacing */}
        <h2 className={styles.subtitle}>Letter & Word Spacing</h2>
        <p className={styles.text}>
          Use <code>letter-spacing</code> and <code>word-spacing</code> to
          control the spacing between letters and words.
        </p>
        <pre>{`p { letter-spacing: 3px; }
p { word-spacing: 10px; }`}</pre>
        <div className={styles.resultBox}>
          <p style={{ letterSpacing: "3px" }}>
            This text has letter spacing.
          </p>
          <p style={{ wordSpacing: "10px" }}>This text has word spacing.</p>
        </div>

        {/* Line Height */}
        <h2 className={styles.subtitle}>Line Height</h2>
        <p className={styles.text}>
          The <code>line-height</code> property sets the space between lines of
          text.
        </p>
        <pre>{`p { line-height: 1.8; }`}</pre>
        <div className={styles.resultBox}>
          <p style={{ lineHeight: "1" }}>
            This is text with line-height 1.<br />
            Notice the lines are close together.
          </p>
          <p style={{ lineHeight: "2" }}>
            This is text with line-height 2.<br />
            Notice the lines are farther apart.
          </p>
        </div>
      </div>
    </>
  );
};

export default CssText;
