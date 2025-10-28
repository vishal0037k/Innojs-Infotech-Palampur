import React from "react";
import SqlHeader from "./SqlHeader";
import styles from "./SqlMain.module.css";

const SqlConstraints = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Constraints</h1>
        <p className={styles.description}>
          <strong>Constraints</strong> are rules applied to table columns to ensure data integrity and consistency.
        </p>

        {/* Types of Constraints */}
        <h2 className={styles.subtitle}>Common SQL Constraints</h2>
        <ul className={styles.list}>
          <li><strong>NOT NULL:</strong> Ensures a column cannot have NULL values.</li>
          <li><strong>UNIQUE:</strong> Ensures all values in a column are unique.</li>
          <li><strong>PRIMARY KEY:</strong> Uniquely identifies each row in a table.</li>
          <li><strong>FOREIGN KEY:</strong> Maintains referential integrity between tables.</li>
          <li><strong>CHECK:</strong> Ensures values meet a specified condition.</li>
          <li><strong>DEFAULT:</strong> Assigns a default value if none is provided.</li>
        </ul>

        {/* Example */}
        <h2 className={styles.subtitle}>Example: Adding Constraints</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Create table with constraints
CREATE TABLE Employees (
  ID INT PRIMARY KEY,
  Name VARCHAR(50) NOT NULL,
  Email VARCHAR(100) UNIQUE,
  Salary DECIMAL(10,2) CHECK (Salary > 0),
  DepartmentID INT,
  CONSTRAINT fk_department FOREIGN KEY (DepartmentID)
    REFERENCES Departments(ID)
);`}</pre>

          <div className={styles.resultBox}>
            <h3>Result:</h3>
            <p>The table is created with all specified constraints ensuring data integrity.</p>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Constraints can be defined when creating a table or added later using ALTER TABLE.</li>
          <li>Proper use of constraints ensures your database maintains reliable and valid data.</li>
        </ul>
      </div>
    </>
  );
};

export default SqlConstraints;
