import React from "react";
import styles from "./SqlMain.module.css"; // SQL CSS
import SqlHeader from "./SqlHeader";

const SqlIntro = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Introduction</h1>
        <p className={styles.description}>
          SQL (Structured Query Language) is a standard programming language used to manage and manipulate relational databases. 
          It allows you to create, read, update, and delete data efficiently. SQL is essential for backend development and data analysis.
        </p>

        {/* Why Use SQL */}
        <h2 className={styles.subtitle}>Why Use SQL?</h2>
        <ul className={styles.list}>
          <li>Retrieve and manipulate data from databases</li>
          <li>Perform complex queries easily</li>
          <li>Filter, sort, and group data</li>
          <li>Manage large datasets efficiently</li>
          <li>Works with almost all relational database systems (MySQL, PostgreSQL, SQL Server)</li>
        </ul>

        {/* Example */}
        <h2 className={styles.subtitle}>Basic Example</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Create a table
CREATE TABLE Users (
  id INT PRIMARY KEY,
  name VARCHAR(50),
  email VARCHAR(50)
);

-- Insert data
INSERT INTO Users (id, name, email)
VALUES (1, 'John Doe', 'john@example.com');

-- Retrieve data
SELECT * FROM Users;`}</pre>

          <div className={styles.resultBox}>
            <p>
              Result: <br />
              id | name      | email <br />
              1  | John Doe  | john@example.com
            </p>
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <p className={styles.text}>
          SQL is a powerful tool to interact with relational databases. Learning SQL enables you to efficiently store, retrieve, and manage data, which is crucial for backend development, data analysis, and data-driven applications.
        </p>
      </div>
    </>
  );
};

export default SqlIntro;
