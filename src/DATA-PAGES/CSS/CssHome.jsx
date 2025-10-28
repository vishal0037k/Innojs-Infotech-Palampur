import React from 'react';
import { Link } from 'react-router-dom'; 
import styles from './CssHome.module.css';

const CssHome = () => {
  return (
    <div className={styles.cssHomeLayout}>

      {/* Intro Section */}
      <div className={styles.cssContent}>
        <h1 className={styles.hc2}>CSS - Cascading Style Sheets</h1>
        <hr />
        <br />
        <p>
          Take your web development journey forward with <strong>CSS</strong> at 
          <strong> Innojs Infotech</strong>. After learning HTML, it’s time to make 
          web pages look beautiful, responsive, and modern. CSS controls the layout, 
          colors, fonts, spacing, and animations that bring websites to life.
        </p>
        <p>
          At Innojs Infotech, we teach CSS step by step — from styling basics 
          to advanced concepts like Flexbox, Grid, and Animations. With CSS, 
          you’ll gain the power to design attractive websites and create 
          professional web projects.
        </p>
      </div>

      {/* Cards Section */}
      <div className={styles.cssCards}>
        {/* Card 1 */}
        <div className={styles.cssCard}>
          <div className={`${styles.cardHeader} ${styles.gradientGreen}`}>
            <span className={styles.cardIcon}>🎨</span>
          </div>
          <h3>Start Learning CSS</h3>
          <p>
            Learn how to style and design web pages with CSS. 
            Build layouts, use colors, and explore modern design techniques 
            to make your websites stand out.
          </p>
          <Link to="/css-introduction">
            <button className={`${styles.btn} ${styles.btnPrimary}`}>
              Click to Start
            </button>
          </Link>
        </div>

        {/* Card 2 */}
        <div className={styles.cssCard}>
          <div className={`${styles.cardHeader} ${styles.gradientBlue}`}>
            <span className={styles.cardIcon}>📜</span>
          </div>
          <h3>Get Certified By Innojs Infotech</h3>
          <p>
            Showcase your styling expertise with an official 
            certification from Innojs Infotech. Advance toward 
            your professional web design career.
          </p>
          <button className={`${styles.btn} ${styles.btnOutline}`}>Contact Us</button>
        </div>
      </div>
    </div>
  );
};

export default CssHome;
