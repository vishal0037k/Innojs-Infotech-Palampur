import React from 'react';
import HtmlHeader from './HtmlHeader';
import styles from './HtmlAttributes.module.css'; // reuse existing styles

const Attributes = () => {
  return (
    <>
    <div className="header-att">
<HtmlHeader />
    </div>
      <br />

          <div className={`${styles.HtmlTagsMain} ${styles.extraClass}`}>
        <h1 className={styles.title}>HTML Attributes Reference</h1>
<hr />
        {/* ================= Global Attributes ================= */}
        <h2 className={styles.sectionTitle}>1. Global Attributes</h2>
        <p className={styles.sectionParagraph}>
          Global attributes are attributes that can be applied to 
          <strong> any HTML element</strong>. They provide extra 
          meaning, styling, accessibility, or control to elements.
        </p>

        {/* id */}
        <h3 className={styles.flexTitle}>id Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>id</code> attribute gives a unique identifier to an element. 
          It is often used with CSS and JavaScript to style or manipulate that element.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<p id="para1">This is a paragraph with id.</p>`}</code>
          <div className={styles.exampleResult}>
            <p id="para1">This is a paragraph with id.</p>
          </div>
        </div>

        {/* class */}
        <h3 className={styles.flexTitle}>class Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>class</code> attribute assigns one or more class names 
          to an element, which can be styled with CSS or targeted with JavaScript.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<p class="highlight">This is a paragraph with class.</p>`}</code>
          <div className={styles.exampleResult}>
            <p className="highlight">This is a paragraph with class.</p>
          </div>
        </div>

        {/* style */}
        <h3 className={styles.flexTitle}>style Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>style</code> attribute allows inline CSS styling directly on an element.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<p style="color: red;">This text is red.</p>`}</code>
          <div className={styles.exampleResult}>
            <p style={{ color: "red" }}>This text is red.</p>
          </div>
        </div>

        {/* title */}
        <h3 className={styles.flexTitle}>title Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>title</code> attribute provides extra information about 
          an element. The text appears as a tooltip when hovered.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<p title="Tooltip text">Hover over me!</p>`}</code>
          <div className={styles.exampleResult}>
            <p title="Tooltip text">Hover over me!</p>
          </div>
        </div>

        {/* hidden */}
        <h3 className={styles.flexTitle}>hidden Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>hidden</code> attribute hides an element from the page. 
          It won’t be displayed, but it still exists in the code.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<p hidden>This paragraph is hidden.</p>`}</code>
          <div className={styles.exampleResult}>
            <p hidden>This paragraph is hidden.</p>
          </div>
        </div>

        {/* lang */}
        <h3 className={styles.flexTitle}>lang Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>lang</code> attribute declares the language of the element’s content. 
          Useful for accessibility and search engines.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<p lang="en">Hello</p>`}</code>
          <div className={styles.exampleResult}>
            <p lang="en">Hello</p>
          </div>
        </div>
        {/* ================= Anchor Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>2. Anchor (&lt;a&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;a&gt;</code> (anchor) tag is used to create hyperlinks in HTML. 
          It can link to external websites, internal pages, sections within the same page, 
          or even trigger email/phone actions. Below are the most important attributes.
        </p>

        {/* href */}
        <h3 className={styles.flexTitle}>href Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>href</code> attribute specifies the destination URL of the link. 
          Without <code>href</code>, the anchor tag will not be clickable.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<a href="https://www.google.com">Go to Google</a>`}</code>
          <div className={styles.exampleResult}>
            <a href="https://www.google.com" target="_blank" rel="noreferrer">
              Go to Google
            </a>
          </div>
        </div>

        {/* target */}
        <h3 className={styles.flexTitle}>target Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>target</code> attribute specifies where to open the linked document. 
          Common values:
          <ul>
            <li><code>_self</code> (default) – Opens in the same tab.</li>
            <li><code>_blank</code> – Opens in a new tab.</li>
            <li><code>_parent</code> – Opens in the parent frame.</li>
            <li><code>_top</code> – Opens in the full body of the window.</li>
          </ul>
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<a href="https://www.example.com" target="_blank">Open in new tab</a>`}</code>
          <div className={styles.exampleResult}>
            <a href="https://www.example.com" target="_blank" rel="noreferrer">
              Open in new tab
            </a>
          </div>
        </div>

        {/* download */}
        <h3 className={styles.flexTitle}>download Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>download</code> attribute allows users to download the 
          linked file instead of opening it in the browser. 
          You can also specify a custom filename.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<a href="/files/sample.pdf" download="mypdf">Download PDF</a>`}</code>
          <div className={styles.exampleResult}>
            <a href="/files/sample.pdf" download="mypdf">Download PDF</a>
          </div>
        </div>

        {/* rel */}
        <h3 className={styles.flexTitle}>rel Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>rel</code> attribute defines the relationship between the 
          current document and the linked one. Commonly used with <code>target="_blank"</code> 
          for security (<code>rel="noreferrer noopener"</code>).
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<a href="https://www.wikipedia.org" target="_blank" rel="noreferrer">Visit Wikipedia</a>`}</code>
          <div className={styles.exampleResult}>
            <a href="https://www.wikipedia.org" target="_blank" rel="noreferrer">
              Visit Wikipedia
            </a>
          </div>
        </div>
        {/* ================= Image Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>3. Image (&lt;img&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;img&gt;</code> tag is used to display images in a webpage. 
          It is an empty tag (no closing tag) and relies on attributes to define the image source, 
          alternative text, size, and behavior. Below are the most common attributes:
        </p>

        {/* src */}
        <h3 className={styles.flexTitle}>src Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>src</code> attribute specifies the path or URL of the image. 
          Without it, the image won’t appear.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/100" alt="Sample" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/100" alt="Sample" />
          </div>
        </div>

        {/* alt */}
        <h3 className={styles.flexTitle}>alt Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>alt</code> attribute provides alternative text if the image 
          cannot load. It is also important for accessibility and SEO.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="missing.png" alt="This is alternative text" />`}</code>
          <div className={styles.exampleResult}>
            <img src="missing.png" alt="This is alternative text" />
          </div>
        </div>

        {/* width and height */}
        <h3 className={styles.flexTitle}>width & height Attributes</h3>
        <p className={styles.flexParagraph}>
          The <code>width</code> and <code>height</code> attributes define 
          the display size of the image in pixels.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/200" width="100" height="50" alt="Resized" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/200" width="100" height="50" alt="Resized" />
          </div>
        </div>

        {/* loading */}
        <h3 className={styles.flexTitle}>loading Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>loading</code> attribute improves performance by controlling 
          how images load:
          <ul>
            <li><code>lazy</code> – Loads the image only when it is about to appear in view.</li>
            <li><code>eager</code> – Loads the image immediately.</li>
          </ul>
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/150" loading="lazy" alt="Lazy Load" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/150" loading="lazy" alt="Lazy Load" />
          </div>
        </div>
        {/* ================= Form Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>4. Form (&lt;form&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;form&gt;</code> tag is used to collect user input. 
          It acts as a container for form elements such as input fields, checkboxes, radio buttons, and buttons. 
          Attributes define how the form behaves when submitted and how the data is sent to the server.
        </p>

        {/* action */}
        <h3 className={styles.flexTitle}>action Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>action</code> attribute specifies the URL where form data should be sent when the user submits the form.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form action="/submit">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form action="/submit">
              <input type="text" placeholder="Enter name" />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>

        {/* method */}
        <h3 className={styles.flexTitle}>method Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>method</code> attribute defines how data is sent:
          <ul>
            <li><code>get</code> – Sends form data as URL parameters (visible in the address bar).</li>
            <li><code>post</code> – Sends form data in the request body (more secure for sensitive info).</li>
          </ul>
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form method="post">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form method="post">
              <input type="email" placeholder="Enter email" />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>

        {/* target */}
        <h3 className={styles.flexTitle}>target Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>target</code> attribute specifies where to display the response after submitting:
          <ul>
            <li><code>_self</code> – Opens in the same tab (default).</li>
            <li><code>_blank</code> – Opens in a new tab.</li>
            <li><code>_parent</code> – Opens in the parent frame.</li>
            <li><code>_top</code> – Opens in the full body of the window.</li>
          </ul>
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form action="/submit" target="_blank">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form action="/submit" target="_blank">
              <input type="text" placeholder="Type something" />
              <button type="submit">Open in New Tab</button>
            </form>
          </div>
        </div>

        {/* autocomplete */}
        <h3 className={styles.flexTitle}>autocomplete Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>autocomplete</code> attribute controls whether the browser should 
          automatically suggest previously entered values for inputs in the form.
          <ul>
            <li><code>on</code> – Browser suggests saved values.</li>
            <li><code>off</code> – Disables suggestions.</li>
          </ul>
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form autocomplete="off">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form autocomplete="off">
              <input type="text" placeholder="No autocomplete here" />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
        {/* ================= Input Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>5. Input (&lt;input&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;input&gt;</code> tag is one of the most important form elements. 
          It is used to create different types of input fields such as text, email, password, number, checkbox, radio, and more. 
          Attributes define the type of input, placeholder text, validation rules, and behavior.
        </p>

        {/* type */}
        <h3 className={styles.flexTitle}>type Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>type</code> attribute specifies the kind of input control. Common values include:
          <ul>
            <li><code>text</code> – Single-line text input</li>
            <li><code>email</code> – Email field with validation</li>
            <li><code>password</code> – Hidden text for passwords</li>
            <li><code>number</code> – Numeric input</li>
            <li><code>checkbox</code> – Checkbox option</li>
            <li><code>radio</code> – Radio button</li>
            <li><code>submit</code> – Submit button</li>
          </ul>
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" placeholder="Enter name" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" placeholder="Enter name" />
          </div>
        </div>

        {/* name */}
        <h3 className={styles.flexTitle}>name Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>name</code> attribute assigns a name to the input field, which is sent to the server when the form is submitted. 
          Without a <code>name</code>, the input’s value will not be included in form data.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" name="username" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" name="username" placeholder="Username" />
          </div>
        </div>

        {/* value */}
        <h3 className={styles.flexTitle}>value Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>value</code> attribute defines the default value of the input field.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" value="John Doe" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" value="John Doe" readOnly />
          </div>
        </div>

        {/* placeholder */}
        <h3 className={styles.flexTitle}>placeholder Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>placeholder</code> attribute shows a short hint inside the input field until the user enters a value.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="email" placeholder="Enter your email" />`}</code>
          <div className={styles.exampleResult}>
            <input type="email" placeholder="Enter your email" />
          </div>
        </div>

        {/* required */}
        <h3 className={styles.flexTitle}>required Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>required</code> attribute ensures that the field must be filled out before submitting the form.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" required />`}</code>
          <div className={styles.exampleResult}>
            <form>
              <input type="text" placeholder="Required field" required />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>

        {/* readonly */}
        <h3 className={styles.flexTitle}>readonly Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>readonly</code> attribute makes the field uneditable but still sends its value when the form is submitted.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" value="Read Only" readonly />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" value="Read Only" readOnly />
          </div>
        </div>

        {/* disabled */}
        <h3 className={styles.flexTitle}>disabled Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>disabled</code> attribute makes the input field uneditable and it will not be submitted with the form.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" value="Disabled" disabled />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" value="Disabled" disabled />
          </div>
        </div>

        {/* maxlength */}
        <h3 className={styles.flexTitle}>maxlength Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>maxlength</code> attribute specifies the maximum number of characters allowed in the input field.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" maxlength="10" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" maxLength="10" placeholder="Max 10 chars" />
          </div>
        </div>
        {/* ================= Image Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>6. Image (&lt;img&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;img&gt;</code> tag is used to embed images in a webpage. 
          It requires important attributes to define the source, alternative text, and dimensions of the image.
        </p>

        {/* src */}
        <h3 className={styles.flexTitle}>src Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>src</code> (source) attribute specifies the path to the image file. 
          It can be a relative path (within the project) or an absolute URL.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/150" alt="Sample" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/150" alt="Sample" />
          </div>
        </div>

        {/* alt */}
        <h3 className={styles.flexTitle}>alt Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>alt</code> (alternative text) attribute provides text to display if the image fails to load. 
          It is also important for accessibility and screen readers.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="wrongpath.jpg" alt="Broken Image Example" />`}</code>
          <div className={styles.exampleResult}>
            <img src="wrongpath.jpg" alt="Broken Image Example" />
          </div>
        </div>

        {/* width & height */}
        <h3 className={styles.flexTitle}>width & height Attributes</h3>
        <p className={styles.flexParagraph}>
          The <code>width</code> and <code>height</code> attributes define the size of the image in pixels. 
          It is generally recommended to control image size with CSS for responsiveness.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/150" width="100" height="80" alt="Resized" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/150" width="100" height="80" alt="Resized" />
          </div>
        </div>

        {/* loading */}
        <h3 className={styles.flexTitle}>loading Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>loading</code> attribute improves performance by deferring off-screen images until the user scrolls near them. 
          Values: <code>lazy</code> (default), <code>eager</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/150" loading="lazy" alt="Lazy Loading" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/150" loading="lazy" alt="Lazy Loading" />
          </div>
        </div>
        {/* ================= Form Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>7. Form (&lt;form&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;form&gt;</code> tag is used to collect user input. 
          Attributes of the <code>&lt;form&gt;</code> element control how the data is submitted, processed, and displayed. 
          Forms usually contain input fields, checkboxes, radio buttons, and submit buttons.
        </p>

        {/* action */}
        <h3 className={styles.flexTitle}>action Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>action</code> attribute specifies the URL where the form data will be sent after submission. 
          If omitted, the form submits to the current page URL.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form action="/submit_form" method="post">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form action="/submit_form" method="post">
              <input type="text" placeholder="Enter name" />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>

        {/* method */}
        <h3 className={styles.flexTitle}>method Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>method</code> attribute defines how the form data will be sent to the server. 
          It can be <code>GET</code> (data visible in URL) or <code>POST</code> (data hidden in request body).
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form method="get">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form method="get">
              <input type="text" placeholder="Search..." />
              <button type="submit">Search</button>
            </form>
          </div>
        </div>

        {/* target */}
        <h3 className={styles.flexTitle}>target Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>target</code> attribute specifies where to display the response after submitting the form. 
          Common values: <code>_self</code> (default, same window), <code>_blank</code> (new tab), <code>_parent</code>, and <code>_top</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form action="/submit_form" target="_blank">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form action="/submit_form" target="_blank">
              <input type="email" placeholder="Enter email" />
              <button type="submit">Open in New Tab</button>
            </form>
          </div>
        </div>

        {/* autocomplete */}
        <h3 className={styles.flexTitle}>autocomplete Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>autocomplete</code> attribute enables or disables browser autofill for form fields. 
          Values: <code>on</code> (default), <code>off</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form autocomplete="off">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form autocomplete="off">
              <input type="text" placeholder="Enter username" />
              <button type="submit">Login</button>
            </form>
          </div>
        </div>

        {/* novalidate */}
        <h3 className={styles.flexTitle}>novalidate Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>novalidate</code> attribute disables built-in HTML5 form validation. 
          This is useful when handling validation entirely with JavaScript.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form novalidate>...</form>`}</code>
          <div className={styles.exampleResult}>
            <form novalidate>
              <input type="email" placeholder="Enter email without validation" />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
        {/* ================= Table Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>8. Table (&lt;table&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;table&gt;</code> tag is used to display tabular data. 
          Attributes of the <code>&lt;table&gt;</code> element control how the table looks and behaves. 
          While modern HTML uses CSS for styling, some table attributes are still supported for basic layouts.
        </p>

        {/* border */}
        <h3 className={styles.flexTitle}>border Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>border</code> attribute specifies the width of the border around the table cells. 
          Modern practice is to use CSS instead, but it’s still widely recognized.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<table border="1">...</table>`}</code>
          <div className={styles.exampleResult}>
            <table border="1">
              <tr>
                <th>Name</th>
                <th>Age</th>
              </tr>
              <tr>
                <td>Vishal</td>
                <td>21</td>
              </tr>
            </table>
          </div>
        </div>

        {/* cellpadding */}
        <h3 className={styles.flexTitle}>cellpadding Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>cellpadding</code> attribute defines the space between the cell content and its border. 
          It makes table content more readable.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<table border="1" cellpadding="10">...</table>`}</code>
          <div className={styles.exampleResult}>
            <table border="1" cellpadding="10">
              <tr>
                <th>Product</th>
                <th>Price</th>
              </tr>
              <tr>
                <td>Apple</td>
                <td>$2</td>
              </tr>
            </table>
          </div>
        </div>

        {/* cellspacing */}
        <h3 className={styles.flexTitle}>cellspacing Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>cellspacing</code> attribute specifies the space between individual table cells. 
          It separates the cells for better visibility.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<table border="1" cellspacing="10">...</table>`}</code>
          <div className={styles.exampleResult}>
            <table border="1" cellspacing="10">
              <tr>
                <th>City</th>
                <th>Country</th>
              </tr>
              <tr>
                <td>Delhi</td>
                <td>India</td>
              </tr>
            </table>
          </div>
        </div>

        {/* width */}
        <h3 className={styles.flexTitle}>width Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>width</code> attribute sets the width of the table. 
          Although CSS is preferred, it is still supported for simple layouts.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<table border="1" width="400">...</table>`}</code>
          <div className={styles.exampleResult}>
            <table border="1" width="400">
              <tr>
                <th>Course</th>
                <th>Duration</th>
              </tr>
              <tr>
                <td>Web Dev</td>
                <td>6 Months</td>
              </tr>
            </table>
          </div>
        </div>

        {/* align */}
        <h3 className={styles.flexTitle}>align Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>align</code> attribute specifies the alignment of the table on the page. 
          It can be <code>left</code>, <code>center</code>, or <code>right</code>. 
          However, CSS is recommended instead of this attribute.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<table border="1" align="center">...</table>`}</code>
          <div className={styles.exampleResult}>
            <table border="1" align="center">
              <tr>
                <th>Subject</th>
                <th>Marks</th>
              </tr>
              <tr>
                <td>Math</td>
                <td>90</td>
              </tr>
            </table>
          </div>
        </div>
        {/* ================= Table Row (tr) Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>9. Table Row (&lt;tr&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;tr&gt;</code> tag defines a row in an HTML table. 
          Each row contains one or more cells represented by <code>&lt;td&gt;</code> or <code>&lt;th&gt;</code>. 
          Although most styling is now done with CSS, older HTML attributes for <code>&lt;tr&gt;</code> are still supported.
        </p>

        {/* align */}
        <h3 className={styles.flexTitle}>align Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>align</code> attribute specifies the horizontal alignment of the row’s content. 
          Possible values: <code>left</code>, <code>center</code>, <code>right</code>. 
          Modern HTML prefers CSS (<code>text-align</code>).
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<tr align="center">...</tr>`}</code>
          <div className={styles.exampleResult}>
            <table border="1" width="300">
              <tr align="center">
                <th>Name</th>
                <th>Age</th>
              </tr>
              <tr>
                <td>Vishal</td>
                <td>21</td>
              </tr>
            </table>
          </div>
        </div>

        {/* valign */}
        <h3 className={styles.flexTitle}>valign Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>valign</code> attribute specifies the vertical alignment of the row’s content. 
          Possible values: <code>top</code>, <code>middle</code>, <code>bottom</code>, <code>baseline</code>. 
          Modern HTML uses CSS (<code>vertical-align</code>) instead.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<tr valign="bottom">...</tr>`}</code>
          <div className={styles.exampleResult}>
            <table border="1" height="100">
              <tr valign="bottom">
                <td>Apple</td>
                <td>Mango</td>
              </tr>
              <tr>
                <td>Orange</td>
                <td>Banana</td>
              </tr>
            </table>
          </div>
        </div>

        {/* bgcolor */}
        <h3 className={styles.flexTitle}>bgcolor Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>bgcolor</code> attribute sets the background color of a table row. 
          This is now deprecated and replaced by CSS (<code>background-color</code>), but you may still encounter it.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<tr bgcolor="lightblue">...</tr>`}</code>
          <div className={styles.exampleResult}>
            <table border="1">
              <tr bgcolor="lightblue">
                <th>Subject</th>
                <th>Marks</th>
              </tr>
              <tr>
                <td>Math</td>
                <td>95</td>
              </tr>
            </table>
          </div>
        </div>
        {/* ================= Table Header (th) Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>10. Table Header (&lt;th&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;th&gt;</code> tag defines a header cell in an HTML table. 
          By default, text inside <code>&lt;th&gt;</code> is bold and centered. 
          It supports various attributes to control alignment, background, and scope.
        </p>

        {/* align */}
        <h3 className={styles.flexTitle}>align Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>align</code> attribute sets the horizontal alignment of the header cell. 
          Values: <code>left</code>, <code>center</code>, <code>right</code>, <code>justify</code>, <code>char</code>. 
          CSS <code>text-align</code> is recommended instead.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<th align="left">Name</th>`}</code>
          <div className={styles.exampleResult}>
            <table border="1">
              <tr>
                <th align="left">Name</th>
                <th>Age</th>
              </tr>
              <tr>
                <td>Vishal</td>
                <td>21</td>
              </tr>
            </table>
          </div>
        </div>

        {/* valign */}
        <h3 className={styles.flexTitle}>valign Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>valign</code> attribute controls the vertical alignment of content inside the header cell. 
          Values: <code>top</code>, <code>middle</code>, <code>bottom</code>, <code>baseline</code>. 
          CSS <code>vertical-align</code> is preferred in modern HTML.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<th valign="bottom">Marks</th>`}</code>
          <div className={styles.exampleResult}>
            <table border="1" height="100">
              <tr>
                <th valign="bottom">Marks</th>
                <th>Subject</th>
              </tr>
              <tr>
                <td>95</td>
                <td>Math</td>
              </tr>
            </table>
          </div>
        </div>

        {/* bgcolor */}
        <h3 className={styles.flexTitle}>bgcolor Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>bgcolor</code> attribute sets a background color for the header cell. 
          Deprecated in favor of CSS (<code>background-color</code>).
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<th bgcolor="lightgreen">Subject</th>`}</code>
          <div className={styles.exampleResult}>
            <table border="1">
              <tr>
                <th bgcolor="lightgreen">Subject</th>
                <th>Marks</th>
              </tr>
              <tr>
                <td>Science</td>
                <td>90</td>
              </tr>
            </table>
          </div>
        </div>

        {/* scope */}
        <h3 className={styles.flexTitle}>scope Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>scope</code> attribute improves accessibility by defining whether a header cell 
          applies to a row, column, or group. 
          Values: <code>col</code>, <code>row</code>, <code>colgroup</code>, <code>rowgroup</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<th scope="col">Name</th>`}</code>
          <div className={styles.exampleResult}>
            <table border="1">
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Age</th>
              </tr>
              <tr>
                <td>Rahul</td>
                <td>23</td>
              </tr>
            </table>
          </div>
        </div>
        {/* ================= Table Data (td) Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>11. Table Data (&lt;td&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;td&gt;</code> tag defines a standard data cell in an HTML table. 
          Unlike <code>&lt;th&gt;</code>, text inside <code>&lt;td&gt;</code> is regular and left-aligned by default. 
          The <code>&lt;td&gt;</code> tag supports various attributes to control alignment, background, and span.
        </p>

        {/* align */}
        <h3 className={styles.flexTitle}>align Attribute</h3>
        <p className={styles.flexParagraph}>
          Sets the horizontal alignment of the cell content. 
          Values: <code>left</code>, <code>center</code>, <code>right</code>, <code>justify</code>, <code>char</code>. 
          Use CSS <code>text-align</code> instead in modern HTML.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<td align="center">100</td>`}</code>
          <div className={styles.exampleResult}>
            <table border="1">
              <tr>
                <td align="center">100</td>
                <td>Math</td>
              </tr>
            </table>
          </div>
        </div>

        {/* valign */}
        <h3 className={styles.flexTitle}>valign Attribute</h3>
        <p className={styles.flexParagraph}>
          Controls the vertical alignment of the content inside the cell. 
          Values: <code>top</code>, <code>middle</code>, <code>bottom</code>, <code>baseline</code>. 
          CSS <code>vertical-align</code> is recommended now.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<td valign="bottom">English</td>`}</code>
          <div className={styles.exampleResult}>
            <table border="1" height="100">
              <tr>
                <td valign="bottom">English</td>
                <td>90</td>
              </tr>
            </table>
          </div>
        </div>

        {/* bgcolor */}
        <h3 className={styles.flexTitle}>bgcolor Attribute</h3>
        <p className={styles.flexParagraph}>
          Sets the background color of a table cell. 
          Deprecated in favor of CSS <code>background-color</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<td bgcolor="lightblue">Science</td>`}</code>
          <div className={styles.exampleResult}>
            <table border="1">
              <tr>
                <td bgcolor="lightblue">Science</td>
                <td>85</td>
              </tr>
            </table>
          </div>
        </div>

        {/* colspan */}
        <h3 className={styles.flexTitle}>colspan Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>colspan</code> attribute allows a cell to span multiple columns. 
          It is useful when merging cells horizontally.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<td colspan="2">Merged Cell</td>`}</code>
          <div className={styles.exampleResult}>
            <table border="1">
              <tr>
                <td colspan="2">Merged Cell</td>
              </tr>
              <tr>
                <td>Math</td>
                <td>95</td>
              </tr>
            </table>
          </div>
        </div>

        {/* rowspan */}
        <h3 className={styles.flexTitle}>rowspan Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>rowspan</code> attribute lets a cell span multiple rows. 
          It is useful when merging cells vertically.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<td rowspan="2">Student</td>`}</code>
          <div className={styles.exampleResult}>
            <table border="1">
              <tr>
                <td rowspan="2">Student</td>
                <td>Rahul</td>
              </tr>
              <tr>
                <td>Vishal</td>
              </tr>
            </table>
          </div>
        </div>
        {/* ================= Image (img) Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>12. Image (&lt;img&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;img&gt;</code> tag is used to embed images in a webpage. 
          It is an empty tag (no closing tag) and requires attributes to function properly. 
          Attributes like <code>src</code> and <code>alt</code> are essential, while others control 
          dimensions, lazy loading, and decoding.
        </p>

        {/* src */}
        <h3 className={styles.flexTitle}>src Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>src</code> attribute specifies the path (URL) of the image. 
          Without it, the image will not display.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/100" alt="Placeholder" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/100" alt="Placeholder" />
          </div>
        </div>

        {/* alt */}
        <h3 className={styles.flexTitle}>alt Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>alt</code> attribute provides alternative text if the image fails to load. 
          It also improves accessibility for screen readers and SEO.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="missing.jpg" alt="Nature Image" />`}</code>
          <div className={styles.exampleResult}>
            <img src="missing.jpg" alt="Nature Image" />
          </div>
        </div>

        {/* width & height */}
        <h3 className={styles.flexTitle}>width &amp; height Attributes</h3>
        <p className={styles.flexParagraph}>
          These attributes define the dimensions of the image. 
          They can be specified in pixels or percentages. 
          Modern practice prefers CSS for styling.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/150" width="80" height="80" alt="Resized" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/150" width="80" height="80" alt="Resized" />
          </div>
        </div>

        {/* loading */}
        <h3 className={styles.flexTitle}>loading Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>loading</code> attribute improves performance by controlling how images are loaded. 
          Values: <code>lazy</code> (loads when in view), <code>eager</code> (loads immediately).
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/120" loading="lazy" alt="Lazy Loaded" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/120" loading="lazy" alt="Lazy Loaded" />
          </div>
        </div>

        {/* decoding */}
        <h3 className={styles.flexTitle}>decoding Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>decoding</code> attribute provides a hint to the browser about how to decode the image. 
          Values: <code>sync</code>, <code>async</code>, <code>auto</code>. 
          It can help improve rendering performance.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/120" decoding="async" alt="Async Image" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/120" decoding="async" alt="Async Image" />
          </div>
        </div>

        {/* referrerpolicy */}
        <h3 className={styles.flexTitle}>referrerpolicy Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>referrerpolicy</code> attribute controls what referrer information 
          is sent when fetching the image. 
          Values include <code>no-referrer</code>, <code>origin</code>, <code>strict-origin</code>, etc.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<img src="https://via.placeholder.com/90" referrerpolicy="no-referrer" alt="No Referrer" />`}</code>
          <div className={styles.exampleResult}>
            <img src="https://via.placeholder.com/90" referrerPolicy="no-referrer" alt="No Referrer" />
          </div>
        </div>
        {/* ================= Form (form) Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>13. Form (&lt;form&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;form&gt;</code> tag is used to collect user input and submit it to a server. 
          It supports several important attributes that control how and where the data is sent.
        </p>

        {/* action */}
        <h3 className={styles.flexTitle}>action Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>action</code> attribute defines the URL where the form data should be submitted. 
          If omitted, the data is submitted to the same page.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form action="/submit">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form action="/submit">
              <input type="text" placeholder="Enter name" />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>

        {/* method */}
        <h3 className={styles.flexTitle}>method Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>method</code> attribute specifies how the form data is sent to the server. 
          Common values are <code>GET</code> (data in URL) and <code>POST</code> (data in body).
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form method="post">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form method="post">
              <input type="email" placeholder="Enter email" />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>

        {/* target */}
        <h3 className={styles.flexTitle}>target Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>target</code> attribute specifies where to display the response after submitting the form. 
          Values include <code>_self</code> (default), <code>_blank</code> (new tab), <code>_parent</code>, and <code>_top</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form target="_blank">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form target="_blank">
              <input type="text" placeholder="Search..." />
              <button type="submit">Go</button>
            </form>
          </div>
        </div>

        {/* enctype */}
        <h3 className={styles.flexTitle}>enctype Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>enctype</code> attribute specifies how form data should be encoded before sending. 
          Common values: <code>application/x-www-form-urlencoded</code> (default), 
          <code>multipart/form-data</code> (for file uploads), 
          and <code>text/plain</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form method="post" enctype="multipart/form-data">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form method="post" encType="multipart/form-data">
              <input type="file" />
              <button type="submit">Upload</button>
            </form>
          </div>
        </div>

        {/* autocomplete */}
        <h3 className={styles.flexTitle}>autocomplete Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>autocomplete</code> attribute specifies whether the browser should 
          automatically fill in values for the form. Values: <code>on</code> (default) and <code>off</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form autocomplete="off">...</form>`}</code>
          <div className={styles.exampleResult}>
            <form autoComplete="off">
              <input type="text" placeholder="Username" />
              <input type="password" placeholder="Password" />
              <button type="submit">Login</button>
            </form>
          </div>
        </div>

        {/* novalidate */}
        <h3 className={styles.flexTitle}>novalidate Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>novalidate</code> attribute tells the browser not to validate form fields before submission. 
          Useful when validation is handled by JavaScript.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<form novalidate>...</form>`}</code>
          <div className={styles.exampleResult}>
            <form noValidate>
              <input type="email" placeholder="Enter email" required />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
        {/* ================= Input (input) Tag Attributes ================= */}
        <h2 className={styles.sectionTitle}>14. Input (&lt;input&gt;) Tag Attributes</h2>
        <p className={styles.sectionParagraph}>
          The <code>&lt;input&gt;</code> tag is one of the most important elements in HTML forms. 
          It is used to collect data from users. Different attributes control how input fields behave.
        </p>

        {/* type */}
        <h3 className={styles.flexTitle}>type Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>type</code> attribute defines the kind of input field. 
          Common values include <code>text</code>, <code>password</code>, <code>email</code>, <code>number</code>, <code>checkbox</code>, <code>radio</code>, <code>file</code>, <code>date</code>, and more.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" placeholder="Enter name" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" placeholder="Enter name" />
          </div>
        </div>

        {/* name */}
        <h3 className={styles.flexTitle}>name Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>name</code> attribute gives the input field a name, 
          which is used as the key when submitting form data to the server.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" name="username" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" name="username" placeholder="Enter username" />
          </div>
        </div>

        {/* value */}
        <h3 className={styles.flexTitle}>value Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>value</code> attribute sets the initial value of the input field. 
          For buttons, it defines the label.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" value="Hello" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" defaultValue="Hello" />
          </div>
        </div>

        {/* placeholder */}
        <h3 className={styles.flexTitle}>placeholder Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>placeholder</code> attribute provides a short hint that describes the expected input value.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="email" placeholder="Enter your email" />`}</code>
          <div className={styles.exampleResult}>
            <input type="email" placeholder="Enter your email" />
          </div>
        </div>

        {/* required */}
        <h3 className={styles.flexTitle}>required Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>required</code> attribute makes an input field mandatory. 
          The form will not be submitted unless this field is filled out.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" required />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" placeholder="Required field" required />
          </div>
        </div>

        {/* disabled */}
        <h3 className={styles.flexTitle}>disabled Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>disabled</code> attribute makes the input field un-editable and un-submittable.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" disabled />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" value="Disabled field" disabled />
          </div>
        </div>

        {/* readonly */}
        <h3 className={styles.flexTitle}>readonly Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>readonly</code> attribute makes the input field un-editable, 
          but its value will still be sent when the form is submitted.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" value="Readonly field" readonly />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" defaultValue="Readonly field" readOnly />
          </div>
        </div>
        {/* maxlength */}
        <h3 className={styles.flexTitle}>maxlength Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>maxlength</code> attribute specifies the maximum number of characters 
          allowed in the input field.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" maxlength="5" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" maxLength="5" placeholder="Max 5 chars" />
          </div>
        </div>

        {/* min and max */}
        <h3 className={styles.flexTitle}>min and max Attributes</h3>
        <p className={styles.flexParagraph}>
          The <code>min</code> and <code>max</code> attributes specify the minimum and maximum values 
          allowed for numeric or date input types.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="number" min="1" max="10" />`}</code>
          <div className={styles.exampleResult}>
            <input type="number" min="1" max="10" placeholder="1 to 10" />
          </div>
        </div>

        {/* pattern */}
        <h3 className={styles.flexTitle}>pattern Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>pattern</code> attribute specifies a regular expression 
          that the input's value must match in order to be considered valid.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" pattern="[A-Za-z]{3}" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" pattern="[A-Za-z]{3}" placeholder="3 letters only" />
          </div>
        </div>

        {/* checked */}
        <h3 className={styles.flexTitle}>checked Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>checked</code> attribute is used with checkboxes and radio buttons 
          to make them selected by default.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="checkbox" checked />`}</code>
          <div className={styles.exampleResult}>
            <input type="checkbox" defaultChecked /> Option 1
          </div>
        </div>

        {/* step */}
        <h3 className={styles.flexTitle}>step Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>step</code> attribute specifies the interval between legal numbers for numeric inputs.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="number" step="2" />`}</code>
          <div className={styles.exampleResult}>
            <input type="number" step="2" placeholder="Steps of 2" />
          </div>
        </div>

        {/* multiple */}
        <h3 className={styles.flexTitle}>multiple Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>multiple</code> attribute allows users to select more than one value 
          in file input fields or enter multiple emails in email fields.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="file" multiple />`}</code>
          <div className={styles.exampleResult}>
            <input type="file" multiple />
          </div>
        </div>

        {/* size */}
        <h3 className={styles.flexTitle}>size Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>size</code> attribute specifies the visible width of an input field in characters.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" size="30" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" size="30" placeholder="Wider input box" />
          </div>
        </div>
        {/* autofocus */}
        <h3 className={styles.flexTitle}>autofocus Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>autofocus</code> attribute makes an input field automatically get focus 
          (cursor placed inside) when the page loads.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" autofocus />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" autoFocus placeholder="I have focus by default" />
          </div>
        </div>

        {/* autocomplete */}
        <h3 className={styles.flexTitle}>autocomplete Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>autocomplete</code> attribute specifies whether the browser should 
          suggest previously entered values for the field. 
          It can be <code>on</code> or <code>off</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" autocomplete="on" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" autoComplete="on" placeholder="Try typing something" />
          </div>
        </div>

        {/* list */}
        <h3 className={styles.flexTitle}>list Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>list</code> attribute refers to a <code>&lt;datalist&gt;</code> element 
          that contains predefined options for the input field.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input list="browsers" />`}</code>
          <div className={styles.exampleResult}>
            <input list="browsers" placeholder="Choose a browser" />
            <datalist id="browsers">
              <option value="Chrome" />
              <option value="Firefox" />
              <option value="Edge" />
              <option value="Safari" />
            </datalist>
          </div>
        </div>

        {/* minlength */}
        <h3 className={styles.flexTitle}>minlength Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>minlength</code> attribute specifies the minimum number of characters 
          that the user must enter in the input field.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" minlength="3" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" minLength="3" placeholder="At least 3 chars" />
          </div>
        </div>

        {/* form */}
        <h3 className={styles.flexTitle}>form Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>form</code> attribute associates an input with a specific form 
          (by referencing the form’s <code>id</code>), even if it is outside the form.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" form="myForm" />`}</code>
          <form id="myForm">
            <input type="submit" value="Submit" />
          </form>
          <div className={styles.exampleResult}>
            <input type="text" form="myForm" placeholder="Belongs to myForm" />
          </div>
        </div>

        {/* formenctype */}
        <h3 className={styles.flexTitle}>formenctype Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>formenctype</code> attribute specifies how form data should be encoded 
          when submitting a form (used with <code>method="post"</code>).
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="submit" formenctype="multipart/form-data" />`}</code>
          <div className={styles.exampleResult}>
            <input type="submit" formEncType="multipart/form-data" value="Upload File" />
          </div>
        </div>

        {/* formmethod */}
        <h3 className={styles.flexTitle}>formmethod Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>formmethod</code> attribute specifies the HTTP method (<code>get</code> or <code>post</code>) 
          to be used when submitting a form.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="submit" formmethod="post" />`}</code>
          <div className={styles.exampleResult}>
            <input type="submit" formMethod="post" value="Submit with POST" />
          </div>
        </div>

        {/* formnovalidate */}
        <h3 className={styles.flexTitle}>formnovalidate Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>formnovalidate</code> attribute tells the browser not to validate the input 
          before form submission.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="submit" formnovalidate />`}</code>
          <div className={styles.exampleResult}>
            <input type="submit" formNoValidate value="Submit without Validation" />
          </div>
        </div>

        {/* formtarget */}
        <h3 className={styles.flexTitle}>formtarget Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>formtarget</code> attribute specifies where to display the response 
          after submitting a form (e.g., <code>_blank</code> to open in a new tab).
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="submit" formtarget="_blank" />`}</code>
          <div className={styles.exampleResult}>
            <input type="submit" formTarget="_blank" value="Submit in New Tab" />
          </div>
        </div>
        {/* alt */}
        <h3 className={styles.flexTitle}>alt Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>alt</code> attribute provides alternative text for an input of type 
          <code>image</code>, displayed if the image cannot be loaded.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="image" src="submit.png" alt="Submit Button" />`}</code>
          <div className={styles.exampleResult}>
            <input type="image" src="https://via.placeholder.com/50" alt="Submit Button" />
          </div>
        </div>

        {/* src */}
        <h3 className={styles.flexTitle}>src Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>src</code> attribute specifies the URL of the image used in 
          an input with <code>type="image"</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="image" src="button.png" />`}</code>
          <div className={styles.exampleResult}>
            <input type="image" src="https://via.placeholder.com/60x30" alt="Image Button" />
          </div>
        </div>

        {/* height */}
        <h3 className={styles.flexTitle}>height Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>height</code> attribute defines the height (in pixels) of 
          an <code>image</code> input element.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="image" src="button.png" height="40" />`}</code>
          <div className={styles.exampleResult}>
            <input type="image" src="https://via.placeholder.com/80" height="40" alt="Small Button" />
          </div>
        </div>

        {/* width */}
        <h3 className={styles.flexTitle}>width Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>width</code> attribute defines the width (in pixels) of 
          an <code>image</code> input element.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="image" src="button.png" width="100" />`}</code>
          <div className={styles.exampleResult}>
            <input type="image" src="https://via.placeholder.com/150" width="100" alt="Wide Button" />
          </div>
        </div>

        {/* dirname */}
        <h3 className={styles.flexTitle}>dirname Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>dirname</code> attribute adds the text direction (ltr/rtl) of the input 
          to the form submission data.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" name="user" dirname="user.dir" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" name="user" dir="rtl" dirname="user.dir" placeholder="RTL direction" />
          </div>
        </div>
        {/* label */}
        <h3 className={styles.flexTitle}>label Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>label</code> attribute is not a direct attribute of 
          <code>&lt;input&gt;</code> but is used with the <code>&lt;label&gt;</code> element. 
          It defines a caption for an input field and improves accessibility. 
          Clicking the label automatically focuses the input.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<label for="email">Email:</label>
