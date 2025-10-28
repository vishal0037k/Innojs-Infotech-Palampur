import React from 'react';
import styles from './HtmlTagsUnique.module.css';
import HtmlHeader from './HtmlHeader';

const Tags = () => {
  return (
    <>
      <HtmlHeader />

      <div className={styles.tagsContainer}>
        <h1 className={styles.pageTitle}>HTML Tags Reference</h1>

        {/* Elements */}
        <h2 className={styles.sectionTitle}>1. HTML Elements</h2>
        <p className={styles.sectionParagraph}>
          An HTML element is the building block of a web page. It defines both the structure and the content of the page. 
          Each element typically consists of an opening tag, content, and a closing tag. For example, a paragraph element is written as <code>&lt;p&gt;This is a paragraph&lt;/p&gt;</code>. 
          Elements can contain text, other elements, or a combination of both. They allow browsers to interpret content correctly and display it in a structured way. 
          HTML elements can also have attributes that provide additional information or modify their behavior, such as <code>id</code>, <code>class</code>, or <code>style</code>. 
          Nested elements are also common, where one element contains one or more other elements inside it. Understanding elements is fundamental to web development, 
          because everything on a webpage is represented using HTML elements. Properly using elements improves accessibility, SEO, and maintainability. 
          Elements can be block-level or inline, semantic or non-semantic, depending on their purpose. Learning about elements is the first step in becoming a proficient web developer.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<p>This is a paragraph</p>`}</code>
          <div className={styles.exampleResult}>
            <p>This is a paragraph</p>
          </div>
        </div>

        {/* Empty / Self-Closing Tags */}
        <h2 className={styles.sectionTitle}>2. Empty (Self-Closing) Tags</h2>
        <p className={styles.sectionParagraph}>
          Empty tags, also known as self-closing tags, do not have any content or a closing tag. They are used to insert something into the page without enclosing content. 
          Common examples include <code>&lt;br&gt;</code> for line breaks and <code>&lt;hr&gt;</code> for horizontal rules. 
          Empty tags often carry attributes to define their behavior or appearance. 
          Unlike regular elements, empty tags are standalone and do not wrap any text or elements inside them. 
          They are very useful for formatting and structuring content, like separating sections with <code>&lt;hr&gt;</code> or breaking a line with <code>&lt;br&gt;</code>. 
          Many empty tags, such as <code>&lt;img&gt;</code> or <code>&lt;input&gt;</code>, require attributes like <code>src</code> or <code>type</code> to function properly. 
          Understanding empty tags is crucial because they are frequently used in layouts, forms, and multimedia embedding. 
          They are lightweight and simple but very powerful in organizing web content.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`Line 1<br>Line 2<hr>`}</code>
          <div className={styles.exampleResult}>
            Line 1<br />
            Line 2
            <hr />
          </div>
        </div>

        {/* Semantic vs Non-Semantic */}
        <h2 className={styles.sectionTitle}>3. Semantic vs Non-Semantic Tags</h2>
        <p className={styles.sectionParagraph}>
          Semantic tags clearly describe the meaning of the content they contain, while non-semantic tags do not convey any specific meaning. 
          Semantic tags include <code>&lt;header&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;section&gt;</code>, and <code>&lt;nav&gt;</code>. 
          Using semantic tags makes the page more readable for both developers and browsers. It also improves accessibility for screen readers and enhances SEO. 
          Non-semantic tags, such as <code>&lt;div&gt;</code> and <code>&lt;span&gt;</code>, are used purely for layout and styling purposes. 
          While non-semantic tags are flexible, overusing them can lead to poorly structured code. 
          Semantic tags provide context and meaning, making it easier to understand the page structure. 
          They also help search engines better interpret the content, leading to better rankings. 
          Using a combination of semantic and non-semantic tags wisely is key to creating clean, professional, and accessible web pages.
        </p>

        {/* Continue similarly with updated unique classNames for all other sections */}
<h2 className={styles.sectionTitle}>4. HTML Headings (&lt;h1&gt; to &lt;h6&gt;)</h2>
<p className={styles.sectionParagraph}>
  HTML headings are used to define the headings of a webpage. They range from <code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code>, with <code>&lt;h1&gt;</code> being the most important and <code>&lt;h6&gt;</code> the least. 
  Headings help organize content hierarchically, making it easier for users and search engines to understand the structure of a page. 
  Proper use of headings improves accessibility, SEO, and readability.
</p>

<p className={styles.sectionParagraph}>
  <strong>&lt;h1&gt;:</strong> Represents the main heading of a page. Each page should ideally have only one <code>&lt;h1&gt;</code> to maintain semantic structure. 
  It is the most important heading for SEO and usually appears at the top of the page.
</p>

<p className={styles.sectionParagraph}>
  <strong>&lt;h2&gt;:</strong> Used for subheadings under <code>&lt;h1&gt;</code>. Multiple <code>&lt;h2&gt;</code> headings can exist on a page, representing main sections of content.
</p>

<p className={styles.sectionParagraph}>
  <strong>&lt;h3&gt;:</strong> Represents sub-sections under <code>&lt;h2&gt;</code> headings. Helps further divide content into logical parts.
</p>

<p className={styles.sectionParagraph}>
  <strong>&lt;h4&gt;:</strong> Used for smaller subsections under <code>&lt;h3&gt;</code>. Often used in detailed content sections or articles.
</p>

<p className={styles.sectionParagraph}>
  <strong>&lt;h5&gt;:</strong> Represents even smaller headings, used rarely for minor subsections or annotations.
</p>

<p className={styles.sectionParagraph}>
  <strong>&lt;h6&gt;:</strong> The smallest heading element, usually used for fine print or minor headings at the lowest level of the hierarchy.
</p>

<div className={styles.exampleBlock}>
  <code>{`<h1>Main Heading</h1>
<h2>Subheading</h2>
<h3>Section Subheading</h3>
<h4>Minor Subheading</h4>
<h5>Smaller Subheading</h5>
<h6>Smallest Subheading</h6>`}</code>
  <div className={styles.exampleResult}>
    <h1>Main Heading</h1>
    <h2>Subheading</h2>
    <h3>Section Subheading</h3>
    <h4>Minor Subheading</h4>
    <h5>Smaller Subheading</h5>
    <h6>Smallest Subheading</h6>
  </div>
</div>

{/* --------------------- BOLD ITALLIC UNDERLINE ----------------  */}
<h2 className={styles.sectionTitle}>5. Text Formatting: Bold, Italic, Underline</h2>
<p className={styles.sectionParagraph}>
  HTML provides tags to format text for emphasis. The most common formatting tags are <code>&lt;b&gt;</code>, <code>&lt;i&gt;</code>, and <code>&lt;u&gt;</code>.
</p>

<div className={styles.flexContainer}>
  {/* Bold */}
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>Bold (<code>&lt;b&gt;</code>)</h3>
    <p className={styles.flexParagraph}>
      The <code>&lt;b&gt;</code> tag makes text bold. It is often used to draw attention to text without implying extra importance.
    </p>
    <div className={styles.exampleBlock}>
      <code>{`<b>This text is bold</b>`}</code>
      <div className={styles.exampleResult}>
        <b>This text is bold</b>
      </div>
    </div>
  </div>

  {/* Italic */}
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>Italic (<code>&lt;i&gt;</code>)</h3>
    <p className={styles.flexParagraph}>
      The <code>&lt;i&gt;</code> tag italicizes text. It is commonly used for emphasis or to indicate a technical term, foreign word, or thought.
    </p>
    <div className={styles.exampleBlock}>
      <code>{`<i>This text is italic</i>`}</code>
      <div className={styles.exampleResult}>
        <i>This text is italic</i>
      </div>
    </div>
  </div>

  {/* Underline */}
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>Underline (<code>&lt;u&gt;</code>)</h3>
    <p className={styles.flexParagraph}>
      The <code>&lt;u&gt;</code> tag underlines text. It is mainly used for text decoration or to indicate hyperlinks in older web designs.
    </p>
    <div className={styles.exampleBlock}>
      <code>{`<u>This text is underlined</u>`}</code>
      <div className={styles.exampleResult}>
        <u>This text is underlined</u>
      </div>
    </div>
  </div>
</div>

 {/* ----------------- MARQUE -------------------  */}

<h2 className={styles.sectionTitle}>6. Marquee (&lt;marquee&gt;)</h2>
<p className={styles.sectionParagraph}>
  The <code>&lt;marquee&gt;</code> tag is used to create scrolling text or images across the screen. 
  Note that this tag is <strong>deprecated</strong> in HTML and should generally be avoided in modern web development. 
  CSS animations or JavaScript are recommended instead. 
  However, it is still useful for learning purposes.
</p>

<div className={styles.flexContainer}>
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>Marquee Example</h3>
    <p className={styles.flexParagraph}>
      The text inside the marquee will scroll horizontally across the page.
    </p>
    <div className={styles.exampleBlock}>
      <code>{`<marquee>This text scrolls across the screen</marquee>`}</code>
      <div className={styles.exampleResult}>
        <marquee>This text scrolls across the screen</marquee>
      </div>
    </div>
  </div>
</div>

{/* Anchor Tag */}
<h2 className={styles.sectionTitle}>7. Anchor Tag (&lt;a&gt;)</h2>
<p className={styles.sectionParagraph}>
  The <code>&lt;a&gt;</code> tag defines a hyperlink, which is used to link from one page to another. 
  The <code>href</code> attribute specifies the URL of the page the link goes to.
</p>
<div className={styles.flexContainer}>
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>Anchor Example</h3>
    <div className={styles.exampleBlock}>
      <code>{`<a href="https://example.com" target="_blank">Visit Example</a>`}</code>
      <div className={styles.exampleResult}>
        <a href="https://example.com" target="_blank">Visit Example</a>
      </div>
    </div>
  </div>
</div>

{/* Preformatted Text */}
<h2 className={styles.sectionTitle}>8. Preformatted Text (&lt;pre&gt;)</h2>
<p className={styles.sectionParagraph}>
  The <code>&lt;pre&gt;</code> tag displays text exactly as written in the HTML file, including spaces and line breaks.
</p>
<div className={styles.flexContainer}>
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>Pre Example</h3>
    <div className={styles.exampleBlock}>
      <code>{`<pre>
  Line 1
    Line 2
      Line 3
</pre>`}</code>
      <div className={styles.exampleResult}>
        <pre>
  Line 1
    Line 2
      Line 3
        </pre>
      </div>
    </div>
  </div>
</div>

{/* Semantic Containers */}
<h2 className={styles.sectionTitle}>9. Semantic Containers: article, section, aside, header, main, footer</h2>
<p className={styles.sectionParagraph}>
  Semantic tags provide meaning to the content. They help organize the webpage and improve accessibility.
</p>
<div className={styles.flexContainer}>
  {["article", "section", "aside", "header", "main", "footer"].map(tag => (
    <div className={styles.flexItem} key={tag}>
      <h3 className={styles.flexTitle}>{`<${tag}>`}</h3>
      <div className={styles.exampleBlock}>
        <code>{`<${tag}>This is a ${tag} element</${tag}>`}</code>
        <div className={styles.exampleResult}>
          {React.createElement(tag, null, `This is a ${tag} element`)}
        </div>
      </div>
    </div>
  ))}
</div>

{/* Generic Containers */}
<h2 className={styles.sectionTitle}>10. Generic Containers: div, span</h2>
<p className={styles.sectionParagraph}>
  <code>&lt;div&gt;</code> is a block-level container, while <code>&lt;span&gt;</code> is an inline container. Both are used for grouping content and applying styles.
</p>
<div className={styles.flexContainer}>
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>&lt;div&gt;</h3>
    <div className={styles.exampleBlock}>
      <code>{`<div style="background:#f0f0f0;padding:10px;">This is a div</div>`}</code>
      <div className={styles.exampleResult}>
        <div style={{background:"#f0f0f0", padding:"10px"}}>This is a div</div>
      </div>
    </div>
  </div>
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>&lt;span&gt;</h3>
    <div className={styles.exampleBlock}>
      <code>{`<span style="color:red;">This is a span</span>`}</code>
      <div className={styles.exampleResult}>
        <span style={{color:"red"}}>This is a span</span>
      </div>
    </div>
  </div>
</div>

{/* Strong Tag */}
<h2 className={styles.sectionTitle}>11. Strong Tag (&lt;strong&gt;)</h2>
<p className={styles.sectionParagraph}>
  The <code>&lt;strong&gt;</code> tag indicates that its content is of strong importance. It typically renders as bold text.
</p>
<div className={styles.flexContainer}>
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>Strong Example</h3>
    <div className={styles.exampleBlock}>
      <code>{`<strong>Important Text</strong>`}</code>
      <div className={styles.exampleResult}>
        <strong>Important Text</strong>
      </div>
    </div>
  </div>
</div>

{/* Superscript vs Subscript */}
<h2 className={styles.sectionTitle}>12. Superscript vs Subscript</h2>
<p className={styles.sectionParagraph}>
  Superscript and subscript are used to display text above or below the normal line. Useful for mathematical expressions, chemical formulas, etc.
</p>
<div className={styles.flexContainer}>
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>&lt;sup&gt;</h3>
    <div className={styles.exampleBlock}>
      <code>{`E = mc<sup>2</sup>`}</code>
      <div className={styles.exampleResult}>
        E = mc<sup>2</sup>
      </div>
    </div>
  </div>
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>&lt;sub&gt;</h3>
    <div className={styles.exampleBlock}>
      <code>{`H<sub>2</sub>O`}</code>
      <div className={styles.exampleResult}>
        H<sub>2</sub>O
      </div>
    </div>
  </div>
</div>


{/* ------------- I FRAME ----------------  */}
<h2 className={styles.sectionTitle}>13. Iframe Tag (&lt;iframe&gt;)</h2>
<p className={styles.sectionParagraph}>
  The <code>&lt;iframe&gt;</code> tag is used to embed another HTML page or web content within the current page. 
  It creates an inline frame, allowing you to display content from external sources like websites, videos, maps, or documents. 
  Common attributes include <code>src</code> (URL of the content), <code>width</code>, <code>height</code>, <code>title</code>, and <code>frameborder</code>. 
  Using iframes responsibly is important for accessibility, performance, and security.
</p>

<div className={styles.flexContainer}>
  <div className={styles.flexItem}>
    <h3 className={styles.flexTitle}>Iframe Example</h3>
    <div className={styles.exampleBlock}>
      <code>{`<iframe src="https://www.example.com" width="300" height="200" title="Example"></iframe>`}</code>
      <div className={styles.exampleResult}>
        <iframe 
          src="https://www.example.com" 
          width="300" 
          height="200" 
          title="Example"
          style={{border:"1px solid var(--border-gray)"}}
        ></iframe>
      </div>
    </div>
  </div>
</div>
      </div>
    </>
  );
};

export default Tags;
