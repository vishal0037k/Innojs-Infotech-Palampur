import React from "react";
import styles from "./CssIntroduction.module.css";
import CssHeader from "./CssHeader";
import boxModelImg from "../../assets/css-box-model.jpg";

const CssWebsiteLayout = () => {
  return (
    <div className={styles.page}>
      {/* Header Navigation */}
      <CssHeader />

      <div className={styles.frame}>
        {/* Website Layout Demo */}
        <header className={`${styles.block} ${styles.center}`}>Header</header>
        <nav className={`${styles.block} ${styles.center}`}>Navigation Menu</nav>

        <div className={styles.main}>
          <aside className={`${styles.block} ${styles.center}`}>Left Sidebar</aside>
          <section className={`${styles.block} ${styles.center}`}>
            Main Content
          </section>
          <aside className={`${styles.block} ${styles.center}`}>Right Sidebar</aside>
        </div>

        <footer className={`${styles.block} ${styles.center}`}>Footer</footer>

        {/* Explanation Section */}
        <section className={styles.explanation}>
          <h2>Website Layout Explanation</h2>
          <ol>
            <li><code>.page</code> adds padding and background for spacing.</li>
            <li><code>.frame</code> is the container wrapping all sections.</li>
            <li><code>.block</code> provides common styling (padding, bg, radius).</li>
            <li>The <code>.main</code> uses grid with 3 columns.</li>
            <li>Sidebars have fixed width, middle expands dynamically.</li>
            <li><code>.center</code> centers text both vertically and horizontally.</li>
            <li>Each section has minimum height for readability.</li>
            <li>Responsive grid → becomes one column on small screens.</li>
            <li>Semantic tags improve SEO & accessibility.</li>
            <li>Easy to reuse <code>.block</code> for consistency.</li>
          </ol>
        </section>

        {/* Long Paragraph */}
        <section className={styles.explanation}>
          <h2>About CSS Layout</h2>
          <p>
            CSS Layout is one of the most important concepts in web design. It
            defines how elements are arranged, aligned, and displayed on a web
            page. A good layout ensures that content is structured logically and
            is easy for users to navigate. CSS provides different layout
            techniques, such as block layout, inline layout, table layout, grid,
            and flexbox. The block layout model is the traditional method where
            elements are stacked vertically. Inline layout is used when elements
            appear side by side, such as in text formatting. Flexbox was
            introduced to make alignment and distribution easier across a single
            axis, allowing developers to build flexible and responsive designs.
            Grid layout is a two-dimensional system that allows precise
            positioning of elements in rows and columns. It is especially useful
            for creating complex designs such as dashboards or magazine-style
            websites. Apart from these, CSS also supports positioning methods
            like absolute, relative, fixed, and sticky positioning, which give
            developers fine control over element placement. Combining these
            methods allows developers to design both simple and advanced layouts.
            Another key concept is responsive design, where CSS media queries are
            used to adapt layouts for different screen sizes, ensuring
            accessibility across devices. Developers also use floats and clears
            for older layouts, though these are less common today due to flexbox
            and grid. Margins, padding, and alignment properties further refine
            the spacing of elements. A well-structured CSS layout not only
            improves visual appeal but also enhances user experience, making
            navigation smoother. Ultimately, mastering CSS layout gives
            developers the power to build professional, adaptable, and visually
            consistent websites that meet modern design standards.
          </p>
        </section>

        {/* CSS Box Model Section */}
        <section className={styles.explanation}>
          <h2>CSS Box Model</h2>
          <p>
            The CSS Box Model is the foundation of web design layout. Every HTML
            element is considered as a rectangular box consisting of four parts:
            <b> Content, Padding, Border, and Margin.</b> The content is the
            actual text or image inside the element. Padding is the space
            between the content and the border. The border wraps around the
            padding and content. Finally, margin is the space outside the border
            that separates elements from each other. Understanding the box model
            is essential to controlling spacing and alignment on web pages.
          </p>

          {/* Example Code */}
          <h3>Example:</h3>
          <pre className={styles.code}>
{`div.example {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 15px;
  background-color: lightblue;
}`}
          </pre>

          {/* Live Result */}
          <h3>Result:</h3>
          <div
            style={{
              width: "200px",
              padding: "20px",
              border: "5px solid black",
              margin: "15px",
              backgroundColor: "lightblue",
              textAlign: "center",
            }}
          >
            This is a box model example
          </div>

          <div className={styles.boxImage}>
            Detailed Css Box Model
            <img src={boxModelImg} alt="Css Box Model"></img>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CssWebsiteLayout;