<input type="email" id="email" />`}</code>
          <div className={styles.exampleResult}>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" />
          </div>
        </div>

        {/* max */}
        <h3 className={styles.flexTitle}>max Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>max</code> attribute specifies the maximum value allowed for 
          number, range, date, datetime-local, month, time, and week input types.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="number" max="10" />`}</code>
          <div className={styles.exampleResult}>
            <input type="number" max="10" />
          </div>
        </div>

        {/* min */}
        <h3 className={styles.flexTitle}>min Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>min</code> attribute specifies the minimum value allowed for 
          number, range, date, datetime-local, month, time, and week input types.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="number" min="5" />`}</code>
          <div className={styles.exampleResult}>
            <input type="number" min="5" />
          </div>
        </div>

        {/* multiple */}
        <h3 className={styles.flexTitle}>multiple Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>multiple</code> attribute allows users to select multiple values 
          for inputs like <code>file</code> or <code>email</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="file" multiple />`}</code>
          <div className={styles.exampleResult}>
            <input type="file" multiple />
          </div>
        </div>

        {/* pattern */}
        <h3 className={styles.flexTitle}>pattern Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>pattern</code> attribute defines a regular expression the input value 
          must match to be considered valid.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" pattern="[A-Za-z]{3}" placeholder="Enter 3 letters" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" pattern="[A-Za-z]{3}" placeholder="Enter 3 letters" />
          </div>
        </div>

        {/* placeholder */}
        <h3 className={styles.flexTitle}>placeholder Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>placeholder</code> attribute provides a hint or example text 
          shown inside the input field until the user enters a value.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" placeholder="Enter your name" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" placeholder="Enter your name" />
          </div>
        </div>

        {/* readonly */}
        <h3 className={styles.flexTitle}>readonly Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>readonly</code> attribute makes an input field uneditable, 
          but its value can still be copied and submitted.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" value="Read-only text" readonly />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" value="Read-only text" readOnly />
          </div>
        </div>
        {/* required */}
        <h3 className={styles.flexTitle}>required Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>required</code> attribute specifies that an input field must be 
          filled out before submitting the form. If left empty, the browser shows 
          a validation message.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" required />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" required />
          </div>
        </div>

        {/* size */}
        <h3 className={styles.flexTitle}>size Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>size</code> attribute specifies the width of an input field 
          in terms of the number of characters. It only applies to <code>text</code>, 
          <code>search</code>, <code>tel</code>, <code>url</code>, and <code>password</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" size="30" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" size="30" />
          </div>
        </div>

        {/* step */}
        <h3 className={styles.flexTitle}>step Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>step</code> attribute specifies the legal number intervals 
          for inputs like <code>number</code>, <code>range</code>, <code>date</code>, 
          and <code>time</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="number" step="2" />`}</code>
          <div className={styles.exampleResult}>
            <input type="number" step="2" />
          </div>
        </div>

        {/* value */}
        <h3 className={styles.flexTitle}>value Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>value</code> attribute defines the initial value of an input field. 
          The user can change it unless it is <code>readonly</code> or <code>disabled</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" value="Hello World" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" value="Hello World" />
          </div>
        </div>

        {/* list */}
        <h3 className={styles.flexTitle}>list Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>list</code> attribute refers to a <code>&lt;datalist&gt;</code> 
          element that contains predefined options for the input.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input list="browsers" />
<datalist id="browsers">
  <option value="Chrome" />
  <option value="Firefox" />
  <option value="Edge" />
</datalist>`}</code>
          <div className={styles.exampleResult}>
            <input list="browsers" />
            <datalist id="browsers">
              <option value="Chrome" />
              <option value="Firefox" />
              <option value="Edge" />
            </datalist>
          </div>
        </div>

        {/* autocomplete */}
        <h3 className={styles.flexTitle}>autocomplete Attribute</h3>
        <p className={styles.flexParagraph}>
          The <code>autocomplete</code> attribute enables or disables the browser’s 
          suggestion feature for input fields. Values can be <code>on</code> or <code>off</code>.
        </p>
        <div className={styles.exampleBlock}>
          <code>{`<input type="text" autocomplete="off" />`}</code>
          <div className={styles.exampleResult}>
            <input type="text" autoComplete="off" />
          </div>
        </div>
{/* 15. Form Tag Attributes */}
<div className="attribute-section">
  <h2 className="attribute-title">15. Form Tag Attributes</h2>
  <p className="attribute-description">
    The <code>&lt;form&gt;</code> tag collects user input. Its attributes control 
    how and where the data is sent:
  </p>

  <ul className="attribute-list">
    <li><strong>action</strong>: URL to send form data.</li>
    <li><strong>method</strong>: HTTP method (GET / POST).</li>
    <li><strong>enctype</strong>: Data encoding (e.g., multipart/form-data for files).</li>
    <li><strong>target</strong>: Where to open the response (_self, _blank, etc.).</li>
    <li><strong>novalidate</strong>: Disables validation.</li>
    <li><strong>accept-charset</strong>: Character encoding (default UTF-8).</li>
  </ul>

  <div className="exampleBlock">
    <h3>Example:</h3>
    <pre>
{`<form action="/submit" method="post" enctype="multipart/form-data">
  <input type="text" name="username" placeholder="Enter name" />
  <input type="file" name="profile" />
  <button type="submit">Submit</button>
</form>`}
    </pre>

    <h3>Result:</h3>
    <form action="/submit" method="post" encType="multipart/form-data">
      <input type="text" name="username" placeholder="Enter name" />
      <input type="file" name="profile" />
      <button type="submit">Submit</button>
    </form>
  </div>
