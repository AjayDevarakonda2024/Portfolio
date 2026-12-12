
import React, { useState, useEffect } from 'react';

const GameSlider = ({ images }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  const changeSlide = (direction) => {
    setCurrent(prev =>
      (prev + direction + images.length) % images.length
    );
  };

  return (
    <div className="game-slider">
      <div
        className="game-slider-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((image, index) => (
          <div className="game-slide" key={image}>
            <img src={image} alt={`Game screenshot ${index + 1}`} />
          </div>
        ))}
      </div>

      <button
        className="game-slider-arrow prev"
        onClick={() => changeSlide(-1)}
        aria-label="Previous screenshot"
      >
        &#10094;
      </button>

      <button
        className="game-slider-arrow next"
        onClick={() => changeSlide(1)}
        aria-label="Next screenshot"
      >
        &#10095;
      </button>

      <div className="game-slider-counter">
        {String(current + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
      </div>
    </div>
  );
};

export default GameSlider;
