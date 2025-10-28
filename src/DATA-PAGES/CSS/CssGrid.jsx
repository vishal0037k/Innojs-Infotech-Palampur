import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssGrid = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Grid</h1>
        <p className={styles.description}>
          CSS Grid Layout is a powerful two-dimensional layout system that
          allows you to design web layouts in rows and columns easily. Unlike
          Flexbox (which is one-dimensional), Grid works with both rows and
          columns simultaneously. Below are the most important properties of
          CSS Grid explained with examples and code.
        </p>

        {/* Display Grid */}
        <h2 className={styles.subtitle}>1. Display Grid</h2>
        <p className={styles.text}>
          To use Grid, set <code>display: grid;</code> on a container.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: grid;
}`}</pre>
          <div style={{ display: "grid", gap: "10px", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#4CAF50", padding: "20px" }}>1</div>
            <div style={{ background: "#2196F3", padding: "20px" }}>2</div>
            <div style={{ background: "#f44336", padding: "20px" }}>3</div>
          </div>
        </div>

        {/* Grid Template Columns */}
        <h2 className={styles.subtitle}>2. Grid Template Columns</h2>
        <p className={styles.text}>
          Defines how many columns and their width. You can use px, %, fr, or
          auto.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: grid;
  grid-template-columns: 100px 200px auto;
}`}</pre>
          <div style={{ display: "grid", gridTemplateColumns: "100px 200px auto", gap: "10px", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#673AB7", padding: "20px" }}>Col 1</div>
            <div style={{ background: "#009688", padding: "20px" }}>Col 2</div>
            <div style={{ background: "#FF9800", padding: "20px" }}>Col 3</div>
          </div>
        </div>

        {/* Grid Template Rows */}
        <h2 className={styles.subtitle}>3. Grid Template Rows</h2>
        <p className={styles.text}>
          Defines the height of rows in the grid.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: grid;
  grid-template-rows: 50px 100px auto;
}`}</pre>
          <div style={{ display: "grid", gridTemplateRows: "50px 100px auto", gap: "10px", background: "#eee", padding: "10px", height: "200px" }}>
            <div style={{ background: "#E91E63" }}>Row 1</div>
            <div style={{ background: "#9C27B0" }}>Row 2</div>
            <div style={{ background: "#00BCD4" }}>Row 3</div>
          </div>
        </div>

        {/* Gap */}
        <h2 className={styles.subtitle}>4. Gap</h2>
        <p className={styles.text}>
          Defines the space between rows and columns in the grid.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}`}</pre>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px", background: "#eee", padding: "10px" }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{ background: "#03A9F4", padding: "20px" }}>Item {i + 1}</div>
            ))}
          </div>
        </div>

        {/* Grid Column / Row Span */}
        <h2 className={styles.subtitle}>5. Grid Column and Row Span</h2>
        <p className={styles.text}>
          You can make elements span across multiple rows or columns using{" "}
          <code>grid-column</code> and <code>grid-row</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.item1 { grid-column: 1 / span 2; }
div.item2 { grid-row: 2 / span 2; }`}</pre>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", background: "#eee", padding: "10px" }}>
            <div style={{ background: "#4CAF50", padding: "20px", gridColumn: "1 / span 2" }}>Span 2 Cols</div>
            <div style={{ background: "#2196F3", padding: "20px" }}>B</div>
            <div style={{ background: "#f44336", padding: "20px", gridRow: "2 / span 2" }}>Span 2 Rows</div>
            <div style={{ background: "#FF9800", padding: "20px" }}>D</div>
            <div style={{ background: "#9C27B0", padding: "20px" }}>E</div>
          </div>
        </div>

        {/* Justify and Align Items */}
        <h2 className={styles.subtitle}>6. Justify & Align Items</h2>
        <p className={styles.text}>
          Controls how grid items are aligned inside their cells.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: center;
  align-items: center;
}`}</pre>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", justifyItems: "center", alignItems: "center", gap: "10px", background: "#eee", padding: "10px", height: "150px" }}>
            <div style={{ background: "#4CAF50", padding: "10px" }}>1</div>
            <div style={{ background: "#2196F3", padding: "10px" }}>2</div>
            <div style={{ background: "#f44336", padding: "10px" }}>3</div>
          </div>
        </div>

        {/* Justify and Align Content */}
        <h2 className={styles.subtitle}>7. Justify & Align Content</h2>
        <p className={styles.text}>
          Controls how the entire grid is aligned inside the container.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: grid;
  grid-template-columns: repeat(3, 100px);
  grid-template-rows: repeat(2, 100px);
  justify-content: space-evenly;
  align-content: center;
}`}</pre>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 100px)", gridTemplateRows: "repeat(2, 100px)", justifyContent: "space-evenly", alignContent: "center", gap: "10px", background: "#eee", padding: "10px", height: "300px" }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} style={{ background: "#FF5722", padding: "20px" }}>{i + 1}</div>
            ))}
          </div>
        </div>

        {/* Grid Areas */}
        <h2 className={styles.subtitle}>8. Grid Template Areas</h2>
        <p className={styles.text}>
          You can name areas of the grid and place items into them easily.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`div.container {
  display: grid;
  grid-template-areas:
    "header header header"
    "menu main sidebar"
    "footer footer footer";
  grid-template-columns: 1fr 2fr 1fr;
  grid-template-rows: auto 1fr auto;
}`}</pre>
          <div
            style={{
              display: "grid",
              gridTemplateAreas: `"header header header" "menu main sidebar" "footer footer footer"`,
              gridTemplateColumns: "1fr 2fr 1fr",
              gridTemplateRows: "auto 1fr auto",
              gap: "10px",
              background: "#eee",
              padding: "10px"
            }}
          >
            <div style={{ gridArea: "header", background: "#4CAF50", padding: "20px" }}>Header</div>
            <div style={{ gridArea: "menu", background: "#2196F3", padding: "20px" }}>Menu</div>
            <div style={{ gridArea: "main", background: "#f44336", padding: "20px" }}>Main</div>
            <div style={{ gridArea: "sidebar", background: "#FF9800", padding: "20px" }}>Sidebar</div>
            <div style={{ gridArea: "footer", background: "#9C27B0", padding: "20px" }}>Footer</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CssGrid;