</div>
{/* 16. Table Tag Attributes */}
<div className="attribute-section">
  <h2 className="attribute-title">16. Table Tag Attributes</h2>
  <p className="attribute-description">
    The <code>&lt;table&gt;</code> tag is used to display tabular data. 
    These attributes help in controlling its look and behavior:
  </p>

  <ul className="attribute-list">
    <li><strong>border</strong>: Sets the border width of the table.</li>
    <li><strong>cellpadding</strong>: Space between cell content and its border.</li>
    <li><strong>cellspacing</strong>: Space between individual table cells.</li>
    <li><strong>width</strong>: Defines table width (in px or %).</li>
    <li><strong>align</strong>: Aligns the table (left, center, right).</li>
    <li><strong>bgcolor</strong>: Sets table background color.</li>
  </ul>

  <div className="exampleBlock">
    <h3>Example:</h3>
    <pre>
{`<table border="1" cellpadding="10" cellspacing="5" width="80%" align="center" bgcolor="#f9f9f9">
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>Vishal</td>
    <td>22</td>
  </tr>
</table>`}
    </pre>

    <h3>Result:</h3>
    <table border="1" cellPadding="10" cellSpacing="5" width="80%" align="center" bgcolor="#f9f9f9">
      <tr>
        <th>Name</th>
        <th>Age</th>
      </tr>
      <tr>
        <td>Vishal</td>
        <td>22</td>
      </tr>
    </table>
  </div>
