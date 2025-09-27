import React from "react";
import "./StoryPage.css";

function StoryPage() {
  return (
    <div className="story-container">

      <div className="vision-box section-box">
        <h1 className="section-heading">Our Vision</h1>
        <div className="section-underline"></div>
        <p className="section-paragraph">
          To be recognized globally as a pioneer in sustainable and innovative textile manufacturing, delivering exceptional products that blend tradition with modern excellence. We aim to empower communities through ethical practices while preserving the rich heritage of Indian textiles.
        </p>
      </div>

      <div className="mission-box section-box">
        <h1 className="section-heading">Our Mission</h1>
        <div className="section-underline"></div>
        <p className="section-paragraph">
          Our mission is to continuously innovate and produce premium-quality garments and made-ups that exceed customer expectations. We strive to promote eco-friendly materials and processes, foster strong client relationships, and uphold the highest standards of craftsmanship and corporate responsibility.
        </p>
      </div>

      <div className="about-us-section section-box">
        <h1 className="section-heading">About Us</h1>
        <div className="section-underline"></div>
        <p className="section-paragraph">
          Founded in 1995 by visionary entrepreneurs <b>Mr. Kumar</b> and <b>Mr. Balan</b>, Sabari Textiles has grown from a small family-run business into a renowned name in the global textile industry. With a humble beginning rooted in passion for quality craftsmanship, we embarked on a journey to showcase India's rich textile legacy to the world.
        </p>
        <p className="section-paragraph">
          Over the years, Sabari Textiles has evolved by embracing cutting-edge technology and sustainable manufacturing practices. Our state-of-the-art production facilities and skilled artisans work in harmony to produce garments and made-ups that meet international standards. We specialize in natural cotton-based fibers, ensuring each product delivers superior comfort, durability, and style.
        </p>
        <p className="section-paragraph">
          Today, we proudly serve a diverse clientele across the globe, offering bespoke textile solutions tailored to their unique needs. Guided by our core values of integrity, innovation, and sustainability, Sabari Textiles continues to weave stories of excellence — one thread at a time.
        </p>
      </div>

    </div>
  );
}

export default StoryPage;
