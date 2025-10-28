import React from "react";
import styles from "./SqlMain.module.css";
import SqlHeader from "./SqlHeader";

const SqlInsert = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL INSERT Statement</h1>
        <p className={styles.description}>
          The SQL INSERT statement is used to add new records into a table. 
          You specify the table name and the values for each column.
        </p>

        {/* Syntax */}
        <h2 className={styles.subtitle}>Basic Syntax</h2>
        <div className={styles.exampleBlock}>
          <pre>{`INSERT INTO table_name (column1, column2, column3)
VALUES (value1, value2, value3);`}</pre>
        </div>

        {/* Example */}
        <h2 className={styles.subtitle}>Example</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Insert a new employee into the Employees table
INSERT INTO Employees (ID, Name, Department)
VALUES (4, 'David', 'Finance');`}</pre>

          <div className={styles.resultBox}>
            <p>After executing this query, a new row will be added to the Employees table.</p>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>You must provide values for all columns that do not allow NULL.</li>
          <li>Column order in INSERT must match the order of values.</li>
          <li>You can insert multiple rows in a single query by separating with commas.</li>
        </ul>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          The INSERT statement is fundamental for adding new data to your database. 
          Practice inserting single and multiple records to understand how data is added to tables.
        </p>
      </div>
    </>
  );
};

export default SqlInsert;
