import React from "react";
import { useParams } from "react-router-dom";

const roadmaps = {
  "web-development": [
    { step: "1️⃣", title: "HTML & CSS", desc: "Start with the basics of structure and styling." },
    { step: "2️⃣", title: "JavaScript", desc: "Learn how to add interactivity and logic to web pages." },
    { step: "3️⃣", title: "Frontend Frameworks", desc: "Explore React or Vue to build modern UIs." },
    { step: "4️⃣", title: "Backend (Node.js or PHP)", desc: "Understand how to manage data and APIs." },
    { step: "5️⃣", title: "Databases", desc: "Learn SQL or MongoDB for storing and retrieving data." },
    { step: "6️⃣", title: "Version Control", desc: "Master Git & GitHub for collaboration." },
  ],

  "python": [
    { step: "1️⃣", title: "Python Basics", desc: "Learn syntax, variables, loops, and functions." },
    { step: "2️⃣", title: "OOP in Python", desc: "Understand classes, objects, and inheritance." },
    { step: "3️⃣", title: "Data Handling", desc: "Work with JSON, CSV, and file I/O." },
    { step: "4️⃣", title: "Libraries", desc: "Learn NumPy, Pandas, and Matplotlib for data tasks." },
    { step: "5️⃣", title: "Web or AI Path", desc: "Pick Django for web, or AI/ML with Scikit-learn." },
  ],

  "php": [
    { step: "1️⃣", title: "PHP Basics", desc: "Understand syntax, variables, and conditionals." },
    { step: "2️⃣", title: "Forms & Validation", desc: "Learn to process user inputs securely." },
    { step: "3️⃣", title: "MySQL Integration", desc: "Connect PHP with MySQL databases." },
    { step: "4️⃣", title: "OOP in PHP", desc: "Work with classes and objects for cleaner code." },
    { step: "5️⃣", title: "Frameworks", desc: "Explore Laravel to build large-scale apps easily." },
  ],

  "digital-marketing": [
    { step: "1️⃣", title: "Marketing Basics", desc: "Understand marketing funnels and customer journey." },
    { step: "2️⃣", title: "SEO", desc: "Learn keyword research and on-page optimization." },
    { step: "3️⃣", title: "Social Media", desc: "Use Instagram, LinkedIn, and Meta ads effectively." },
    { step: "4️⃣", title: "Analytics", desc: "Use Google Analytics & Search Console for insights." },
    { step: "5️⃣", title: "Email & Content Marketing", desc: "Learn to write and automate effective campaigns." },
  ],

  "ai-and-development": [
    { step: "1️⃣", title: "Python Fundamentals", desc: "AI starts with strong Python skills." },
    { step: "2️⃣", title: "Math for AI", desc: "Brush up on linear algebra, calculus, and probability." },
    { step: "3️⃣", title: "Machine Learning", desc: "Learn supervised and unsupervised algorithms." },
    { step: "4️⃣", title: "Deep Learning", desc: "Work with TensorFlow or PyTorch." },
    { step: "5️⃣", title: "Projects", desc: "Build AI models and integrate them into apps." },
  ],

 
  "web-designing": [
    { step: "1️⃣", title: "Design Principles", desc: "Understand color theory, contrast, and layout basics." },
    { step: "2️⃣", title: "Typography & Spacing", desc: "Learn how to create readable and elegant UI designs." },
    { step: "3️⃣", title: "Figma / Adobe XD", desc: "Use design tools to create professional mockups." },
    { step: "4️⃣", title: "HTML & CSS", desc: "Convert your UI designs into responsive web pages." },
    { step: "5️⃣", title: "UI/UX Enhancement", desc: "Add animations and accessibility for better experience." },
  ],


  "team-lead": [
    { step: "1️⃣", title: "Leadership Basics", desc: "Learn how to guide, motivate, and manage teams." },
    { step: "2️⃣", title: "Agile & Scrum", desc: "Understand sprints, backlogs, and agile project cycles." },
    { step: "3️⃣", title: "Task Delegation", desc: "Distribute work efficiently using tools like Trello or Jira." },
    { step: "4️⃣", title: "Code Reviews & Mentorship", desc: "Ensure quality code and help developers grow." },
    { step: "5️⃣", title: "Communication Skills", desc: "Master team communication and conflict resolution." },
  ],
};

const Roadmap = () => {
  const { subject } = useParams();
  const roadmapData = roadmaps[subject];

  // Convert slug to readable format
  const subjectTitle = subject
    ? subject.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "Unknown";

  return (
    <div style={{ textAlign: "center", margin: "50px auto", maxWidth: "900px" }}>
      <h1 style={{ marginBottom: "10px" }}>🚀 {subjectTitle} Roadmap</h1>
      <p style={{ marginBottom: "30px", color: "#555" }}>
        Follow these steps to become a pro in {subjectTitle}.
      </p>

      {roadmapData ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {roadmapData.map((step, idx) => (
            <div
              key={idx}
              style={{
                background: "linear-gradient(135deg, #e3f2fd, #fce4ec)",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <h2 style={{ fontSize: "1.5rem" }}>{step.step} {step.title}</h2>
              <p style={{ marginTop: "10px", color: "#333" }}>{step.desc}</p>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: "#888", marginTop: "40px" }}>
          No roadmap available yet for this subject.
        </p>
      )}
    </div>
  );
};

export default Roadmap;
