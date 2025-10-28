import React from "react";
import SqlHeader from "./SqlHeader";
import styles from "./SqlMain.module.css";

const SqlFunctions = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Functions</h1>
        <p className={styles.description}>
          SQL functions are built-in operations that allow you to perform calculations, manipulate data, and return results from a query.
        </p>

        {/* Types of Functions */}
        <h2 className={styles.subtitle}>Types of SQL Functions</h2>
        <ul className={styles.list}>
          <li><strong>Aggregate Functions:</strong> Perform calculations on a set of values (e.g., <code>SUM</code>, <code>AVG</code>, <code>COUNT</code>, <code>MAX</code>, <code>MIN</code>).</li>
          <li><strong>String Functions:</strong> Manipulate string data (e.g., <code>CONCAT</code>, <code>UPPER</code>, <code>LOWER</code>, <code>SUBSTRING</code>).</li>
          <li><strong>Numeric Functions:</strong> Perform numeric operations (e.g., <code>ROUND</code>, <code>CEIL</code>, <code>FLOOR</code>, <code>ABS</code>).</li>
          <li><strong>Date & Time Functions:</strong> Work with date and time data (e.g., <code>NOW()</code>, <code>CURDATE()</code>, <code>DATE_ADD</code>).</li>
          <li><strong>Conversion Functions:</strong> Convert data types (e.g., <code>CAST</code>, <code>CONVERT</code>).</li>
        </ul>

        {/* Example */}
        <h2 className={styles.subtitle}>Example: Using Functions</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Aggregate function example
SELECT DepartmentID, COUNT(*) AS NumEmployees, AVG(Salary) AS AvgSalary
FROM Employees
GROUP BY DepartmentID;

-- String function example
SELECT CONCAT(FirstName, ' ', LastName) AS FullName FROM Employees;

-- Date function example
SELECT NOW() AS CurrentDateTime;`}</pre>

          <div className={styles.resultBox}>
            <h3>Result:</h3>
            <p>These queries calculate totals, manipulate strings, and display current date and time using SQL functions.</p>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Functions help reduce repetitive work and simplify complex queries.</li>
          <li>Some functions are database-specific, so always check your SQL version documentation.</li>
        </ul>
      </div>
    </>
  );
};

export default SqlFunctions;
