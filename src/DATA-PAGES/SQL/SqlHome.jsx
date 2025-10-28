import React from 'react';
import { Link } from 'react-router-dom';
import styles from './SqlHome.module.css';

const SqlHome = () => {
  return (
    <div className={styles.sqlHomeLayout}>

      {/* Intro Section */}
      <div className={styles.sqlContent}>
        <h1 className={styles.hc2}>SQL - Master the Language of Databases</h1>
        <hr />
        <br />
        <p>
          Learn how to efficiently manage and query databases with <strong>SQL</strong> at 
          <strong> Innojs Infotech</strong>. After understanding backend basics, SQL helps you organize, retrieve, and manipulate data.
        </p>
        <p>
          At Innojs Infotech, we cover SQL step by step — from basic SELECT statements and filtering to advanced joins, indexing, and stored procedures. Build a solid foundation in relational databases and prepare for real-world applications.
        </p>
      </div>

      {/* Cards Section */}
      <div className={styles.sqlCards}>
        {/* Card 1 */}
        <div className={styles.sqlCard}>
          <div className={`${styles.cardHeader} ${styles.gradientBlue}`}>
            <span className={styles.cardIcon}>🗄️</span>
          </div>
          <h3>Start Learning SQL</h3>
          <p>
            Understand database fundamentals, perform queries, 
            join tables, and work with relational data effectively.
          </p>
          <Link to="/sql-intro">
            <button className={`${styles.btn} ${styles.btnPrimary}`}>
              Click to Start
            </button>
          </Link>
        </div>

        {/* Card 2 */}
        <div className={styles.sqlCard}>
          <div className={`${styles.cardHeader} ${styles.gradientCyan}`}>
            <span className={styles.cardIcon}>🏅</span>
          </div>
          <h3>Get Certified By Innojs Infotech</h3>
          <p>
            Showcase your SQL skills with an official certification from 
            Innojs Infotech. Boost your career in database management and backend development.
          </p>
          <button className={`${styles.btn} ${styles.btnOutline}`}>Contact Us</button>
        </div>
      </div>
    </div>
  );
};

export default SqlHome;
