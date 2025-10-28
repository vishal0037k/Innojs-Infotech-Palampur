import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssNavbar = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Navigation Bar</h1>
        <p className={styles.description}>
          A navigation bar (or navbar) is a set of links usually placed at the top of a page 
          for easy navigation. In CSS, navbars can be created using <code>&lt;ul&gt;</code> and 
          <code>&lt;li&gt;</code> elements with custom styles.
        </p>

        {/* Example 1 */}
        <h2 className={styles.subtitle}>1. Horizontal Navigation Bar</h2>
        <p className={styles.text}>
          A simple horizontal navigation bar using <code>display: inline-block</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  background: #333;
  overflow: hidden;
}

li {
  display: inline-block;
}

li a {
  color: white;
  text-decoration: none;
  padding: 14px 20px;
  display: block;
}

li a:hover {
  background: #111;
}`}</pre>

          <ul style={{ listStyleType: "none", margin: 0, padding: 0, background: "#333", overflow: "hidden" }}>
            <li style={{ display: "inline-block" }}>
              <a href="#" style={{ color: "white", textDecoration: "none", padding: "14px 20px", display: "block" }}>Home</a>
            </li>
            <li style={{ display: "inline-block" }}>
              <a href="#" style={{ color: "white", textDecoration: "none", padding: "14px 20px", display: "block" }}>About</a>
            </li>
            <li style={{ display: "inline-block" }}>
              <a href="#" style={{ color: "white", textDecoration: "none", padding: "14px 20px", display: "block" }}>Services</a>
            </li>
            <li style={{ display: "inline-block" }}>
              <a href="#" style={{ color: "white", textDecoration: "none", padding: "14px 20px", display: "block" }}>Contact</a>
            </li>
          </ul>
        </div>

        {/* Example 2 */}
        <h2 className={styles.subtitle}>2. Vertical Navigation Bar</h2>
        <p className={styles.text}>
          Vertical navbars are commonly used for side menus.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  width: 200px;
  background: #f1f1f1;
}

li a {
  display: block;
  padding: 12px;
  text-decoration: none;
  color: black;
}

li a:hover {
  background: #555;
  color: white;
}`}</pre>

          <ul style={{ listStyleType: "none", margin: 0, padding: 0, width: "200px", background: "#f1f1f1" }}>
            <li>
              <a href="#" style={{ display: "block", padding: "12px", textDecoration: "none", color: "black" }}>Home</a>
            </li>
            <li>
              <a href="#" style={{ display: "block", padding: "12px", textDecoration: "none", color: "black" }}>About</a>
            </li>
            <li>
              <a href="#" style={{ display: "block", padding: "12px", textDecoration: "none", color: "black" }}>Services</a>
            </li>
            <li>
              <a href="#" style={{ display: "block", padding: "12px", textDecoration: "none", color: "black" }}>Contact</a>
            </li>
          </ul>
        </div>

        {/* Example 3 */}
        <h2 className={styles.subtitle}>3. Sticky Navigation Bar</h2>
        <p className={styles.text}>
          A sticky navbar stays at the top of the page when scrolling.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  background: #333;
  position: sticky;
  top: 0;
}

li {
  display: inline-block;
}

li a {
  color: white;
  padding: 14px 20px;
  text-decoration: none;
  display: block;
}

li a:hover {
  background: #111;
}`}</pre>

          <ul style={{ listStyleType: "none", margin: 0, padding: 0, background: "#333", position: "sticky", top: 0 }}>
            <li style={{ display: "inline-block" }}>
              <a href="#" style={{ color: "white", textDecoration: "none", padding: "14px 20px", display: "block" }}>Home</a>
            </li>
            <li style={{ display: "inline-block" }}>
              <a href="#" style={{ color: "white", textDecoration: "none", padding: "14px 20px", display: "block" }}>About</a>
            </li>
            <li style={{ display: "inline-block" }}>
              <a href="#" style={{ color: "white", textDecoration: "none", padding: "14px 20px", display: "block" }}>Blog</a>
            </li>
            <li style={{ display: "inline-block" }}>
              <a href="#" style={{ color: "white", textDecoration: "none", padding: "14px 20px", display: "block" }}>Contact</a>
            </li>
          </ul>
        </div>

        {/* Example 4 */}
        <h2 className={styles.subtitle}>4. Horizontal Navbar (Right-Aligned)</h2>
        <p className={styles.text}>
          You can float links to the right to make login or signup buttons separate.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  background: #333;
  overflow: hidden;
}

li {
  float: left;
}

li.right {
  float: right;
}

li a {
  display: block;
  padding: 14px 20px;
  color: white;
  text-decoration: none;
}

li a:hover {
  background: #111;
}`}</pre>

          <ul style={{ listStyleType: "none", margin: 0, padding: 0, background: "#333", overflow: "hidden" }}>
            <li style={{ float: "left" }}>
              <a href="#" style={{ display: "block", padding: "14px 20px", color: "white", textDecoration: "none" }}>Home</a>
            </li>
            <li style={{ float: "left" }}>
              <a href="#" style={{ display: "block", padding: "14px 20px", color: "white", textDecoration: "none" }}>About</a>
            </li>
            <li style={{ float: "left" }}>
              <a href="#" style={{ display: "block", padding: "14px 20px", color: "white", textDecoration: "none" }}>Services</a>
            </li>
            <li className="right" style={{ float: "right" }}>
              <a href="#" style={{ display: "block", padding: "14px 20px", color: "white", textDecoration: "none" }}>Login</a>
            </li>
          </ul>
        </div>

        {/* Example 5 */}
        <h2 className={styles.subtitle}>5. Vertical Navbar (Active Link Highlight)</h2>
        <p className={styles.text}>
          You can highlight the current page with an <code>.active</code> class.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  width: 200px;
  background: #f1f1f1;
}

li a {
  display: block;
  padding: 12px;
  text-decoration: none;
  color: black;
}

li a.active {
  background: #04AA6D;
  color: white;
}

li a:hover:not(.active) {
  background: #555;
  color: white;
}`}</pre>

          <ul style={{ listStyleType: "none", margin: 0, padding: 0, width: "200px", background: "#f1f1f1" }}>
            <li>
              <a href="#" className="active" style={{ display: "block", padding: "12px", textDecoration: "none", color: "white", background: "#04AA6D" }}>Home</a>
            </li>
            <li>
              <a href="#" style={{ display: "block", padding: "12px", textDecoration: "none", color: "black" }}>About</a>
            </li>
            <li>
              <a href="#" style={{ display: "block", padding: "12px", textDecoration: "none", color: "black" }}>Blog</a>
            </li>
            <li>
              <a href="#" style={{ display: "block", padding: "12px", textDecoration: "none", color: "black" }}>Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default CssNavbar;
