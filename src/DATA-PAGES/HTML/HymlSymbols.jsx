import React from "react";
import HtmlHeader from "./HtmlHeader";
import styles from "./HtmlSymbols.module.css";

const HtmlSymbols = () => {
  return (
    <>
      {/* Header */}
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      {/* Main */}
      <div className={styles.symbolsMain}>
        <h1 className={styles.title}>HTML Symbols & Entities</h1>

        <p className={styles.description}>
          In HTML, some characters are reserved (like <code>&lt;</code>,{" "}
          <code>&gt;</code>, and <code>&amp;</code>) and cannot be used directly
          in content because they are interpreted as code. To display them, we
          use <b>HTML Entities</b>. Entities start with an ampersand (&) and end
          with a semicolon (;). HTML also provides many symbols like ©, ®, ™,
          arrows, math signs, and currency symbols.
        </p>

        {/* Quick Reference Table */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Quick Reference Table</h2>
          <table className={styles.symbolTable}>
            <thead>
              <tr>
                <th>Entity</th>
                <th>Symbol</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>&amp;lt;</td>
                <td>&lt;</td>
                <td>Less than</td>
              </tr>
              <tr>
                <td>&amp;gt;</td>
                <td>&gt;</td>
                <td>Greater than</td>
              </tr>
              <tr>
                <td>&amp;amp;</td>
                <td>&amp;</td>
                <td>Ampersand</td>
              </tr>
              <tr>
                <td>&amp;copy;</td>
                <td>&copy;</td>
                <td>Copyright</td>
              </tr>
              <tr>
                <td>&amp;reg;</td>
                <td>&reg;</td>
                <td>Registered Trademark</td>
              </tr>
              <tr>
                <td>&amp;euro;</td>
                <td>&euro;</td>
                <td>Euro Currency</td>
              </tr>
              <tr>
                <td>&amp;yen;</td>
                <td>&yen;</td>
                <td>Yen Currency</td>
              </tr>
              <tr>
                <td>&amp;hearts;</td>
                <td>&hearts;</td>
                <td>Heart</td>
              </tr>
              <tr>
                <td>&amp;infin;</td>
                <td>&infin;</td>
                <td>Infinity</td>
              </tr>
              <tr>
                <td>&amp;sum;</td>
                <td>&sum;</td>
                <td>Summation</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Reserved Characters */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>1. Reserved Characters</h2>
          <p className={styles.text}>
            Certain characters have special meanings in HTML. To display them as
            text, you must use their entity codes.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`&lt;  &gt;  &amp;  &quot;  &apos;`}</code>
            </pre>
            <h3>Result:</h3>
            <p className={styles.demoText}>
              &lt; &gt; &amp; &quot; &apos;
            </p>
          </div>
        </div>

        {/* Currency Symbols */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>2. Currency Symbols</h2>
          <p className={styles.text}>
            HTML provides entities for different currencies.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`&dollar;  &euro;  &pound;  &yen;  &#8377;`}</code>
            </pre>
            <h3>Result:</h3>
            <p className={styles.demoText}>
              &dollar; &euro; &pound; &yen; &#8377;
            </p>
          </div>
        </div>

        {/* Mathematical Symbols */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>3. Mathematical Symbols</h2>
          <p className={styles.text}>
            Mathematical operators and relations can also be displayed using
            entities.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`&plus;  &minus;  &times;  &divide;  &le;  &ge;`}</code>
            </pre>
            <h3>Result:</h3>
            <p className={styles.demoText}>
              &plus; &minus; &times; &divide; &le; &ge;
            </p>
          </div>
        </div>

        {/* Arrows */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>4. Arrows</h2>
          <p className={styles.text}>
            Arrows are commonly used in navigation, diagrams, and design.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`&larr;  &uarr;  &rarr;  &darr;  &harr;`}</code>
            </pre>
            <h3>Result:</h3>
            <p className={styles.demoText}>
              &larr; &uarr; &rarr; &darr; &harr;
            </p>
          </div>
        </div>

        {/* Trademark & Copyright */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>5. Trademark & Copyright Symbols</h2>
          <p className={styles.text}>
            These symbols are useful for legal notices, branding, and product
            information.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`&copy;  &reg;  &trade;`}</code>
            </pre>
            <h3>Result:</h3>
            <p className={styles.demoText}>
              &copy; &reg; &trade;
            </p>
          </div>
        </div>

        {/* Other Useful Symbols */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>6. Other Useful Symbols</h2>
          <p className={styles.text}>
            Here are 10 more commonly used symbols in HTML:
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`&hearts;  &spades;  &clubs;  &diams;  
&check;  &cross;  &infin;  &sum;  
&pi;  &micro;`}</code>
            </pre>
            <h3>Result:</h3>
            <p className={styles.demoText}>
              &hearts; &spades; &clubs; &diams; &check; &cross; &infin; &sum; &pi; &micro;
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlSymbols;
