import React from "react";
import SqlHeader from "./SqlHeader";
import styles from "./SqlMain.module.css";

const SqlSubQueries = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>
      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Subqueries</h1>
        <p className={styles.description}>
          A <strong>Subquery</strong> is a query nested inside another SQL query. 
          Subqueries are used to perform intermediate calculations and return results 
          that the main query can use.
        </p>

        {/* Types of Subqueries */}
        <h2 className={styles.subtitle}>Types of Subqueries</h2>
        <ul className={styles.list}>
          <li><strong>Single-row subquery:</strong> Returns only one row.</li>
          <li><strong>Multiple-row subquery:</strong> Returns multiple rows.</li>
          <li><strong>Correlated subquery:</strong> References columns from the outer query.</li>
        </ul>

        {/* Example */}
        <h2 className={styles.subtitle}>Example: Single-row Subquery</h2>
        <div className={styles.exampleBlock}>
          <pre>{`SELECT name, salary
FROM employees
WHERE salary > (
  SELECT AVG(salary)
  FROM employees
);`}</pre>

          <div className={styles.resultBox}>
            <h3>Result:</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Salary</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John</td>
                  <td>75000</td>
                </tr>
                <tr>
                  <td>Mary</td>
                  <td>80000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Subqueries can be used in <code>SELECT</code>, <code>WHERE</code>, or <code>FROM</code> clauses.</li>
          <li>Correlated subqueries are executed once for each row in the outer query.</li>
          <li>Use subqueries to simplify complex queries.</li>
        </ul>
      </div>
    </>
  );
};

export default SqlSubQueries;
