import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssFlexBox = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Flexbox</h1>
        <p className={styles.description}>
          Flexbox (Flexible Box Layout) is a powerful CSS layout system that
          makes it easier to design flexible and responsive layouts. It allows
          you to control the alignment, spacing, direction, and size of items in
          a container. Below are the important properties of Flexbox explained
          with examples and code.
        </p>

        {/* Display Flex */}
        <h2 className={styles.subtitle}>1. Display Flex</h2>
        <p className={styles.text}>
          Set <code>display: flex;</code> on a container to activate flexbox.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: flex;
}`}</pre>
          <div style={{ display: "flex", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#4CAF50", padding: "20px", margin: "5px" }}>1</div>
            <div style={{ background: "#2196F3", padding: "20px", margin: "5px" }}>2</div>
            <div style={{ background: "#f44336", padding: "20px", margin: "5px" }}>3</div>
          </div>
        </div>

        {/* Flex Direction */}
        <h2 className={styles.subtitle}>2. Flex Direction</h2>
        <p className={styles.text}>
          Defines direction: <code>row</code>, <code>row-reverse</code>,{" "}
          <code>column</code>, <code>column-reverse</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: flex;
  flex-direction: column;
}`}</pre>
          <div style={{ display: "flex", flexDirection: "column", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#673AB7", padding: "20px", margin: "5px" }}>A</div>
            <div style={{ background: "#009688", padding: "20px", margin: "5px" }}>B</div>
            <div style={{ background: "#FF9800", padding: "20px", margin: "5px" }}>C</div>
          </div>
        </div>

        {/* Flex Wrap */}
        <h2 className={styles.subtitle}>3. Flex Wrap</h2>
        <p className={styles.text}>
          Controls wrapping of items: <code>nowrap</code>, <code>wrap</code>,{" "}
          <code>wrap-reverse</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: flex;
  flex-wrap: wrap;
}`}</pre>
          <div style={{ display: "flex", flexWrap: "wrap", background: "#eee", padding: "10px" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{ background: "#03A9F4", padding: "20px", margin: "5px", width: "100px" }}>
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Justify Content */}
        <h2 className={styles.subtitle}>4. Justify Content</h2>
        <p className={styles.text}>
          Aligns items horizontally: <code>flex-start</code>,{" "}
          <code>center</code>, <code>flex-end</code>, <code>space-between</code>
          , <code>space-around</code>, <code>space-evenly</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: flex;
  justify-content: space-between;
}`}</pre>
          <div style={{ display: "flex", justifyContent: "space-between", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#E91E63", padding: "20px", margin: "5px" }}>X</div>
            <div style={{ background: "#9C27B0", padding: "20px", margin: "5px" }}>Y</div>
            <div style={{ background: "#00BCD4", padding: "20px", margin: "5px" }}>Z</div>
          </div>
        </div>

        {/* Align Items */}
        <h2 className={styles.subtitle}>5. Align Items</h2>
        <p className={styles.text}>
          Aligns items vertically: <code>stretch</code>,{" "}
          <code>flex-start</code>, <code>center</code>, <code>flex-end</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: flex;
  align-items: center;
}`}</pre>
          <div style={{ display: "flex", alignItems: "center", height: "150px", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#4CAF50", padding: "20px", margin: "5px" }}>One</div>
            <div style={{ background: "#FF9800", padding: "10px", margin: "5px" }}>Two</div>
            <div style={{ background: "#2196F3", padding: "30px", margin: "5px" }}>Three</div>
          </div>
        </div>

        {/* Order */}
        <h2 className={styles.subtitle}>6. Order</h2>
        <p className={styles.text}>Controls the order of items.</p>
        <div className={styles.exampleBlock}>
          <pre>{`div.item1 { order: 2; }
div.item2 { order: 3; }
div.item3 { order: 1; }`}</pre>
          <div style={{ display: "flex", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#f44336", padding: "20px", margin: "5px", order: 2 }}>1</div>
            <div style={{ background: "#2196F3", padding: "20px", margin: "5px", order: 3 }}>2</div>
            <div style={{ background: "#4CAF50", padding: "20px", margin: "5px", order: 1 }}>3</div>
          </div>
        </div>

        {/* Flex Grow */}
        <h2 className={styles.subtitle}>7. Flex Grow</h2>
        <p className={styles.text}>Defines how much an item will grow.</p>
        <div className={styles.exampleBlock}>
          <pre>{`div.item1 { flex-grow: 1; }
div.item2 { flex-grow: 2; }
div.item3 { flex-grow: 1; }`}</pre>
          <div style={{ display: "flex", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#9C27B0", padding: "20px", margin: "5px", flexGrow: 1 }}>Grow 1</div>
            <div style={{ background: "#FFEB3B", padding: "20px", margin: "5px", flexGrow: 2 }}>Grow 2</div>
            <div style={{ background: "#03A9F4", padding: "20px", margin: "5px", flexGrow: 1 }}>Grow 1</div>
          </div>
        </div>

        {/* Flex Shrink */}
        <h2 className={styles.subtitle}>8. Flex Shrink</h2>
        <p className={styles.text}>Defines how much an item will shrink.</p>
        <div className={styles.exampleBlock}>
          <pre>{`div.item1 { flex-shrink: 1; }
div.item2 { flex-shrink: 3; }
div.item3 { flex-shrink: 1; }`}</pre>
          <div style={{ display: "flex", width: "400px", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#673AB7", padding: "20px", margin: "5px", flexShrink: 1, width: "300px" }}>Shrink 1</div>
            <div style={{ background: "#FF9800", padding: "20px", margin: "5px", flexShrink: 3, width: "300px" }}>Shrink 3</div>
            <div style={{ background: "#009688", padding: "20px", margin: "5px", flexShrink: 1, width: "300px" }}>Shrink 1</div>
          </div>
        </div>

        {/* Flex Basis */}
        <h2 className={styles.subtitle}>9. Flex Basis</h2>
        <p className={styles.text}>
          Defines the initial size of an item before free space is distributed.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.item1 { flex-basis: 150px; }
div.item2 { flex-basis: 200px; }
div.item3 { flex-basis: 100px; }`}</pre>
          <div style={{ display: "flex", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#4CAF50", margin: "5px", padding: "20px", flexBasis: "150px" }}>150px</div>
            <div style={{ background: "#FF5722", margin: "5px", padding: "20px", flexBasis: "200px" }}>200px</div>
            <div style={{ background: "#2196F3", margin: "5px", padding: "20px", flexBasis: "100px" }}>100px</div>
          </div>
        </div>

        {/* Align Self */}
        <h2 className={styles.subtitle}>10. Align Self</h2>
        <p className={styles.text}>
          Overrides <code>align-items</code> for individual items.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.item1 { align-self: auto; }
div.item2 { align-self: flex-start; }
div.item3 { align-self: flex-end; }`}</pre>
          <div style={{ display: "flex", alignItems: "center", height: "200px", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#4CAF50", padding: "20px", margin: "5px" }}>Default</div>
            <div style={{ background: "#FF9800", padding: "20px", margin: "5px", alignSelf: "flex-start" }}>Top</div>
            <div style={{ background: "#2196F3", padding: "20px", margin: "5px", alignSelf: "flex-end" }}>Bottom</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CssFlexBox;
