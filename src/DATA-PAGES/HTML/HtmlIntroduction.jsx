import React from 'react';
import styles from "./HtmlIntroduction.module.css";
import HtmlHeader from './HtmlHeader';

const Introduction = () => {
  return (
    <>
    <div className="header">
 <HtmlHeader />
    </div>
     

      <div className={styles.IntroMain}>
        <h1 className={styles.title}>HTML Introduction</h1>
        <p className={styles.paragraph}>
          HTML (HyperText Markup Language) is the standard markup language
          used to create and structure web pages. It tells the browser how
          to display content such as text, images, links, tables, and more.
        </p>

        <h2 className={styles.subtitle}>Why Learn HTML?</h2>
        <ul className={styles.list}>
          <li>It is the foundation of all websites.</li>
          <li>Easy to learn and beginner-friendly.</li>
          <li>Works with CSS and JavaScript to build full websites.</li>
          <li>Essential for every web developer.</li>
        </ul>

        <h2 className={styles.subtitle}>HTML Boilerplate</h2>
        <p className={styles.paragraph}>
          A basic HTML document has a standard structure called a "boilerplate". 
          It includes important tags that every HTML page should have.
        </p>
        <div className={styles.codeBlock}>
          <pre className={styles.codec}>
{`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="A brief HTML introduction">
    <title>My First HTML Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is my first HTML page.</p>
  </body>
</html>`}
          </pre>
        </div>

        <h3 className={styles.subtitle}>Explanation of Boilerplate:</h3>
        <ul className={styles.list}>
          <li><code>&lt;!DOCTYPE html&gt;</code> - Declares the document type and HTML version.</li>
          <li><code>&lt;html lang="en"&gt;</code> - Root element of the page; "lang" helps with accessibility and SEO.</li>
          <li><code>&lt;head&gt;</code> - Contains meta information, title, and links to stylesheets or scripts.</li>
          <li><code>&lt;meta charset="UTF-8"&gt;</code> - Ensures correct character encoding.</li>
          <li><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> - Makes your page responsive on mobile devices.</li>
          <li><code>&lt;title&gt;</code> - Title displayed in the browser tab.</li>
          <li><code>&lt;body&gt;</code> - Contains all the visible content of the page.</li>
        </ul>

        <h2 className={styles.subtitle}>HTML Elements and Tags</h2>
        <p className={styles.paragraph}>
          HTML uses elements (also called tags) to structure content. Every element has an opening tag, 
          content, and a closing tag. Example:
        </p>
        <div className={styles.codeBlock}>
          <pre className={styles.codec}>
{`<h2>This is a heading</h2>
<p>This is a paragraph.</p>`}
          </pre>
        </div>

        <h2 className={styles.subtitle}>Common HTML Tags</h2>
        <ul className={styles.list}>
          <li><code>&lt;h1&gt; to &lt;h6&gt;</code> - Headings, with <code>&lt;h1&gt;</code> being the largest.</li>
          <li><code>&lt;p&gt;</code> - Paragraph.</li>
          <li><code>&lt;a href="URL"&gt;</code> - Hyperlink.</li>
          <li><code>&lt;img src="image.jpg" alt="description"&gt;</code> - Image.</li>
          <li><code>&lt;ul&gt; / &lt;ol&gt; / &lt;li&gt;</code> - Lists.</li>
          <li><code>&lt;div&gt;</code> - Division or container element.</li>
        </ul>

        <h2 className={styles.subtitle}>HTML Best Practices</h2>
        <ul className={styles.list}>
          <li>Always close your tags properly.</li>
          <li>Use semantic HTML for better accessibility and SEO.</li>
          <li>Keep your code clean and readable with indentation.</li>
          <li>Test your pages in multiple browsers to ensure compatibility.</li>
        </ul>

        <h2 className={styles.subtitle}>Next Steps</h2>
        <p className={styles.paragraph}>
          Once you are comfortable with HTML, the next step is learning CSS to style your pages 
          and JavaScript to make them interactive.
        </p>

        <p className={styles.paragraph}>
          Happy coding! 🎉 Start experimenting by creating your own web pages.
        </p>
      </div>
    </>
  )
}

export default Introduction;
