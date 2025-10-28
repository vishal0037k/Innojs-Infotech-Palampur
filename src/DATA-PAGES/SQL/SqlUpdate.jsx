import React from "react";
import styles from "./SqlMain.module.css";
import SqlHeader from "./SqlHeader";

const SqlUpdate = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL UPDATE Statement</h1>
        <p className={styles.description}>
          The SQL UPDATE statement is used to modify existing records in a table.
          You can update one or more columns and filter the rows using a WHERE clause.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Basic Syntax</h2>
        <div className={styles.exampleBlock}>
          <pre>{`UPDATE table_name
SET column1 = value1, column2 = value2, ...
WHERE condition;`}</pre>
        </div>

        {/* Example */}
        <h2 className={styles.subtitle}>Example</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Update the salary of an employee
UPDATE Employees
SET Salary = 50000
WHERE EmployeeID = 101;

-- Update department for multiple employees
UPDATE Employees
SET Department = 'Marketing'
WHERE Department = 'Sales';`}</pre>

          <div className={styles.resultBox}>
            <p>The first query updates the Salary column for the employee with EmployeeID 101.</p>
            <p>The second query changes the Department for all employees currently in the Sales department to Marketing.</p>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Always use a WHERE clause to avoid updating all rows unintentionally.</li>
          <li>You can update multiple columns in a single statement.</li>
          <li>Ensure proper backup before performing bulk updates.</li>
        </ul>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          The UPDATE statement is essential for modifying data in relational databases. Mastering it ensures that you can manage and maintain data accurately.
        </p>
      </div>
    </>
  );
};

export default SqlUpdate;
