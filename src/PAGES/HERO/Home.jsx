import React from 'react';
import './home.css';
import logo from '../../assets/favicon-logo.png'; 

const Home = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <img src={logo} alt="Innojs Infotech Logo" className="company-logo" />
        <h1>Innojs Infotech Pvt. Ltd.</h1>
        <h2>Palampur Branch</h2>
        <p className="tagline">Innovating the Future with Technology</p>
      </header>

      <section className="home-content">
        <p>
          Welcome to <strong>Innojs Infotech Pvt. Ltd.</strong>, Palampur Branch — 
          a hub of creativity and innovation where we specialize in modern web 
          and software development solutions. Our team is passionate about 
          building scalable, user-friendly digital experiences for businesses 
          across industries.
        </p>

        <p>
          From full-stack web development to mobile app solutions and digital marketing, 
          Innojs Infotech empowers clients to grow with cutting-edge technology and 
          dedicated support.
        </p>
      </section>

      <footer className="home-footer">
        <p>📍 Palampur, Himachal Pradesh | 📞 +91-XXXXXXXXXX</p>
        <p>© {new Date().getFullYear()} Innojs Infotech Pvt. Ltd. — All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
