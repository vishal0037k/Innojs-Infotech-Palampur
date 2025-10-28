import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssResponsive = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Responsive Design</h1>
        <p className={styles.description}>
          Responsive design ensures that web pages look good on all devices
          (desktops, tablets, and mobile phones). It uses flexible layouts,
          fluid images, and media queries to adapt the content based on the
          screen size. Below are some key techniques with examples.
        </p>

        {/* Fluid Layout */}
        <h2 className={styles.subtitle}>1. Fluid Layouts</h2>
        <p className={styles.text}>
          Instead of fixed widths in pixels, use percentages or <code>auto</code> so
          elements scale with the screen size.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  width: 90%;
  margin: auto;
}`}</pre>
          <div style={{ width: "90%", background: "#4CAF50", padding: "20px", color: "#fff" }}>
            This box takes 90% width (fluid layout).
          </div>
        </div>

        {/* Responsive Images */}
        <h2 className={styles.subtitle}>2. Responsive Images</h2>
        <p className={styles.text}>
          Use <code>max-width: 100%</code> to ensure images shrink when the
          screen gets smaller but don’t stretch beyond their original size.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`img {
  max-width: 100%;
  height: auto;
}`}</pre>
          <img
            src="https://via.placeholder.com/500x200"
            alt="Responsive Example"
            style={{ maxWidth: "100%", height: "auto", border: "2px solid #ddd" }}
          />
        </div>

        {/* Media Queries */}
        <h2 className={styles.subtitle}>3. Media Queries</h2>
        <p className={styles.text}>
          Media queries apply different styles depending on screen width,
          height, orientation, or device type.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`@media (max-width: 600px) {
  body {
    background-color: lightblue;
  }
}`}</pre>
          <div style={{ border: "1px solid #ccc", padding: "10px" }}>
            <p>
              Resize the browser window to less than <b>600px</b> and the body
              background will change (try it in your project).
            </p>
          </div>
        </div>

        {/* Responsive Navigation */}
        <h2 className={styles.subtitle}>4. Responsive Navigation</h2>
        <p className={styles.text}>
          You can make navigation menus adapt by stacking links vertically on
          small screens.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`nav ul {
  display: flex;
  list-style: none;
}

@media (max-width: 600px) {
  nav ul {
    flex-direction: column;
  }
}`}</pre>
          <nav style={{ border: "1px solid #ddd", padding: "10px" }}>
            <ul style={{ display: "flex", gap: "15px", listStyle: "none", padding: 0, margin: 0 }}>
              <li style={{ background: "#2196F3", padding: "10px", color: "#fff" }}>Home</li>
              <li style={{ background: "#f44336", padding: "10px", color: "#fff" }}>About</li>
              <li style={{ background: "#FF9800", padding: "10px", color: "#fff" }}>Contact</li>
            </ul>
          </nav>
        </div>

        {/* Grid Example */}
        <h2 className={styles.subtitle}>5. Responsive Grid Example</h2>
        <p className={styles.text}>
          CSS Grid can be made responsive with <code>auto-fit</code> and{" "}
          <code>minmax()</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));`}</pre>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "10px",
              marginTop: "10px"
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{ background: "#673AB7", color: "#fff", padding: "20px" }}>
                Item {i + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary of Responsive Design</h2>
        <ul className={styles.text}>
          <li>Use percentages instead of fixed units.</li>
          <li>Make images fluid with <code>max-width: 100%;</code>.</li>
          <li>Apply different layouts with media queries.</li>
          <li>Use Flexbox/Grid for adaptive layouts.</li>
          <li>Test on multiple devices for best results.</li>
        </ul>
      </div>
    </>
  );
};

export default CssResponsive;