</div>
{/* 17. Image Tag Attributes */}
<div className="attribute-section">
  <h2 className="attribute-title">17. Image Tag Attributes</h2>
  <p className="attribute-description">
    The <code>&lt;img&gt;</code> tag is used to display images. 
    Its attributes define the source, size, and accessibility of the image:
  </p>

  <ul className="attribute-list">
    <li><strong>src</strong>: Path or URL of the image file.</li>
    <li><strong>alt</strong>: Alternative text (shown if image fails, improves accessibility).</li>
    <li><strong>width</strong>: Width of the image (px or %).</li>
    <li><strong>height</strong>: Height of the image (px or %).</li>
    <li><strong>title</strong>: Tooltip text when hovering over the image.</li>
    <li><strong>loading</strong>: Lazy or eager loading of the image.</li>
  </ul>

  <div className="exampleBlock">
    <h3>Example:</h3>
    <pre>
{`<img src="https://via.placeholder.com/150" 
     alt="Sample Image" 
     width="150" 
     height="150" 
     title="Placeholder Image" 
     loading="lazy" />`}
    </pre>

    <h3>Result:</h3>
    <img 
      src="https://via.placeholder.com/150" 
      alt="Sample Image" 
      width="150" 
      height="150" 
      title="Placeholder Image" 
      loading="lazy" 
    />
  </div>
