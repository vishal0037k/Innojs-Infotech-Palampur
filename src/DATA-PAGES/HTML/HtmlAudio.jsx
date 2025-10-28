import React from "react";
import HtmlHeader from "./HtmlHeader";
import styles from "./HtmlAudio.module.css";

const HtmlAudio = () => {
  return (
    <>
      {/* Header */}
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      {/* Main Content */}
      <div className={styles.audioMain}>
        <h1 className={styles.title}>HTML Audio</h1>

        {/* 10-line Explanation */}
        <p className={styles.description}>
          The <code>&lt;audio&gt;</code> element in HTML5 is used to embed sound content on web pages.
          It can play music, sound effects, or spoken audio files directly in the browser.
          The <code>controls</code> attribute adds play, pause, and volume buttons for user interaction.
          Just like videos, audio requires supported file formats like MP3, Ogg, or WAV.
          If the browser cannot play the file, fallback text is displayed to the user.
          You can use multiple <code>&lt;source&gt;</code> tags for different formats to ensure compatibility.
          Attributes like <code>autoplay</code>, <code>loop</code>, and <code>muted</code> can customize playback.
          Audio should be optimized for fast loading and a smooth user experience.
          External streaming sources (like online radios) can also be embedded.
          Proper usage of audio enhances interactivity and accessibility of websites.
        </p>

        {/* Audio Syntax Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Audio Syntax</h2>
          <p>
            The <code>&lt;audio&gt;</code> tag requires a <code>src</code> or nested
            <code>&lt;source&gt;</code> tags and usually includes <code>controls</code>.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<audio controls>
  <source src="audio.mp3" type="audio/mpeg">
  Your browser does not support the audio tag.
</audio>`}</code>
            </pre>
            <h3>Result:</h3>
            <audio controls>
              <source
                src="https://www.w3schools.com/html/horse.mp3"
                type="audio/mpeg"
              />
              Your browser does not support the audio element.
            </audio>
          </div>
        </div>

        {/* Audio Attributes Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Audio Attributes</h2>
          <ul className={styles.list}>
            <li><code>src</code> → Path to the audio file.</li>
            <li><code>controls</code> → Adds play, pause, volume options.</li>
            <li><code>autoplay</code> → Plays automatically when loaded.</li>
            <li><code>loop</code> → Repeats the audio continuously.</li>
            <li><code>muted</code> → Starts with muted audio.</li>
          </ul>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<audio controls autoplay loop muted>
  <source src="audio.mp3" type="audio/mpeg">
  Your browser does not support the audio tag.
</audio>`}</code>
            </pre>
            <h3>Result:</h3>
            <audio controls autoPlay loop muted>
              <source
                src="https://www.w3schools.com/html/horse.mp3"
                type="audio/mpeg"
              />
              Your browser does not support the audio element.
            </audio>
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlAudio;
