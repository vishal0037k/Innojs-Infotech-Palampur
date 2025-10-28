import React from "react";
import HtmlHeader from "./HtmlHeader";
import styles from "./HtmlVideos.module.css";

const HtmlVideos = () => {
  return (
    <>
      {/* Header */}
      <div className={styles.header}>
        <HtmlHeader />
      </div>

      {/* Main Content */}
      <div className={styles.videosMain}>
        <h1 className={styles.title}>HTML Videos</h1>

        {/* 10-line Explanation */}
        <p className={styles.description}>
          Videos bring life to web pages and are supported by the
          <code> &lt;video&gt; </code> tag in HTML5.
          Unlike images, videos need controls for play, pause, and volume.
          The <code>src</code> attribute specifies the file path of the video.
          If a browser does not support the video format, fallback text is shown.
          Common video formats include MP4, WebM, and Ogg.
          By default, videos won’t play unless the <code>controls</code> attribute is added.
          You can also use attributes like <code>autoplay</code>, <code>loop</code>, and <code>muted</code>.
          The <code>poster</code> attribute allows you to set a thumbnail before playing.
          Always compress videos for faster page loading and better performance.
        </p>

        {/* Video Syntax Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Video Syntax</h2>
          <p>
            The <code>&lt;video&gt;</code> tag requires a <code>src</code> and
            usually includes the <code>controls</code> attribute.
          </p>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<video src="movie.mp4" controls></video>`}</code>
            </pre>
            <h3>Result:</h3>
            <video
              width="320"
              height="240"
              controls
            >
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        {/* Video Attributes Section */}
        <div className={styles.section}>
          <h2 className={styles.subtitle}>Video Attributes</h2>
          <ul className={styles.list}>
            <li><code>src</code> → Path to the video file.</li>
            <li><code>controls</code> → Adds play, pause, volume, etc.</li>
            <li><code>autoplay</code> → Starts playing automatically.</li>
            <li><code>loop</code> → Plays video repeatedly.</li>
            <li><code>muted</code> → Mutes audio by default.</li>
            <li><code>poster</code> → Thumbnail image before playing.</li>
          </ul>

          <div className={styles.exampleBlock}>
            <h3>Example:</h3>
            <pre>
              <code>{`<video width="320" height="240" controls poster="poster.jpg">
  <source src="movie.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>`}</code>
            </pre>
            <h3>Result:</h3>
            <video
              width="320"
              height="240"
              controls
              poster="https://www.w3schools.com/html/img_girl.jpg"
            >
              <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </>
  );
};

export default HtmlVideos;