</div>
{/* 18. Audio Tag Attributes */}
<div className="attribute-section">
  <h2 className="attribute-title">18. Audio Tag Attributes</h2>
  <p className="attribute-description">
    The <code>&lt;audio&gt;</code> tag is used to embed sound content like music or audio clips. 
    Its attributes control playback and user interaction:
  </p>

  <ul className="attribute-list">
    <li><strong>src</strong>: Path/URL of the audio file.</li>
    <li><strong>controls</strong>: Displays play, pause, and volume controls.</li>
    <li><strong>autoplay</strong>: Audio plays automatically (not recommended for UX).</li>
    <li><strong>loop</strong>: Repeats the audio file once it ends.</li>
    <li><strong>muted</strong>: Starts the audio in muted mode.</li>
    <li><strong>preload</strong>: Hints how much data to preload (<code>auto</code>, <code>metadata</code>, <code>none</code>).</li>
  </ul>

  <div className="exampleBlock">
    <h3>Example:</h3>
    <pre>
{`<audio src="sample.mp3" controls autoplay loop muted preload="auto">
  Your browser does not support the audio element.
</audio>`}
    </pre>

    <h3>Result:</h3>
    <audio src="https://www.w3schools.com/html/horse.mp3" controls autoplay loop muted preload="auto">
      Your browser does not support the audio element.
    </audio>
  </div>
