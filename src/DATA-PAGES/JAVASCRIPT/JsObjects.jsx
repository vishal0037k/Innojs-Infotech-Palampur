import React from "react";
import JsHeader from "./JsHeader";
import styles from "./JsMain.module.css";

const JsObjects = () => {
  return (
    <>
      <JsHeader />
      <div className={styles.introMain}>
        <h1 className={styles.title}>🧩 JavaScript Objects</h1>

        {/* Definition */}
        <h2 className={styles.subtitle}>📖 Definition</h2>
        <p className={styles.description}>
          In JavaScript, an <b>object</b> is a standalone entity with properties
          and values. It is used to represent real-world data like a car, user,
          or product. Objects are the most important data structure in
          JavaScript because almost everything is an object (functions, arrays,
          etc.).
        </p>

        {/* Object Literals & Constructor */}
        <div className={styles.exampleBlock}>
          <h3>1️⃣ Object Literals & Constructor</h3>
          <p>
            Objects can be created in two main ways: using literals or using the
            <b> Object constructor</b>. Literals are the simplest and most
            commonly used method. Constructors provide more flexibility for
            dynamic creation of objects.
          </p>
          <pre className={styles.code}>
{`// Object Literal
const car = { brand: "BMW", model: "X5" };

// Object Constructor
const person = new Object();
person.name = "John";
person.age = 25;`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> car = {"{ brand: 'BMW', model: 'X5' }"} | person =
            {"{ name: 'John', age: 25 }"}
          </div>
        </div>

        {/* Accessing */}
        <div className={styles.exampleBlock}>
          <h3>2️⃣ Accessing Properties</h3>
          <p>
            You can access object properties using <b>dot notation</b> or{" "}
            <b>bracket notation</b>. Dot notation is cleaner, but bracket
            notation is useful for dynamic keys or when property names have
            spaces or special characters.
          </p>
          <pre className={styles.code}>
{`const user = { name: "Alice", age: 30 };
console.log(user.name);      // Dot notation
console.log(user["age"]);    // Bracket notation`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Alice, 30
          </div>
        </div>

        {/* Adding & Modifying */}
        <div className={styles.exampleBlock}>
          <h3>3️⃣ Adding & Modifying Properties</h3>
          <p>
            Objects are mutable, so you can add or modify properties at any
            time. This makes them flexible but requires careful handling to
            avoid overwriting data unintentionally. New properties can be added
            with dot or bracket notation.
          </p>
          <pre className={styles.code}>
{`const user = { name: "Bob" };
user.age = 22;      // Add new property
user.name = "Sam";  // Modify existing property`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {"{ name: 'Sam', age: 22 }"}
          </div>
        </div>

        {/* Dynamic Keys */}
        <div className={styles.exampleBlock}>
          <h3>4️⃣ Dynamic Keys</h3>
          <p>
            Bracket notation allows using variables as property keys. This is
            called <b>dynamic property access</b>. It is useful when working
            with user input or dynamically generated property names.
          </p>
          <pre className={styles.code}>
{`const key = "color";
const car = {};
car[key] = "Red";`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {"{ color: 'Red' }"}
          </div>
        </div>

        {/* Data Modeling */}
        <div className={styles.exampleBlock}>
          <h3>5️⃣ Data Modeling</h3>
          <p>
            Objects are great for modeling real-world entities. For example, a
            student object can hold name, age, subjects, and nested objects. You
            can also use arrays inside objects for collections of values.
          </p>
          <pre className={styles.code}>
{`const student = {
  name: "Ravi",
  age: 21,
  subjects: ["Math", "Science"],
  address: { city: "Delhi", country: "India" }
};`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> Object with nested data and arrays.
          </div>
        </div>

        {/* Pass by Value vs Reference */}
        <div className={styles.exampleBlock}>
          <h3>6️⃣ Pass by Value vs Reference</h3>
          <p>
            Primitive values (like numbers, strings) are passed by value, while
            objects are passed by reference. This means modifying an object
            through one variable affects the original object too.
          </p>
          <pre className={styles.code}>
{`let a = 10;
let b = a;
b = 20; // a is still 10

let obj1 = { name: "Tom" };
let obj2 = obj1;
obj2.name = "Jerry";`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> obj1.name becomes "Jerry"
          </div>
        </div>

        {/* Comparison by Reference */}
        <div className={styles.exampleBlock}>
          <h3>7️⃣ Comparison by Reference</h3>
          <p>
            Two objects are only equal if they reference the same memory
            location. Even if two objects have the same properties and values,
            they are not equal unless they point to the same reference.
          </p>
          <pre className={styles.code}>
{`const obj1 = { name: "John" };
const obj2 = { name: "John" };
console.log(obj1 === obj2); // false
console.log(obj1 === obj1); // true`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> false, true
          </div>
        </div>

        {/* Object Methods */}
        <h2 className={styles.subtitle}>🛠️ Common Object Methods</h2>

        <div className={styles.exampleBlock}>
          <h3>🔑 Object.keys()</h3>
          <p>
            Returns an array of the object’s property names. Useful for looping
            through properties dynamically.
          </p>
          <pre className={styles.code}>
{`const user = { name: "Sam", age: 25 };
console.log(Object.keys(user));`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> ["name", "age"]
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>🔑 Object.values()</h3>
          <p>
            Returns an array of the object’s property values. Often used to get
            only values without keys.
          </p>
          <pre className={styles.code}>
{`const user = { name: "Sam", age: 25 };
console.log(Object.values(user));`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> ["Sam", 25]
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>🔑 Object.entries()</h3>
          <p>
            Returns an array of key-value pairs from the object. It is useful
            for looping with destructuring.
          </p>
          <pre className={styles.code}>
{`const user = { name: "Sam", age: 25 };
console.log(Object.entries(user));`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> [["name", "Sam"], ["age", 25]]
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>🔧 Object.assign()</h3>
          <p>
            Copies properties from one or more source objects into a target
            object. Often used for cloning or merging objects.
          </p>
          <pre className={styles.code}>
{`const obj1 = { a: 1 };
const obj2 = { b: 2 };
const result = Object.assign({}, obj1, obj2);`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {"{ a: 1, b: 2 }"}
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>🧊 Object.freeze()</h3>
          <p>
            Prevents adding, deleting, or modifying properties of an object. The
            object becomes immutable.
          </p>
          <pre className={styles.code}>
{`const obj = { name: "Sam" };
Object.freeze(obj);
obj.name = "John"; // Ignored`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {"{ name: 'Sam' }"}
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>🔒 Object.seal()</h3>
          <p>
            Prevents adding or deleting properties, but allows modification of
            existing ones.
          </p>
          <pre className={styles.code}>
{`const obj = { name: "Sam" };
Object.seal(obj);
obj.age = 30; // Not added
obj.name = "John";`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> {"{ name: 'John' }"}
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>✔️ hasOwnProperty()</h3>
          <p>
            Checks if the object contains the specified property as its own (not
            inherited).
          </p>
          <pre className={styles.code}>
{`const user = { name: "Sam" };
console.log(user.hasOwnProperty("name"));`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> true
          </div>
        </div>

        <div className={styles.exampleBlock}>
          <h3>🏗️ Object.create()</h3>
          <p>
            Creates a new object with the specified prototype. This is useful
            for inheritance in JavaScript.
          </p>
          <pre className={styles.code}>
{`const person = { greet() { return "Hello"; } };
const user = Object.create(person);
console.log(user.greet());`}
          </pre>
          <div className={styles.resultBox}>
            <b>Result:</b> "Hello"
          </div>
        </div>
      </div>
    </>
  );
};

export default JsObjects;
