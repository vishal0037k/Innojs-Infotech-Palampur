import React from "react";
import SqlHeader from "./SqlHeader";
import styles from "./SqlMain.module.css";

const SqlIndexes = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Indexes</h1>
        <p className={styles.description}>
          An <strong>Index</strong> in SQL is a database object that improves the speed of data retrieval. Indexes allow the database to find rows faster without scanning the entire table.
        </p>

        {/* Benefits */}
        <h2 className={styles.subtitle}>Benefits of Indexes</h2>
        <ul className={styles.list}>
          <li>Speeds up query performance.</li>
          <li>Efficiently handles large tables.</li>
          <li>Helps in sorting and searching operations.</li>
        </ul>

        {/* Example */}
        <h2 className={styles.subtitle}>Example: Creating an Index</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Create an index on the 'name' column of employees table
CREATE INDEX idx_name ON employees(name);

-- Query using the index
SELECT * FROM employees WHERE name = 'John';`}</pre>

          <div className={styles.resultBox}>
            <h3>Result:</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Salary</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>John</td>
                  <td>IT</td>
                  <td>75000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Indexes improve read performance but can slow down write operations (INSERT, UPDATE, DELETE).</li>
          <li>Primary keys and unique constraints automatically create indexes.</li>
          <li>Choose indexed columns carefully to balance performance.</li>
        </ul>
      </div>
    </>
  );
};

export default SqlIndexes;