</div>
{/* 19. Video Tag Attributes */}
<div className="attribute-section">
  <h2 className="attribute-title">19. Video Tag Attributes</h2>
  <p className="attribute-description">
    The <code>&lt;video&gt;</code> tag is used to embed video content. 
    Its attributes define how the video is displayed and controlled:
  </p>

  <ul className="attribute-list">
    <li><strong>src</strong>: Path/URL of the video file.</li>
    <li><strong>controls</strong>: Shows play, pause, and volume buttons.</li>
    <li><strong>autoplay</strong>: Starts playing automatically (muted required for most browsers).</li>
    <li><strong>loop</strong>: Replays video when it ends.</li>
    <li><strong>muted</strong>: Starts video muted.</li>
    <li><strong>width / height</strong>: Sets video dimensions.</li>
    <li><strong>poster</strong>: Defines an image displayed before the video starts.</li>
    <li><strong>preload</strong>: How much of the video is preloaded (<code>auto</code>, <code>metadata</code>, <code>none</code>).</li>
  </ul>

  <div className="exampleBlock">
    <h3>Example:</h3>
    <pre>
{`<video width="320" height="240" controls autoplay loop muted poster="poster.png">
  <source src="sample.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>`}
    </pre>

    <h3>Result:</h3>
    <video className='video' width="320" height="240" controls autoplay loop muted poster="https://via.placeholder.com/320x240.png">
      <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  </div>
</div>





      </div>
    </>
  )
}

export default Attributes;
