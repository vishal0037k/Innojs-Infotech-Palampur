import React from "react";
import HtmlHeader from "./HtmlHeader";
import styles from "./HtmlDropdown.module.css";

const HtmlDropdown = () => {
  return (
    <>
      {/* Header */}
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      {/* Main Content */}
      <div className={styles.dropdownMain}>
        <h1 className={styles.title}>HTML Dropdown</h1>

        {/* Description */}
        <p className={styles.description}>
          The <code>&lt;select&gt;</code> element in HTML is used to create a dropdown list. 
          Dropdowns let users choose a single option or multiple options from a list. 
          Inside the <code>&lt;select&gt;</code>, we use <code>&lt;option&gt;</code> tags to define choices. 
          By default, only one option can be selected, but adding the <code>multiple</code> attribute 
          allows multiple selections. Dropdowns are widely used in forms for selecting items 
          like country, language, or categories. The <code>size</code> attribute defines 
          how many options are visible without scrolling. Labels are usually linked with dropdowns 
          for better accessibility. A dropdown enhances user experience and organizes large lists neatly.
        </p>

        {/* Syntax Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Dropdown Syntax</h2>
          <p>
            The <code>&lt;select&gt;</code> element contains <code>&lt;option&gt;</code> elements.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<label for="cars">Choose a car:</label>
<select id="cars" name="cars">
  <option value="volvo">Volvo</option>
  <option value="saab">Saab</option>
  <option value="mercedes">Mercedes</option>
  <option value="audi">Audi</option>
</select>`}</code>
            </pre>
            <h3>Result:</h3>
            <label htmlFor="cars">Choose a car:</label>
            <select id="cars" name="cars" className={styles.dropdown}>
              <option value="volvo">Volvo</option>
              <option value="saab">Saab</option>
              <option value="mercedes">Mercedes</option>
              <option value="audi">Audi</option>
            </select>
          </div>
        </div>

        {/* Dropdown Attributes Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Dropdown Attributes</h2>
          <ul className={styles.list}>
            <li><code>name</code> → Defines the name for the dropdown (used in forms).</li>
            <li><code>id</code> → Unique identifier to link with labels or scripts.</li>
            <li><code>multiple</code> → Allows multiple selections.</li>
            <li><code>size</code> → Defines the number of visible options.</li>
            <li><code>selected</code> → Preselects an option.</li>
          </ul>

          <div className={styles.exampleBlock}>
            <h3>Example (Multiple):</h3>
            <pre>
              <code>{`<select name="fruits" multiple>
  <option value="apple" selected>Apple</option>
  <option value="banana">Banana</option>
  <option value="cherry">Cherry</option>
  <option value="mango">Mango</option>
</select>`}</code>
            </pre>
            <h3>Result:</h3>
            <select name="fruits" multiple className={styles.dropdown}>
              <option value="apple" selected>Apple</option>
              <option value="banana">Banana</option>
              <option value="cherry">Cherry</option>
              <option value="mango">Mango</option>
            </select>
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlDropdown;
