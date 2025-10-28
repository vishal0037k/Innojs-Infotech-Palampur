import React from "react";
import SqlHeader from "./SqlHeader";
import styles from "./SqlMain.module.css";

const SqlOrderBy = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>
      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL ORDER BY Clause</h1>
        <p className={styles.description}>
          The <strong>ORDER BY</strong> clause in SQL is used to sort the result-set 
          either in ascending (<code>ASC</code>) or descending (<code>DESC</code>) order. 
          By default, <code>ORDER BY</code> sorts in ascending order.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Syntax</h2>
        <div className={styles.exampleBlock}>
          <pre>{`SELECT column1, column2
FROM table_name
ORDER BY column1 ASC|DESC;`}</pre>
        </div>

        {/* Example */}
        <h2 className={styles.subtitle}>Example</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Sort students by age ascending
SELECT name, age
FROM students
ORDER BY age ASC;

-- Sort students by name descending
SELECT name, age
FROM students
ORDER BY name DESC;`}</pre>

          <div className={styles.resultBox}>
            <h3>Result:</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John</td>
                  <td>18</td>
                </tr>
                <tr>
                  <td>Alice</td>
                  <td>19</td>
                </tr>
                <tr>
                  <td>Bob</td>
                  <td>20</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Default order is ascending (<code>ASC</code>).</li>
          <li>You can order by multiple columns: <code>ORDER BY age ASC, name DESC;</code></li>
          <li><code>ORDER BY</code> always comes at the end of the SQL query.</li>
        </ul>
      </div>
    </>
  );
};

export default SqlOrderBy;
