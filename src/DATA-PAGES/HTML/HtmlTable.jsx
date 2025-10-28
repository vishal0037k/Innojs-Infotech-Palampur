import React from "react";
import HtmlHeader from "./HtmlHeader";
import styles from "./HtmlTable.module.css";

const HtmlTable = () => {
  return (
    <>
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      <div className={styles.tableMain}>
        <h1>HTML Tables</h1>
        <p>
          The <code>&lt;table&gt;</code> tag in HTML is used to represent data in
          rows and columns, making it easier to organize information like
          schedules, product data, or comparisons. A table is structured with
          rows (<code>&lt;tr&gt;</code>), columns defined by table data cells (
          <code>&lt;td&gt;</code>), and headers (<code>&lt;th&gt;</code>) to
          label the columns or rows. Tables can also have captions, borders, and
          styles applied to improve readability.
        </p>

        {/* Basic Table */}
        <h2>Basic Example of a Table</h2>
        <div className={styles.example}>
          <h3>Code:</h3>
          <pre>
            <code>{`
<table border="1">
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>City</th>
  </tr>
  <tr>
    <td>John</td>
    <td>25</td>
    <td>New York</td>
  </tr>
  <tr>
    <td>Alice</td>
    <td>30</td>
    <td>London</td>
  </tr>
  <tr>
    <td>Rahul</td>
    <td>28</td>
    <td>Delhi</td>
  </tr>
</table>
            `}</code>
          </pre>

          <h3>Result:</h3>
          <div className={styles.result}>
            <table border="1">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>City</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John</td>
                  <td>25</td>
                  <td>New York</td>
                </tr>
                <tr>
                  <td>Alice</td>
                  <td>30</td>
                  <td>London</td>
                </tr>
                <tr>
                  <td>Rahul</td>
                  <td>28</td>
                  <td>Delhi</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Advanced Table */}
        <h2>Advanced Table Features</h2>
        <p>
          HTML tables can also use attributes like{" "}
          <code>&lt;caption&gt;</code> to add a heading,{" "}
          <code>colspan</code> to merge columns, and <code>rowspan</code> to
          merge rows. These features make tables more powerful for presenting
          structured data, such as timetables or invoices.
        </p>

        <div className={styles.example}>
          <h3>Code:</h3>
          <pre>
            <code>{`
<table border="1">
  <caption>Student Marks Table</caption>
  <tr>
    <th>Name</th>
    <th colspan="2">Marks</th>
    <th rowspan="2">Result</th>
  </tr>
  <tr>
    <th></th>
    <th>Math</th>
    <th>Science</th>
  </tr>
  <tr>
    <td>John</td>
    <td>85</td>
    <td>90</td>
    <td>Pass</td>
  </tr>
  <tr>
    <td>Alice</td>
    <td>92</td>
    <td>88</td>
    <td>Pass</td>
  </tr>
  <tr>
    <td>Rahul</td>
    <td>70</td>
    <td>65</td>
    <td>Pass</td>
  </tr>
</table>
            `}</code>
          </pre>

          <h3>Result:</h3>
          <div className={styles.result}>
            <table border="1">
              <caption>Student Marks Table</caption>
              <thead>
                <tr>
                  <th>Name</th>
                  <th colSpan="2">Marks</th>
                  <th rowSpan="2">Result</th>
                </tr>
                <tr>
                  <th></th>
                  <th>Math</th>
                  <th>Science</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John</td>
                  <td>85</td>
                  <td>90</td>
                  <td>Pass</td>
                </tr>
                <tr>
                  <td>Alice</td>
                  <td>92</td>
                  <td>88</td>
                  <td>Pass</td>
                </tr>
                <tr>
                  <td>Rahul</td>
                  <td>70</td>
                  <td>65</td>
                  <td>Pass</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlTable;
