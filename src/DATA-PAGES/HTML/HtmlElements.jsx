import React from "react";
import HtmlHeader from "./HtmlHeader";
import styles from "./HtmlElements.module.css";

const HtmlElements = () => {
  return (
    <>
      {/* Header */}
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      {/* Main */}
      <div className={styles.elementsMain}>
        <h1 className={styles.title}>HTML Elements</h1>

        <p className={styles.description}>
          HTML elements are the building blocks of web pages. An element usually
          consists of a start tag, content, and an end tag. Some elements are
          empty (self-closing) and do not have closing tags. Elements define the
          structure, meaning, and layout of web content. Let’s explore some
          commonly used HTML elements with examples and rendered results.
        </p>

        {/* Paragraph Element */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>1. Paragraph (&lt;p&gt;)</h2>
          <p className={styles.text}>
            The <code>&lt;p&gt;</code> element defines a paragraph of text. It
            automatically adds space before and after itself, making it ideal
            for writing structured content.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<p>This is a paragraph in HTML.</p>`}</code>
            </pre>
            <h3>Result:</h3>
            <p className={styles.demoText}>This is a paragraph in HTML.</p>
          </div>
        </div>

        {/* Heading Elements */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>2. Headings (&lt;h1&gt; to &lt;h6&gt;)</h2>
          <p className={styles.text}>
            Headings represent titles or subtitles, ranging from{" "}
            <code>&lt;h1&gt;</code> (largest) to <code>&lt;h6&gt;</code>{" "}
            (smallest). They help define document hierarchy and improve
            accessibility and SEO.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<h1>Main Heading</h1>
<h2>Subheading</h2>
<h3>Section Title</h3>`}</code>
            </pre>
            <h3>Result:</h3>
            <div className={styles.demoHeadings}>
              <h1>Main Heading</h1>
              <h2>Subheading</h2>
              <h3>Section Title</h3>
            </div>
          </div>
        </div>

        {/* Link Element */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>3. Link (&lt;a&gt;)</h2>
          <p className={styles.text}>
            The <code>&lt;a&gt;</code> element defines a hyperlink, which is
            used to navigate from one page to another. It requires an{" "}
            <code>href</code> attribute that specifies the destination.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<a href="https://www.example.com">Visit Example</a>`}</code>
            </pre>
            <h3>Result:</h3>
            <a
              href="https://www.example.com"
              target="_blank"
              rel="noreferrer"
              className={styles.demoLink}
            >
              Visit Example
            </a>
          </div>
        </div>

        {/* Image Element */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>4. Image (&lt;img&gt;)</h2>
          <p className={styles.text}>
            The <code>&lt;img&gt;</code> element is used to display images on a
            web page. It requires the <code>src</code> attribute (image path)
            and the <code>alt</code> attribute (alternative text).
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<img src="https://via.placeholder.com/150" alt="Sample Image" />`}</code>
            </pre>
            <h3>Result:</h3>
            <img
              src="https://via.placeholder.com/150"
              alt="Sample Image"
              className={styles.demoImage}
            />
          </div>
        </div>

        {/* Block vs Inline Elements */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>5. Block vs Inline Elements</h2>
          <p className={styles.text}>
            HTML elements are classified into two main types:{" "}
            <b>Block-level</b> and <b>Inline-level</b>.
          </p>
          <ul className={styles.text}>
            <li>
              <b>Block-level elements:</b> Always start on a new line and take
              up the full width available. (e.g., <code>&lt;div&gt;</code>,{" "}
              <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>)
            </li>
            <li>
              <b>Inline elements:</b> Do not start on a new line and only take
              up as much width as needed. (e.g., <code>&lt;span&gt;</code>,{" "}
              <code>&lt;a&gt;</code>, <code>&lt;strong&gt;</code>)
            </li>
          </ul>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<div style="background: lightblue;">Block Element (div)</div>
<span style="background: lightgreen;">Inline Element (span)</span>
<span style="background: lightpink;">Another Inline</span>`}</code>
            </pre>
            <h3>Result:</h3>
            <div className={styles.demoBlock}>Block Element (div)</div>
            <span className={styles.demoInline}>Inline Element (span)</span>
            <span className={styles.demoInline}>Another Inline</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlElements;
