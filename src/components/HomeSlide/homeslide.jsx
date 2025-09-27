import React, { useState, useEffect } from 'react';
import './homeslide.css';

const images = [
  'assests/page1.jpg',
  'Loom2.jpg',
  'Loom1.jpg',
  'Loom2.jpg'
];

function HomeSlide() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  const goToNext = () => {
    // Trigger fade-out first
    setFade(false);

    // Wait for fade-out to finish (~500ms), then change image and fade-in
    setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
      setFade(true);
    }, 1000); // must match CSS fade-out duration
  };

  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 5000); // 3 sec per image

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider-container">
      <img
        src={images[currentIndex]}
        alt="slider"
        className={`slider-image zoom-in ${fade ? 'fade-in' : 'fade-out'}`}
        key={currentIndex}
      />

      <div className="arrow left-arrow" onClick={() => {
        setFade(false);
        setTimeout(() => {
          setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
          );
          setFade(true);
        }, 500);
      }}>
        &#10094;
      </div>

      <div className="arrow right-arrow" onClick={goToNext}>
        &#10095;
      </div>
    </div>
  );
}

export default HomeSlide;
