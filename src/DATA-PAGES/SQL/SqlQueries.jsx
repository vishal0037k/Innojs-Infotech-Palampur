import React from "react";
import styles from "./SqlMain.module.css";
import SqlHeader from "./SqlHeader";

const SqlQueries = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Queries</h1>
        <p className={styles.description}>
          SQL queries are used to interact with the database. You can retrieve, insert, update, or delete data using queries.
        </p>

        {/* Types of Queries */}
        <h2 className={styles.subtitle}>Common SQL Queries</h2>
        <ul className={styles.list}>
          <li>SELECT – Retrieve data from a table</li>
          <li>INSERT – Add new data to a table</li>
          <li>UPDATE – Modify existing data</li>
          <li>DELETE – Remove data from a table</li>
        </ul>

        {/* Example Queries */}
        <h2 className={styles.subtitle}>Example Queries</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Select all columns from Employees table
SELECT * FROM Employees;

-- Insert a new employee
INSERT INTO Employees (ID, Name, Department)
VALUES (4, 'David', 'Finance');

-- Update department of an employee
UPDATE Employees
SET Department = 'IT'
WHERE Name = 'Bob';

-- Delete an employee
DELETE FROM Employees
WHERE ID = 3;`}</pre>

          <div className={styles.resultBox}>
            <p>These examples demonstrate how to select, insert, update, and delete data in a SQL table.</p>
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          Mastering SQL queries is essential to manipulate and retrieve data from databases efficiently. Start with basic SELECT, 
          INSERT, UPDATE, DELETE statements, and gradually move to advanced queries involving joins, subqueries, and functions.
        </p>
      </div>
    </>
  );
};

export default SqlQueries;
