import React from "react";
import certificateImg from "../../assets/certificate.png";
import "./Certified.css"; 

const Certified = () => {
  const certificates = [
    { course: "Web Development", issuedBy: "Innojs Infotech pvt. ltd.", date: "Aug 2025" },
    { course: "Web Designing", issuedBy: "Innojs Infotech pvt. ltd.", date: "Sep 2025" },
    { course: "App Designing", issuedBy: "Innojs Infotech pvt. ltd.", date: "Oct 2025" },
    { course: "Digital Marketing", issuedBy: "Innojs Infotech pvt. ltd.", date: "Nov 2025" },
  ];

  return (
    <>
    <div className="certified-container">
      <h2>🎓 Our Certified Courses</h2>
      <div className="certificates-grid">
        {certificates.map((cert, index) => (
          <div key={index} className="certificate-card card">
            <img
              src={certificateImg}
              alt={`${cert.course} certificate`}
              className="certificate-img"
            />
            <h3>{cert.course}</h3>
            <p>Issued By: {cert.issuedBy}</p>
            <p className="cert-date">Date: {cert.date}</p>
          </div>
        ))}
      </div>
    </div>




  </>
  );
};

export default Certified;
