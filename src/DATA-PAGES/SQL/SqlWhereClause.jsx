import React from "react";
import styles from "./SqlMain.module.css";
import SqlHeader from "./SqlHeader";

const SqlWhereClause = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL WHERE Clause</h1>
        <p className={styles.description}>
          The SQL WHERE clause is used to filter records. It allows you to specify a condition, returning only the rows that satisfy that condition.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Basic Syntax</h2>
        <div className={styles.exampleBlock}>
          <pre>{`SELECT column1, column2, ...
FROM table_name
WHERE condition;`}</pre>
        </div>

        {/* Example */}
        <h2 className={styles.subtitle}>Example</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Select employees from the Sales department
SELECT * FROM Employees
WHERE Department = 'Sales';

-- Select employees with salary greater than 50000
SELECT Name, Salary
FROM Employees
WHERE Salary > 50000;`}</pre>

          <div className={styles.resultBox}>
            <p>The first query returns all employees in the Sales department.</p>
            <p>The second query returns the names and salaries of employees earning more than 50,000.</p>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
         <li>{'Use operators like =, >, <, >=, <=, <> in conditions.'}</li>
          <li>Multiple conditions can be combined with AND, OR, and NOT.</li>
          <li>The WHERE clause is crucial for filtering data in SELECT, UPDATE, and DELETE statements.</li>
        </ul>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          The WHERE clause helps you retrieve only the records you need, making your queries precise and efficient.
        </p>
      </div>
    </>
  );
};

export default SqlWhereClause;
