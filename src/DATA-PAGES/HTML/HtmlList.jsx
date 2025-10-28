import React from "react";
import HtmlHeader from "./HtmlHeader";
import styles from "./HtmlList.module.css";

const HtmlList = () => {
  return (
    <>
      {/* Header */}
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      {/* Main */}
      <div className={styles.listMain}>
        <h1 className={styles.title}>HTML Lists</h1>

        <p className={styles.description}>
          In HTML, lists are used to organize information into structured points, 
          making content easier to read and understand. HTML supports three main types 
          of lists: <b>Ordered Lists</b>, <b>Unordered Lists</b>, and <b>Description Lists</b>. 
          Lists are commonly used in navigation menus, step-by-step guides, 
          product features, and content formatting. Each list type has a different 
          semantic purpose and unique way of displaying items. Let’s explore each type 
          in detail with examples and rendered results.
        </p>

        {/* Unordered List */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>1. Unordered List (&lt;ul&gt;)</h2>
          <p className={styles.text}>
            An unordered list represents items without any specific order. 
            By default, each item is marked with a bullet point (●). 
            It is useful when the order of items does not matter, such as 
            listing ingredients, product features, or menu items. 
            The list items are defined inside <code>&lt;li&gt;</code> elements, 
            and you can change bullet styles using CSS (disc, circle, square).
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Cherries</li>
  <li>Mangoes</li>
</ul>`}</code>
            </pre>
            <h3>Result:</h3>
            <ul className={styles.demoList}>
              <li>Apples</li>
              <li>Bananas</li>
              <li>Cherries</li>
              <li>Mangoes</li>
            </ul>
          </div>
        </div>

        {/* Ordered List */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>2. Ordered List (&lt;ol&gt;)</h2>
          <p className={styles.text}>
            An ordered list represents items in a specific sequence. 
            Each list item is automatically numbered (1, 2, 3...) by default. 
            Ordered lists are useful when order matters, such as showing steps 
            in a recipe, instructions, or rankings. You can also change numbering 
            styles to Roman numerals, alphabets, or custom counters using the 
            <code>type</code> attribute or CSS.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<ol>
  <li>Wake up early</li>
  <li>Brush your teeth</li>
  <li>Eat breakfast</li>
  <li>Go to school</li>
</ol>`}</code>
            </pre>
            <h3>Result:</h3>
            <ol className={styles.demoList}>
              <li>Wake up early</li>
              <li>Brush your teeth</li>
              <li>Eat breakfast</li>
              <li>Go to school</li>
            </ol>
          </div>
        </div>

        {/* Description List */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>3. Description List (&lt;dl&gt;)</h2>
          <p className={styles.text}>
            A description list is used to define terms and their related descriptions. 
            Instead of simple bullets or numbers, this list pairs each 
            <code>&lt;dt&gt;</code> (definition term) with a <code>&lt;dd&gt;</code> 
            (definition description). Description lists are often used in glossaries, 
            FAQs, or for listing terms with their meanings. They give more 
            semantic meaning compared to normal lists when describing relationships.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<dl>
  <dt>HTML</dt>
  <dd>A markup language for creating web pages.</dd>

  <dt>CSS</dt>
  <dd>Used for styling and layout of web pages.</dd>

  <dt>JavaScript</dt>
  <dd>A programming language for interactivity in web pages.</dd>
</dl>`}</code>
            </pre>
            <h3>Result:</h3>
            <dl className={styles.demoList}>
              <dt>HTML</dt>
              <dd>A markup language for creating web pages.</dd>
              <dt>CSS</dt>
              <dd>Used for styling and layout of web pages.</dd>
              <dt>JavaScript</dt>
              <dd>A programming language for interactivity in web pages.</dd>
            </dl>
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlList;
