import React from "react";
import { useNavigate } from "react-router-dom";
import dummyImg1 from "../../assets/p1.jpg";
import dummyImg2 from "../../assets/p2.jpg";

const Teachers = () => {
  const navigate = useNavigate();

  const teachers = [
    { name: "Vishal Choudhary", subject: "Web Development", img: dummyImg1 },
    { name: "Chirag Kashyap", subject: "Team Lead", img: dummyImg1 },
    { name: "Vishal Bhardwaj", subject: "PHP", img: dummyImg1 },
    { name: "Mukul Dogra", subject: "AI & Development", img: dummyImg1 },
    { name: "Sukriti Bhatt", subject: "Python", img: dummyImg2 },
    { name: "Neha Choudhary", subject: "Web Designing", img: dummyImg2 },
    { name: "Vaishali Kapoor", subject: "Digital Marketing", img: dummyImg2 },
  ];

  const colors = [
    "#E3F2FD", "#FCE4EC", "#E8F5E9", "#FFF3E0", "#F3E5F5", "#E0F7FA", "#FFFDE7",
  ];

  // ✅ Convert subject to URL-friendly slug (e.g., "Web Development" → "web-development")
  const subjectToSlug = (subject) =>
    subject.toLowerCase().replace(/&/g, "and").replace(/\s+/g, "-");

  const handleCardClick = (subject) => {
    const slug = subjectToSlug(subject);
    navigate(`/roadmap/${slug}`);
  };

  return (
    <div style={{ margin: "40px auto", textAlign: "center", maxWidth: "90%" }}>
      <h2 style={{ marginBottom: "30px" }}>👨‍🏫 Meet Our Team</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "50px",
        }}
      >
        {teachers.map((teacher, index) => (
          <div
            key={index}
            onClick={() => handleCardClick(teacher.subject)} // ✅ subject-based route
            style={{
              background: colors[index % colors.length],
              borderRadius: "12px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              padding: "20px",
              width: "220px",
              textAlign: "center",
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 6px 14px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
            }}
          >
            <img
              src={teacher.img}
              alt={teacher.name}
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                marginBottom: "15px",
                objectFit: "cover",
              }}
            />
            <h3 style={{ margin: "10px 0" }}>{teacher.name}</h3>
            <p style={{ color: "#333", fontWeight: "500" }}>{teacher.subject}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teachers;
