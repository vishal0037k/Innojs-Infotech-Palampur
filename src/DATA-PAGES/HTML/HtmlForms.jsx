import React from "react";
import styles from "./HtmlForms.module.css";
import HtmlHeader from "./HtmlHeader";

const HtmlForms = () => {
  return (
    <>
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      <div className={styles.formMain}>
        <h1>HTML Forms</h1>
        <p>
          HTML forms are essential for collecting user input on web pages. They
          consist of various form elements, each serving a specific purpose.
          Let’s go through important elements like <b>label</b>, <b>input</b>,{" "}
          <b>placeholder</b>, <b>checkbox</b>, <b>radio buttons</b>, and{" "}
          <b>dropdowns</b>.
        </p>

        {/* LABEL */}
        <div className={styles.section}>
          <h2>1. Label</h2>
          <p>
            The <code>&lt;label&gt;</code> tag defines a caption for form
            elements like textboxes, checkboxes, and radio buttons. Clicking on
            a label focuses or selects the associated input field (linked with
            the <code>for</code> attribute).
          </p>
        </div>

        {/* INPUT + PLACEHOLDER */}
        <div className={styles.section}>
          <h2>2. Input & Placeholder</h2>
          <p>
            The <code>&lt;input&gt;</code> element is the most used form
            element. It allows users to enter data. The{" "}
            <code>placeholder</code> attribute provides a hint or example of
            what should be entered in the input field.
          </p>
        </div>

        {/* CHECKBOX */}
        <div className={styles.section}>
          <h2>3. Checkbox</h2>
          <p>
            A <code>&lt;input type="checkbox"&gt;</code> lets the user select
            one or more options from a list. For example, subscribing to a
            newsletter.
          </p>
        </div>

        {/* RADIO */}
        <div className={styles.section}>
          <h2>4. Radio Buttons</h2>
          <p>
            <code>&lt;input type="radio"&gt;</code> allows the user to choose{" "}
            <b>only one option</b> from a group. All radio buttons in a group
            must share the same <code>name</code> attribute.
          </p>
        </div>

        {/* DROPDOWN */}
        <div className={styles.section}>
          <h2>5. Dropdown (Select)</h2>
          <p>
            A dropdown is created using the <code>&lt;select&gt;</code> tag with{" "}
            <code>&lt;option&gt;</code> elements. It provides a compact way to
            select one option from a list.
          </p>
        </div>

        {/* Example Form */}
        <div className={styles.example}>
          <h3>Example: A Complete Form</h3>
          <pre>
            <code>
{`<form>
  <label for="name">Name:</label>
  <input type="text" id="name" placeholder="Enter your name">

  <label for="email">Email:</label>
  <input type="email" id="email" placeholder="Enter your email">

  <label>
    <input type="checkbox" name="subscribe"> Subscribe to newsletter
  </label>

  <p>Choose Gender:</p>
  <label><input type="radio" name="gender" value="male"> Male</label>
  <label><input type="radio" name="gender" value="female"> Female</label>

  <label for="country">Select Country:</label>
  <select id="country" name="country">
    <option value="india">India</option>
    <option value="usa">USA</option>
    <option value="uk">UK</option>
  </select>

  <input type="submit" value="Submit">
</form>`}
            </code>
          </pre>

          {/* Result */}
          <div className={styles.result}>
            <form>
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
              />

              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
              />

              <label className={styles.checkboxLabel}>
                <input type="checkbox" name="subscribe" /> Subscribe to
                newsletter
              </label>

              <p>Choose Gender:</p>
              <label className={styles.radioLabel}>
                <input type="radio" name="gender" value="male" /> Male
              </label>
              <label className={styles.radioLabel}>
                <input type="radio" name="gender" value="female" /> Female
              </label>

              <label htmlFor="country">Select Country:</label>
              <select id="country" name="country" className={styles.selectBox}>
                <option value="india">India</option>
                <option value="usa">USA</option>
                <option value="uk">UK</option>
              </select>

              <input type="submit" value="Submit" className={styles.submitBtn} />
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlForms;
