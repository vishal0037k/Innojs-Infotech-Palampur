import React from "react";
import styles from "./SqlMain.module.css";
import SqlHeader from "./SqlHeader";

const SqlDelete = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL DELETE Statement</h1>
        <p className={styles.description}>
          The SQL DELETE statement is used to remove existing records from a table.
          Use a WHERE clause to specify which rows should be deleted.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Basic Syntax</h2>
        <div className={styles.exampleBlock}>
          <pre>{`DELETE FROM table_name
WHERE condition;`}</pre>
        </div>

        {/* Example */}
        <h2 className={styles.subtitle}>Example</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Delete a single employee by ID
DELETE FROM Employees
WHERE EmployeeID = 101;

-- Delete all employees in a department
DELETE FROM Employees
WHERE Department = 'Sales';`}</pre>

          <div className={styles.resultBox}>
            <p>The first query removes the employee with EmployeeID 101.</p>
            <p>The second query deletes all employees in the Sales department.</p>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Always use a WHERE clause; otherwise, all records in the table will be deleted.</li>
          <li>You can delete multiple rows in a single statement by specifying the condition.</li>
          <li>Back up your data before performing delete operations.</li>
        </ul>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          The DELETE statement is essential for managing data in SQL databases. Proper use ensures that only intended records are removed.
        </p>
      </div>
    </>
  );
};

export default SqlDelete;
