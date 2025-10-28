import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    { title: "Web Development", description: "We create professional websites for your business.", className: "card1" },
    { title: "Web Designing", description: "Creative and responsive web designs tailored for you.", className: "card1" },
    { title: "App Designing", description: "Design intuitive mobile apps for iOS and Android.", className: "card1" },
    { title: "App Development", description: "Develop functional and fast mobile applications.", className: "card1" },
    { title: "Software Development", description: "Custom software solutions for your business needs.", className: "card1" },
    { title: "Basics of AI", description: "Learn AI fundamentals for career growth.", className: "card1" },
    { title: "Autocad", description: "Professional CAD services for your projects.", className: "card1" },
  ];

  const opportunities = [
    { title: "HR", description: "Join as Human Resources specialist at Innojs Infotech.", className: "card2" },
    { title: "Digital Marketing Specialist", description: "Manage campaigns and boost our online presence.", className: "card2" },
    { title: "Web Developer", description: "Work on web development projects and client solutions.", className: "card2" },
    { title: "Designer", description: "Join our creative team as a UI/UX designer.", className: "card2" },
    { title: "Autocad Specialist", description: "Handle CAD designs and technical drawings.", className: "card2" },
    { title: "Internship (6 months)", description: "Hands-on training for career development.", className: "card2" },
    { title: "Job-Oriented Program (1 year)", description: "Get ready for a professional career with our guidance.", className: "card2" },
  ];

  return (
    <>
      <h1>OUR SERVICES</h1>
      <div className="cards-container">
        {services.map((service, index) => (
          <div key={index} className="card">
            <a className={service.className} href="#">
              <p>{service.title}</p>
              <p className="small">{service.description}</p>
              <div className="go-corner">
                <div className="go-arrow">→</div>
              </div>
              <button
                className={`btn-001 ${
                  service.title === "Software Development" || service.title === "Autocad" ? "red" : "green"
                }`}
              >
                {service.title === "Software Development" || service.title === "Autocad" ? "Unavailable" : "Enroll Now"}
              </button>
            </a>
          </div>
        ))}
      </div>

      <hr />

      <h1>OPPORTUNITIES AT INNOJS INFOTECH</h1>
      <div className="cards-container">
        {opportunities.map((job, index) => (
          <div key={index} className="card">
            <a className={job.className} href="#">
              <p>{job.title}</p>
              <p className="small">{job.description}</p>
              <div className="go-corner">
                <div className="go-arrow">→</div>
              </div>
              <button
                className={`btn-001 ${
                  job.title === "Internship (6 months)" || job.title === "Job-Oriented Program (1 year)" ? "green" : "red"
                }`}
              >
                {job.title === "Internship (6 months)" || job.title === "Job-Oriented Program (1 year)" ? "Enroll Now" : "Unavailable"}
              </button>
            </a>
          </div>
        ))}
      </div>
    </>
  );
};

export default Services;
