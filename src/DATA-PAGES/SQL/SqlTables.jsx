import React from "react";
import styles from "./SqlMain.module.css";
import SqlHeader from "./SqlHeader";

const SqlTables = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Tables</h1>
        <p className={styles.description}>
          In SQL, a table is a collection of related data organized in rows and columns. Tables are the core structure of a database.
        </p>

        {/* Why Tables */}
        <h2 className={styles.subtitle}>Why Use Tables?</h2>
        <ul className={styles.list}>
          <li>Store structured data efficiently</li>
          <li>Establish relationships between different data sets</li>
          <li>Enable complex queries with SQL</li>
          <li>Ensure data integrity and consistency</li>
        </ul>

        {/* Example Table */}
        <h2 className={styles.subtitle}>Example Table</h2>
        <div className={styles.exampleBlock}>
          <pre>{`Table: Employees
+----+------------+----------------+
| ID | Name       | Department     |
+----+------------+----------------+
| 1  | Alice      | HR             |
| 2  | Bob        | IT             |
| 3  | Charlie    | Marketing      |
+----+------------+----------------+`}</pre>

          <div className={styles.resultBox}>
            <p>This is a simple "Employees" table with columns for ID, Name, and Department.</p>
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          SQL tables are essential for organizing and managing data. Learning how to create, modify, and query tables is fundamental 
          to becoming proficient in SQL and relational database management.
        </p>
      </div>
    </>
  );
};

export default SqlTables;
