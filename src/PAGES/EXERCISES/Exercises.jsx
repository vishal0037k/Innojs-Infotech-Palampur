import React from "react";
import styles from "./Exercises.module.css";

const quizzes = [
  "HTML Quiz", "CSS Quiz", "JavaScript Quiz", "SQL Quiz", "Python Quiz",
  "Java Quiz", "PHP Quiz", "C Quiz", "C++ Quiz", "C# Quiz",
  "Bootstrap Quiz", "React Quiz", "MySQL Quiz", "jQuery Quiz", "Excel Quiz",
  "XML Quiz", "Django Quiz", "NumPy Quiz", "Pandas Quiz", "Node.js Quiz",
  "DSA Quiz", "TypeScript Quiz", "Angular Quiz", "Git Quiz", "PostgreSQL Quiz",
  "MongoDB Quiz", "ASP Quiz", "AI Quiz", "R Quiz", "Go Quiz",
  "Kotlin Quiz", "Sass Quiz", "Vue Quiz", "Gen AI Quiz", "SciPy Quiz",
  "Cybersecurity Quiz", "Data Science Quiz", "Intro to Programming Quiz", "Bash Quiz", "Rust Quiz",
];

const pastelColors = [
  "#FFD8D8", "#D8FFD8", "#D8E0FF", "#FFF8D8", "#FFD8F0",
  "#D8FFF7", "#FFE0B8", "#E0D8FF", "#F8FFD8", "#FFD8B8",
  "#F0D8FF", "#D8FFE8", "#FFE8D8", "#D8F0FF", "#FFD8C8",
  "#D8FFD0", "#FFE0D8", "#E8FFD8", "#FFD8E0", "#D8E8FF"
];

// Helper function to darken pastel for buttons
const darkenColor = (hex, amount = 30) => {
  let col = hex.replace("#", "");
  let num = parseInt(col, 16);
  let r = Math.max(0, (num >> 16) - amount);
  let g = Math.max(0, ((num >> 8) & 0x00FF) - amount);
  let b = Math.max(0, (num & 0x0000FF) - amount);
  return `rgb(${r},${g},${b})`;
};

const Exercises = () => {
  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Practice Quizzes</h1>
      <div className={styles.grid}>
        {quizzes.map((quiz, index) => {
          const bgColor = pastelColors[index % pastelColors.length];
          const btnColor = darkenColor(bgColor, 40);
          return (
            <div
              key={index}
              className={styles.card}
              style={{ backgroundColor: bgColor }}
            >
              <h2>{quiz}</h2>
              <p>Test your knowledge with {quiz}.</p>
              <button style={{ backgroundColor: btnColor }}>
                Start Quiz
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Exercises;
