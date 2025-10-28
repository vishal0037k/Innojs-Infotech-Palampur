import React, { useState } from "react";
import { Link } from 'react-router-dom'; 
import styles from "./HtmlHeader.module.css"; 

const HtmlHeader = () => {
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
        <h2 className={styles.title}>HTML Tutorials</h2>
        <ul className={styles.menu}>
       <Link to="/tutorials/html"><li>Html Home</li></Link>
          <Link to="/html-introduction"><li>Html Introduction</li></Link>
          <Link to="/html-tags"><li>Html Tags</li></Link>
          <Link to="/html-elements"><li>Html Elements</li></Link>
          <Link to="/html-attributes"><li>Html Attributes</li></Link>
          <Link to="/html-Images"><li>Html Image</li></Link>
          <Link to="/html-videos"><li>Html Video</li></Link>
          <Link to="/html-audio"><li>Html Audio</li></Link>
          <Link to="/html-dropdown"><li>Html Dropdown</li></Link>
          <Link to="/html-list"><li>Html Lists</li></Link>
          <Link to="/html-table"><li>Html Table</li></Link>
          <Link to="/html-forms"><li>Html Forms</li></Link>
          <Link to="/html-comments"><li>Html Comments</li></Link>
          <Link to="/html-symbols"><li>Html Symbols</li></Link>
          <Link to="/html-emojis"><li>Html Emojis</li></Link>
        </ul>
      </div>
    </div>
  );
};

export default HtmlHeader;
