import React from "react";
import CssHeader from "./CssHeader";
import styles from "./CssIntroduction.module.css";

const CssImageGallery = () => {
  return (
    <>
      <div className="header">
        <CssHeader />
      </div>

      <div className={styles.introMain}>
        <h1 className={styles.title}>CSS Image Gallery</h1>
        <p className={styles.description}>
          An image gallery arranges multiple images in a grid or flex layout,
          making it easier to showcase photos in an organized way.
        </p>

        {/* Basic Gallery */}
        <h2 className={styles.subtitle}>1. Basic Grid Gallery</h2>
        <p className={styles.text}>
          Using <code>display: grid</code>, you can create a responsive image
          gallery layout.
        </p>

        <div className={styles.exampleBlock}>
          <pre>{`.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
}

.gallery img {
  width: 100%;
  border-radius: 6px;
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "10px",
              }}
            >
              <img
                src="https://picsum.photos/300/200?random=1"
                alt="sample1"
                style={{ width: "100%", borderRadius: "6px" }}
              />
              <img
                src="https://picsum.photos/300/200?random=2"
                alt="sample2"
                style={{ width: "100%", borderRadius: "6px" }}
              />
              <img
                src="https://picsum.photos/300/200?random=3"
                alt="sample3"
                style={{ width: "100%", borderRadius: "6px" }}
              />
              <img
                src="https://picsum.photos/300/200?random=4"
                alt="sample4"
                style={{ width: "100%", borderRadius: "6px" }}
              />
            </div>
          </div>
        </div>

        {/* Hover Effect */}
        <h2 className={styles.subtitle}>2. Gallery with Hover Effect</h2>
        <p className={styles.text}>
          Add hover effects to make the gallery interactive.
        </p>

        <div className={styles.exampleBlock}>
          <pre>{`.gallery img {
  transition: transform 0.3s ease;
}

.gallery img:hover {
  transform: scale(1.1);
}`}</pre>

          {/* ✅ Live Result */}
          <div style={{ marginTop: "10px" }}>
            <h3>Result:</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: "10px",
              }}
            >
              <img
                src="https://picsum.photos/300/200?random=5"
                alt="sample5"
                style={{
                  width: "100%",
                  borderRadius: "6px",
                  transition: "transform 0.3s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.1)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
              <img
                src="https://picsum.photos/300/200?random=6"
                alt="sample6"
                style={{
                  width: "100%",
                  borderRadius: "6px",
                  transition: "transform 0.3s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.1)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
              <img
                src="https://picsum.photos/300/200?random=7"
                alt="sample7"
                style={{
                  width: "100%",
                  borderRadius: "6px",
                  transition: "transform 0.3s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.1)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          </div>
        </div>

        {/* Summary */}
        <h2 className={styles.subtitle}>Summary</h2>
        <ul className={styles.list}>
          <li>
            Image galleries can be built using <code>grid</code> or{" "}
            <code>flexbox</code>.
          </li>
          <li>
            Use <code>gap</code> for spacing and <code>border-radius</code> for
            rounded corners.
          </li>
          <li>
            Hover effects make the gallery more engaging and interactive.
          </li>
        </ul>
      </div>
    </>
  );
};

export default CssImageGallery;
