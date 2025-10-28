import React from "react";
import styles from "./SqlMain.module.css";
import SqlHeader from "./SqlHeader";

const SqlSelect = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL SELECT Statement</h1>
        <p className={styles.description}>
          The SQL SELECT statement is used to query and retrieve data from one or more tables in a database.
          It allows you to specify which columns to retrieve and optionally filter the rows.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Basic Syntax</h2>
        <div className={styles.exampleBlock}>
          <pre>{`SELECT column1, column2, ...
FROM table_name
WHERE condition
ORDER BY column;`}</pre>
        </div>

        {/* Example */}
        <h2 className={styles.subtitle}>Example</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Retrieve all columns for all employees
SELECT * FROM Employees;

-- Retrieve only Name and Department of employees in the Sales department
SELECT Name, Department
FROM Employees
WHERE Department = 'Sales'
ORDER BY Name;`}</pre>

          <div className={styles.resultBox}>
            <p>The first query returns all rows and columns from the Employees table.</p>
            <p>The second query returns only Name and Department for employees in the Sales department, sorted by Name.</p>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Use <code>*</code> to select all columns.</li>
          <li>The WHERE clause filters rows based on conditions.</li>
          <li>ORDER BY allows sorting results by one or more columns.</li>
          <li>You can use functions, joins, and aggregations in SELECT statements.</li>
        </ul>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          SELECT is the most commonly used SQL statement. Understanding how to query and filter data is essential for working with any relational database.
        </p>
      </div>
    </>
  );
};

export default SqlSelect;
