import React from "react";
import SqlHeader from "./SqlHeader";
import styles from "./SqlMain.module.css";

const SqlGroupBy = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>
      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL GROUP BY Clause</h1>
        <p className={styles.description}>
          The <strong>GROUP BY</strong> clause in SQL is used to arrange identical data into groups. 
          It is commonly used with aggregate functions like <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, 
          <code>MAX</code>, and <code>MIN</code>.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Syntax</h2>
        <div className={styles.exampleBlock}>
          <pre>{`SELECT column1, aggregate_function(column2)
FROM table_name
WHERE condition
GROUP BY column1;`}</pre>
        </div>

        {/* Example */}
        <h2 className={styles.subtitle}>Example</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Count students in each class
SELECT class, COUNT(*) AS total_students
FROM students
GROUP BY class;`}</pre>

          <div className={styles.resultBox}>
            <h3>Result:</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Total Students</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>10</td>
                  <td>25</td>
                </tr>
                <tr>
                  <td>11</td>
                  <td>30</td>
                </tr>
                <tr>
                  <td>12</td>
                  <td>28</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>All selected columns must either be included in <code>GROUP BY</code> or used in an aggregate function.</li>
          <li>Can be combined with <code>ORDER BY</code> to sort the grouped results.</li>
          <li>Helps summarize data efficiently.</li>
        </ul>
      </div>
    </>
  );
};

export default SqlGroupBy;
