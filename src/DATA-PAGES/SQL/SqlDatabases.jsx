import React from "react";
import styles from "./SqlMain.module.css";
import SqlHeader from "./SqlHeader";

const SqlDatabases = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>Introduction to SQL Databases</h1>
        <p className={styles.description}>
          SQL databases, also known as relational databases, store data in structured tables with rows and columns. 
          Popular SQL databases include <strong>MySQL</strong>, <strong>PostgreSQL</strong>, <strong>SQLite</strong>, and <strong>Microsoft SQL Server</strong>.
        </p>

        {/* Why SQL Databases */}
        <h2 className={styles.subtitle}>Why Use SQL Databases?</h2>
        <ul className={styles.list}>
          <li>Organized storage of structured data</li>
          <li>Support for complex queries using SQL</li>
          <li>Data integrity and relationships between tables</li>
          <li>Efficient for large datasets</li>
          <li>Widely used in industry and supported by many tools</li>
        </ul>

        {/* Database Example */}
        <h2 className={styles.subtitle}>Example of a Database Table</h2>
        <div className={styles.exampleBlock}>
          <pre>{`Table: Students
+----+----------+-----------+
| ID | Name     | Age       |
+----+----------+-----------+
| 1  | Alice    | 21        |
| 2  | Bob      | 22        |
| 3  | Charlie  | 20        |
+----+----------+-----------+`}</pre>

          <div className={styles.resultBox}>
            <p>This table represents a basic "Students" database with columns for ID, Name, and Age.</p>
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          SQL databases provide a reliable way to store, manage, and query structured data. Understanding how to design 
          and interact with these databases is a critical skill for backend and full-stack development.
        </p>
      </div>
    </>
  );
};

export default SqlDatabases;
