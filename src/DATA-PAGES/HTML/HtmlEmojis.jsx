import React, { useState } from "react";
import HtmlHeader from "./HtmlHeader";
import styles from "./HtmlEmojis.module.css";

const HtmlEmojis = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Emoji dataset with categories
  const emojis = [
    // Faces
    { entity: "&#128512;", symbol: "😀", name: "Grinning Face", category: "Faces" },
    { entity: "&#128513;", symbol: "😁", name: "Beaming Face", category: "Faces" },
    { entity: "&#128514;", symbol: "😂", name: "Face with Tears of Joy", category: "Faces" },
    { entity: "&#128515;", symbol: "😃", name: "Smiling Face", category: "Faces" },

    // Hands
    { entity: "&#128077;", symbol: "👍", name: "Thumbs Up", category: "Hands" },
    { entity: "&#9996;", symbol: "✌", name: "Victory Hand", category: "Hands" },
    { entity: "&#128079;", symbol: "👏", name: "Clapping Hands", category: "Hands" },
    { entity: "&#128400;", symbol: "🖐", name: "Hand with Fingers Splayed", category: "Hands" },

    // Animals
    { entity: "&#128054;", symbol: "🐶", name: "Dog Face", category: "Animals" },
    { entity: "&#128049;", symbol: "🐱", name: "Cat Face", category: "Animals" },
    { entity: "&#128045;", symbol: "🐍", name: "Snake", category: "Animals" },
    { entity: "&#128060;", symbol: "🐼", name: "Panda", category: "Animals" },

    // Food
    { entity: "&#127828;", symbol: "🍔", name: "Hamburger", category: "Food" },
    { entity: "&#127829;", symbol: "🍕", name: "Pizza", category: "Food" },
    { entity: "&#127869;", symbol: "🍝", name: "Spaghetti", category: "Food" },
    { entity: "&#127865;", symbol: "🍹", name: "Tropical Drink", category: "Food" },

    // Travel
    { entity: "&#128663;", symbol: "🚗", name: "Car", category: "Travel" },
    { entity: "&#128646;", symbol: "🚞", name: "Train", category: "Travel" },
    { entity: "&#128640;", symbol: "🚀", name: "Rocket", category: "Travel" },

    // Symbols
    { entity: "&#127965;", symbol: "🏥", name: "Hospital", category: "Symbols" },
    { entity: "&#10084;", symbol: "❤", name: "Red Heart", category: "Symbols" },
    { entity: "&#128151;", symbol: "💗", name: "Growing Heart", category: "Symbols" },
    { entity: "&#9989;", symbol: "✅", name: "Check Mark", category: "Symbols" },
    { entity: "&#10060;", symbol: "❌", name: "Cross Mark", category: "Symbols" },
  ];

  // Categories
  const categories = ["All", "Faces", "Hands", "Animals", "Food", "Travel", "Symbols"];

  // Filter logic
  const filteredEmojis = emojis.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || e.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Header */}
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      {/* Main */}
      <div className={styles.emojisMain}>
        <h1 className={styles.title}>HTML Emojis</h1>

        <p className={styles.description}>
          Emojis are Unicode characters that can be displayed in HTML using
          either direct characters or their entity codes. They add fun,
          expressive elements to websites. Below are some common examples and a
          search tool to explore more.
        </p>

        {/* Static Example Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>1. Emoji Examples</h2>
          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<p>I love coding &#128512;</p>
<p>Let's eat pizza &#127829;</p>
<p>Victory! &#9996;</p>`}</code>
            </pre>
            <h3>Result:</h3>
            <p>I love coding 😀</p>
            <p>Let's eat pizza 🍕</p>
            <p>Victory! ✌</p>
          </div>
        </div>

        {/* Search + Category Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>2. Search Emojis</h2>
          <div className={styles.filterBar}>
            <input
              type="text"
              placeholder="Search emojis by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={styles.categorySelect}
            >
              {categories.map((c, idx) => (
                <option key={idx} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.emojiGrid}>
            {filteredEmojis.length > 0 ? (
              filteredEmojis.map((e, idx) => (
                <div key={idx} className={styles.emojiCard}>
                  <span className={styles.emoji}>{e.symbol}</span>
                  <p className={styles.emojiName}>{e.name}</p>
                  <code className={styles.emojiEntity}>{e.entity}</code>
                </div>
              ))
            ) : (
              <p className={styles.noResult}>No emojis found 😢</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlEmojis;
