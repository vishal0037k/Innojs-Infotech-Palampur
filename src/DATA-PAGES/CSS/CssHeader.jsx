import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./CssHeader.module.css";

const CssHeader = () => {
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
        <h2 className={styles.title}>CSS Tutorials</h2>
        <hr />
        <ul className={styles.menu}>
          <Link to="/tutorials/css"><li>CSS Home</li></Link>
          <Link to="/css-introduction"><li>CSS Introduction</li></Link>
          <Link to="/css-syntax"><li>CSS Syntax</li></Link>
          <Link to="/css-selector"><li>CSS Selectors</li></Link>
          <Link to="/css-colors"><li>CSS Colors</li></Link>
          <Link to="/css-backgrounds"><li>CSS Backgrounds</li></Link>
          <Link to="/css-borders"><li>CSS Borders</li></Link>
          <Link to="/css-margins"><li>CSS Margins</li></Link>
          <Link to="/css-padding"><li>CSS Padding</li></Link>
          <Link to="/css-fonts"><li>CSS Fonts</li></Link>
          <Link to="/css-text"><li>CSS Text</li></Link>
          <Link to="/css-links"><li>CSS Links</li></Link>
          <Link to="/css-lists"><li>CSS Lists</li></Link>
          <Link to="/css-tables"><li>CSS Tables</li></Link>
          <Link to="/css-displays"><li>CSS Displays</li></Link>
          <Link to="/css-maxWidth"><li>CSS Max-Width</li></Link>
          <Link to="/css-position"><li>CSS Position</li></Link>
          <Link to="/css-zIndex"><li>CSS Z-index</li></Link>
          <Link to="/css-overflow"><li>CSS Overflow</li></Link>
          <Link to="/css-float"><li>CSS Float</li></Link>
          <Link to="/css-inline-block"><li>CSS Inline-Block</li></Link>
          <Link to="/css-align"><li>CSS Align</li></Link>
          <Link to="/css-combinators"><li>CSS Combinators</li></Link>
          <Link to="/css-pseudo-classes"><li>CSS Pseudo-Classes</li></Link>
          <Link to="/css-pseudo-elements"><li>CSS Pseudo-Elements</li></Link>
          <Link to="/css-opacity"><li>CSS Opacity</li></Link>
          <Link to="/css-navbar"><li>CSS Navbar</li></Link>
          <Link to="/css-dropdowns"><li>CSS Dropdowns</li></Link>
          <Link to="/css-image-gallery"><li>CSS Image Gallery</li></Link>
          <Link to="/css-attribute-selector"><li>CSS Attribute Selector</li></Link>
          <Link to="/css-forms"><li>CSS Forms</li></Link>
          <Link to="/css-website-layout"><li>CSS Website Layout</li></Link>
<br />
<hr />
<br />
          <h2 className={styles.title}>CSS ADVANCED</h2>
          <hr />
          <Link to="/css-rounded-corners"><li>CSS Rounded Corners</li></Link>
          <Link to="/css-border-images"><li>CSS Border Images</li></Link>
          <Link to="/css-gradients"><li>CSS Gradients</li></Link>
          <Link to="/css-shadow-effects"><li>CSS Shadow Effects</li></Link>
          <Link to="/css-two-d-transform"><li>CSS 2D Transform</li></Link>
          <Link to="/css-three-d-transform"><li>CSS 3D Transform</li></Link>
          <Link to="/css-transition"><li>CSS Transition</li></Link>
          <Link to="/css-animation"><li>CSS Animation</li></Link>
          <Link to="/css-tooltip"><li>CSS Tooltip</li></Link>
          <Link to="/css-object-fit"><li>CSS Object Fit</li></Link>
          <Link to="/css-masking"><li>CSS Masking</li></Link>
          <Link to="/css-buttons"><li>CSS Buttons</li></Link>
          <Link to="/css-flexbox"><li>CSS Flex Box</li></Link>
          <Link to="/css-grid"><li>CSS Grid</li></Link>
          <Link to="/css-responsive"><li>CSS Responsive</li></Link>
          <Link to="/css-media-queries"><li>CSS Media Queries</li></Link>
         
        </ul>
      </div>
    </div>
  );
};

export default CssHeader;
