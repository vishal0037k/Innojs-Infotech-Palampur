import React from 'react';
import { Link } from 'react-router-dom'; 
import styles from './JavascriptHome.module.css';

const JavascriptHome = () => {
  return (
    <div className={styles.jsHomeLayout}>

      {/* Intro Section */}
      <div className={styles.jsContent}>
        <h1 className={styles.hc2}>JavaScript - The Programming Language of the Web</h1>
        <hr />
        <br />
        <p>
          Take your web development journey to the next level with <strong>JavaScript</strong> at 
          <strong> Innojs Infotech</strong>. After mastering HTML and CSS, it’s time to add 
          interactivity, logic, and functionality to your websites.
        </p>
        <p>
          At Innojs Infotech, we teach JavaScript step by step — from basics like 
          variables and functions to advanced concepts like DOM manipulation, 
          ES6+ features, and APIs. With JavaScript, you’ll be ready to create 
          dynamic, interactive, and professional web applications.
        </p>
      </div>

      {/* Cards Section */}
      <div className={styles.jsCards}>
        {/* Card 1 */}
        <div className={styles.jsCard}>
          <div className={`${styles.cardHeader} ${styles.gradientYellow}`}>
            <span className={styles.cardIcon}>⚡</span>
          </div>
          <h3>Start Learning JavaScript</h3>
          <p>
            Learn the core programming language of the web. 
            Build interactive websites, handle user actions, 
            and explore modern JavaScript techniques.
          </p>
          <Link to="/js-intro">
            <button className={`${styles.btn} ${styles.btnPrimary}`}>
              Click to Start
            </button>
          </Link>
        </div>

        {/* Card 2 */}
        <div className={styles.jsCard}>
          <div className={`${styles.cardHeader} ${styles.gradientOrange}`}>
            <span className={styles.cardIcon}>🏆</span>
          </div>
          <h3>Get Certified By Innojs Infotech</h3>
          <p>
            Showcase your programming expertise with an official 
            certification from Innojs Infotech. Advance your career 
            as a JavaScript developer.
          </p>
          <button className={`${styles.btn} ${styles.btnOutline}`}>Contact Us</button>
        </div>
      </div>
    </div>
  );
};

export default JavascriptHome;
