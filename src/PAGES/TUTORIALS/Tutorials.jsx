import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Tutorials.module.css";

const tutorials = [
  "HTML", "CSS", "JAVASCRIPT", "SQL", "PYTHON", "JAVA", "PHP", "C", "C++", "C#",
  "BOOTSTRAP", "REACT", "MYSQL", "JQUERY", "EXCEL", "XML", "DJANGO", "NUMPY",
  "PANDAS", "NODEJS", "DSA", "TYPESCRIPT", "ANGULAR", "GIT", "POSTGRESQL",
  "MONGODB", "ASP", "AI", "R", "GO", "KOTLIN", "SASS", "VUE", "GEN AI", "SCIPY",
  "CYBERSECURITY", "DATA SCIENCE", "INTRO TO PROGRAMMING", "BASH", "RUST"
];

const gradients = [
  "linear-gradient(135deg, #ffecd2, #fcb69f)",
  "linear-gradient(135deg, #c2e9fb, #a1c4fd)",
  "linear-gradient(135deg, #f6d365, #fda085)",
  "linear-gradient(135deg, #d4fc79, #96e6a1)",
  "linear-gradient(135deg, #a1ffce, #faffd1)",
  "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
  "linear-gradient(135deg, #ff9a9e, #fecfef)",
  "linear-gradient(135deg, #cfd9df, #e2ebf0)",
  "linear-gradient(135deg, #ffdde1, #ee9ca7)",
  "linear-gradient(135deg, #e0c3fc, #8ec5fc)"
];

const Tutorials = () => {
  const [search, setSearch] = useState("");

  // Filter tutorials based on search input
  const filteredTutorials = tutorials.filter(tutorial =>
    tutorial.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Search Tutorials Here</h1>
      
      <input
        type="search"
        placeholder="🔍 Type to search..."
        className={styles.searchInput}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className={styles.container}>
        {filteredTutorials.length > 0 ? (
          filteredTutorials.map((name, idx) => (
            <div
              key={idx}
              className={styles.card}
              style={{ background: gradients[idx % gradients.length] }}
            >
              <h2>{name}</h2>
              <p>Learn {name} with practical tutorials and examples.</p>

              <Link to={`/tutorials/${name.toLowerCase().replace(/\s+/g, "-")}`}>
                <button className={styles.button}>Start Learning</button>
              </Link>
            </div>
          ))
        ) : (
          <p className={styles.noResults}>No tutorials found.</p>
        )}
      </div>
    </div>
  );
};

export default Tutorials;
