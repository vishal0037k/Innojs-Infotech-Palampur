import React from "react";
import SqlHeader from "./SqlHeader";
import styles from "./SqlMain.module.css";

const SqlJoins = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>
      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Joins</h1>
        <p className={styles.description}>
          SQL <strong>JOINs</strong> are used to combine rows from two or more tables, 
          based on a related column between them. They help retrieve related data efficiently.
        </p>

        {/* Types of Joins */}
        <h2 className={styles.subtitle}>Types of Joins</h2>
        <ul className={styles.list}>
          <li><strong>INNER JOIN:</strong> Returns only the matching rows from both tables.</li>
          <li><strong>LEFT JOIN (LEFT OUTER JOIN):</strong> Returns all rows from the left table, and matched rows from the right table. Unmatched rows from the right table will be NULL.</li>
          <li><strong>RIGHT JOIN (RIGHT OUTER JOIN):</strong> Returns all rows from the right table, and matched rows from the left table. Unmatched rows from the left table will be NULL.</li>
          <li><strong>FULL JOIN (FULL OUTER JOIN):</strong> Returns all rows when there is a match in one of the tables. Unmatched rows will have NULLs.</li>
          <li><strong>CROSS JOIN:</strong> Returns the Cartesian product of the two tables.</li>
        </ul>

        {/* Example */}
        <h2 className={styles.subtitle}>Example: INNER JOIN</h2>
        <div className={styles.exampleBlock}>
          <pre>{`SELECT employees.name, departments.dept_name
FROM employees
INNER JOIN departments
ON employees.dept_id = departments.id;`}</pre>

          <div className={styles.resultBox}>
            <h3>Result:</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John</td>
                  <td>IT</td>
                </tr>
                <tr>
                  <td>Mary</td>
                  <td>HR</td>
                </tr>
                <tr>
                  <td>Steve</td>
                  <td>Finance</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Joins are used to retrieve related data from multiple tables.</li>
          <li>Always ensure the join condition is correct to avoid unintended results.</li>
          <li>Use <code>AS</code> to alias table or column names for readability.</li>
        </ul>
      </div>
    </>
  );
};

export default SqlJoins;
