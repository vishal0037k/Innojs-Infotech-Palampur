import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssTables = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Tables</h1>
        <p className={styles.description}>
          CSS allows you to style HTML tables with borders, padding, background
          colors, hover effects, and even responsive designs.
        </p>

        {/* Basic Table */}
        <h2 className={styles.subtitle}>Basic Table</h2>
        <p className={styles.text}>
          By default, HTML tables have minimal styling. You can enhance them
          with <code>border</code> and <code>padding</code>.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`table, th, td {
  border: 1px solid black;
  padding: 8px;
}`}</pre>
          <div className={styles.resultBox}>
            <table style={{ border: "1px solid black", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Alice</td>
                  <td>24</td>
                </tr>
                <tr>
                  <td>Bob</td>
                  <td>28</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Border Collapse */}
        <h2 className={styles.subtitle}>Border Collapse</h2>
        <p className={styles.text}>
          The <code>border-collapse</code> property controls whether table
          borders are separated or collapsed.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`table {
  border-collapse: collapse;
}`}</pre>
          <div className={styles.resultBox}>
            <table style={{ border: "1px solid black", borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td>Collapsed border</td>
                  <td>Looks clean</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Striped Table */}
        <h2 className={styles.subtitle}>Striped Rows</h2>
        <p className={styles.text}>
          Use <code>:nth-child(even)</code> to create alternating row colors.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`tr:nth-child(even) {
  background-color: #f2f2f2;
}`}</pre>
          <div className={styles.resultBox}>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Emma</td>
                  <td>Designer</td>
                </tr>
                <tr style={{ backgroundColor: "#f2f2f2" }}>
                  <td>Liam</td>
                  <td>Developer</td>
                </tr>
                <tr>
                  <td>Sophia</td>
                  <td>Manager</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Hover Table */}
        <h2 className={styles.subtitle}>Hover Effect</h2>
        <p className={styles.text}>
          The <code>:hover</code> selector highlights a row when the user hovers
          over it.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`tr:hover {
  background-color: #ddd;
}`}</pre>
          <div className={styles.resultBox}>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <th>Country</th>
                  <th>Capital</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ cursor: "pointer" }}>
                  <td>India</td>
                  <td>New Delhi</td>
                </tr>
                <tr style={{ cursor: "pointer" }}>
                  <td>USA</td>
                  <td>Washington</td>
                </tr>
                <tr style={{ cursor: "pointer" }}>
                  <td>Japan</td>
                  <td>Tokyo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Responsive Table */}
        <h2 className={styles.subtitle}>Responsive Table</h2>
        <p className={styles.text}>
          Use <code>overflow-x: auto;</code> to make tables scrollable on small
          screens.
        </p>
        <div className={styles.exampleBlock}>
          <pre>{`.table-container {
  overflow-x: auto;
}`}</pre>
          <div
            className={styles.resultBox}
            style={{ overflowX: "auto", maxWidth: "100%" }}
          >
            <table style={{ borderCollapse: "collapse", minWidth: "500px" }}>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Category</th>
                  <th>Rating</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Laptop</td>
                  <td>$1000</td>
                  <td>In Stock</td>
                  <td>Electronics</td>
                  <td>⭐⭐⭐⭐</td>
                </tr>
                <tr>
                  <td>Chair</td>
                  <td>$150</td>
                  <td>Out of Stock</td>
                  <td>Furniture</td>
                  <td>⭐⭐⭐</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default CssTables;
