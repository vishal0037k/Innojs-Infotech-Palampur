import React from "react";
import SqlHeader from "./SqlHeader";
import styles from "./SqlMain.module.css";

const SqlTriggers = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>SQL Triggers</h1>
        <p className={styles.description}>
          SQL triggers are special procedures that are automatically executed in response to certain events on a table or view, such as insert, update, or delete.
        </p>

        {/* Types of Triggers */}
        <h2 className={styles.subtitle}>Types of SQL Triggers</h2>
        <ul className={styles.list}>
          <li><strong>BEFORE Trigger:</strong> Executes before an insert, update, or delete operation.</li>
          <li><strong>AFTER Trigger:</strong> Executes after an insert, update, or delete operation.</li>
          <li><strong>INSTEAD OF Trigger:</strong> Replaces the triggering operation (commonly used with views).</li>
        </ul>

        {/* Example */}
        <h2 className={styles.subtitle}>Example: Using a Trigger</h2>
        <div className={styles.exampleBlock}>
          <pre>{`-- Trigger to log employee insertions
CREATE TRIGGER trg_after_insert_employee
AFTER INSERT ON Employees
FOR EACH ROW
BEGIN
  INSERT INTO EmployeeLog(EmployeeID, Action, ActionDate)
  VALUES (NEW.EmployeeID, 'INSERT', NOW());
END;`}</pre>

          <div className={styles.resultBox}>
            <h3>Result:</h3>
            <p>
              This trigger automatically logs each new employee added to the Employees table into the EmployeeLog table.
            </p>
          </div>
        </div>

        {/* Notes */}
        <h2 className={styles.subtitle}>Notes</h2>
        <ul className={styles.list}>
          <li>Triggers help enforce business rules and maintain data integrity.</li>
          <li>Use triggers carefully to avoid performance issues.</li>
        </ul>
      </div>
    </>
  );
};

export default SqlTriggers;
