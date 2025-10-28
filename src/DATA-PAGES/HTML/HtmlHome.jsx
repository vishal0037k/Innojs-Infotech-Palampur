import React from 'react';
import { Link } from 'react-router-dom'; 
import styles from './Html.module.css';

const HtmlHome = () => {
  return (
    <div className={styles.htmlHomeLayout}>

      {/* Intro Section */}
      <div className={styles.htmlContent}>
         <h1 className={styles.hc1}>HTML - Hyper Text Markup Language</h1>
                <hr />
                <br />
        <p>
          Start your career in IT with <strong>Innojs Infotech</strong>.
          Begin your journey from the basics of <strong>HTML</strong>, 
          the language that provides the structure for every web page. 
          Learning HTML is the first step toward becoming a professional 
          web developer. With a solid foundation in HTML, you can explore 
          CSS, JavaScript, and modern frameworks with confidence.
        </p>
        <p>
          At Innojs Infotech, we help you grow step by step — from 
          understanding simple tags to building real-world web projects. 
          Whether you’re just starting or aiming for professional 
          certification, we’ve got you covered.
        </p>
      </div>

      {/* Cards Section */}
      <div className={styles.htmlCards}>
        {/* Card 1 */}
        <div className={styles.htmlCard}>
          <div className={`${styles.cardHeader} ${styles.gradientGreen}`}>
            <span className={styles.cardIcon}>📘</span>
          </div>
          <h3>Start Learning HTML</h3>
          <p>
         Kickstart your journey by learning the basics of HTML and steadily building the strong foundation of your web development career.
          </p>
         <Link to="/html-introduction">
            <button className={`${styles.btn} ${styles.btnPrimary}`}>
              Click to Start
            </button>
          </Link>
        </div>

        {/* Card 2 */}
        <div className={styles.htmlCard}>
          <div className={`${styles.cardHeader} ${styles.gradientBlue}`}>
            <span className={styles.cardIcon}>🎓</span>
          </div>
          <h3>Get Certified by Innojs Infotech</h3>
          <p>
            Showcase your skills with an official certification 
            from Innojs Infotech. Take the next step toward 
            becoming a professional developer.
          </p>
          <button className={`${styles.btn} ${styles.btnOutline}`}>Contact Us</button>
        </div>
      </div>
    </div>
  );
};

export default HtmlHome;
