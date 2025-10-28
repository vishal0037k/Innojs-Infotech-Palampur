import React from "react";
import styles from "./SqlMain.module.css";
import SqlHeader from "./SqlHeader";

const SqlInstallation = () => {
  return (
    <>
      <div className="header">
        <SqlHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>Installing SQL</h1>
        <p className={styles.description}>
          Before you can start using SQL, you need a relational database system installed. 
          Popular choices include <strong>MySQL</strong>, <strong>PostgreSQL</strong>, and <strong>SQLite</strong>. 
          Installation steps vary slightly depending on the system and your operating system.
        </p>

        {/* Why Install SQL */}
        <h2 className={styles.subtitle}>Why Installation is Important?</h2>
        <ul className={styles.list}>
          <li>Enable practice with SQL queries on your local machine</li>
          <li>Test and develop databases efficiently</li>
          <li>Learn database management and administration skills</li>
        </ul>

        {/* Installation Steps */}
        <h2 className={styles.subtitle}>Steps to Install MySQL (Example)</h2>
        <div className={styles.exampleBlock}>
          <pre>{`1. Download MySQL installer from https://dev.mysql.com/downloads/
2. Run the installer and choose "Developer Default"
3. Follow the prompts to install MySQL Server and Workbench
4. Set a root password
5. Test installation by opening MySQL Workbench and connecting to the server`}</pre>

          <div className={styles.resultBox}>
            <p>
              After installation, you can open MySQL Workbench or terminal to execute SQL queries.
            </p>
          </div>
        </div>

        {/* Additional Tips */}
        <h2 className={styles.subtitle}>Tips</h2>
        <ul className={styles.list}>
          <li>Always remember your root password</li>
          <li>Use Workbench or any GUI tool for easier database management</li>
          <li>Keep your SQL software updated for latest features and security</li>
        </ul>
      </div>
    </>
  );
};

export default SqlInstallation;
