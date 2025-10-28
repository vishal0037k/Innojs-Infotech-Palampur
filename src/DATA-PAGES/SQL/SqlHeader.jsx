import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./SqlHeader.module.css"; // make a separate CSS file for SQL header if needed

const SqlHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={styles.wrapper}>
      {/* Toggle Button */}
      <button className={styles.toggleBtn} onClick={toggleSidebar}>
        {isOpen ? "✖ Close" : "☰ Menu"}
      </button>

      {/* Sidebar */}
      <div className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <h2 className={styles.title}>SQL Tutorials</h2>
        <hr />
        <ul className={styles.menu}>
          {/* SQL Basics */}
          <Link to="/sql-intro"><li>SQL Introduction</li></Link>
          <Link to="/sql-installation"><li>SQL Installation</li></Link>
          <Link to="/sql-database"><li>SQL Databases</li></Link>
          <Link to="/sql-tables"><li>SQL Tables</li></Link>
          <Link to="/sql-queries"><li>SQL Queries</li></Link>
          <Link to="/sql-insert"><li>SQL Insert Data</li></Link>
          <Link to="/sql-select"><li>SQL Select Data</li></Link>
          <Link to="/sql-update"><li>SQL Update Data</li></Link>
          <Link to="/sql-delete"><li>SQL Delete Data</li></Link>
          <Link to="/sql-where"><li>SQL WHERE Clause</li></Link>
          <Link to="/sql-order-by"><li>SQL ORDER BY</li></Link>
          <Link to="/sql-group-by"><li>SQL GROUP BY</li></Link>
          <Link to="/sql-joins"><li>SQL Joins</li></Link>
          <Link to="/sql-subqueries"><li>SQL Subqueries</li></Link>
          <Link to="/sql-views"><li>SQL Views</li></Link>
          <Link to="/sql-index"><li>SQL Indexes</li></Link>
          <Link to="/sql-constraints"><li>SQL Constraints</li></Link>
          <Link to="/sql-functions"><li>SQL Functions</li></Link>
          <Link to="/sql-triggers"><li>SQL Triggers</li></Link>
          <br />
          <hr />
          <h2>Advanced SQL Topics</h2>
          <hr />
          <br />
        </ul>
      </div>
    </div>
  );
};

export default SqlHeader;
