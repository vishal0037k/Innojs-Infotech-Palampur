import React from "react";

const Upgrade = () => {
  const plans = [
    {
      title: "Free Plan",
      price: "₹0 / month",
      features: ["Basic Tutorials", "Community Access", "Limited Resources"],
      color: "#E3F2FD",
      button: "Get Started",
    },
    {
      title: "Pro Plan",
      price: "₹499 / month",
      features: [
        "All Tutorials",
        "Ad-Free Experience",
        "Projects & Quizzes",
        "Certificate of Completion",
      ],
      color: "#FFF3E0",
      button: "Upgrade Now 🚀",
    },
    {
      title: "Enterprise Plan",
      price: "Custom Pricing",
      features: [
        "Team Accounts",
        "Admin Dashboard",
        "Dedicated Support",
        "Custom Learning Paths",
      ],
      color: "#E8F5E9",
      button: "Contact Us 📩",
    },
  ];

  return (
    <div style={{ margin: "50px auto", textAlign: "center", maxWidth: "1200px" }}>
      <h2 style={{ marginBottom: "20px" }}>💎 Upgrade Your Learning</h2>
      <p style={{ marginBottom: "40px", color: "#555" }}>
        Choose the best plan that fits your learning journey
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "40px",
        }}
      >
        {plans.map((plan, index) => (
          <div
            key={index}
            style={{
              background: plan.color,
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: "30px 20px",
              width: "280px",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <h3 style={{ marginBottom: "10px" }}>{plan.title}</h3>
            <h2 style={{ margin: "10px 0", color: "#333" }}>{plan.price}</h2>
            <ul style={{ listStyle: "none", padding: 0, marginBottom: "20px" }}>
              {plan.features.map((feature, i) => (
                <li key={i} style={{ margin: "8px 0", color: "#444" }}>
                  ✅ {feature}
                </li>
              ))}
            </ul>
            <button
              style={{
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                background: "#2563eb",
                color: "#fff",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {plan.button}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Upgrade;
