import React from "react";
import SqlHeader from "./SqlHeader";
import styles from "./SqlMain.module.css";

const SqlViews = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>
      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Views</h1>
        <p className={styles.description}>
          A <strong>View</strong> is a virtual table in SQL. It is a saved query that can be treated as a table. Views simplify complex queries and enhance security by restricting access to specific columns or rows.
        </p>

        {/* Benefits */}
        <h2 className={styles.subtitle}>Benefits of Views</h2>
        <ul className={styles.list}>
          <li>Encapsulate complex queries for reuse.</li>
          <li>Restrict access to sensitive data.</li>
          <li>Simplify reporting and aggregation tasks.</li>
        </ul>

        {/* Example */}
        <h2 className={styles.subtitle}>Example: Creating a View</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Create a view for high salary employees
CREATE VIEW HighSalaryEmployees AS
SELECT name, department, salary
FROM employees
WHERE salary > 70000;

-- Query the view
SELECT * FROM HighSalaryEmployees;`}</pre>

          <div className={styles.resultBox}>
            <h3>Result:</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Salary</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John</td>
                  <td>IT</td>
                  <td>75000</td>
                </tr>
                <tr>
                  <td>Mary</td>
                  <td>HR</td>
                  <td>80000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Views do not store data physically (unless it’s a materialized view).</li>
          <li>They are helpful for security and abstraction.</li>
          <li>Modifications on views may be restricted depending on the database system.</li>
        </ul>
      </div>
    </>
  );
};

export default SqlViews;
