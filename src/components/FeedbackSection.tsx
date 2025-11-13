import React, { useState } from 'react';
import './SamosaFeedback.css';

const FeedbackSection = () => {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [hover, setHover] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="feedback-container">
        <div className="thank-you-message">
          <h2>Thank You! 🎉</h2>
          <div className="minion-celebration"><img src="/800fc981-3b6d-47aa-9cfa-f329d5d416fa.webp" alt="" style={{
            height:'200px',
            width :'200px'
          }} /></div>
          <p>We appreciate your feedback!</p>
          <p>You rated us: {rating} momo{rating > 1 ? 's' : ''}</p>
          <button 
            className="back-button"
            onClick={() => {
              setSubmitted(false);
              setRating(0);
              setHover(0);
            }}
          >
            Leave Another Feedback
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-container">
      <div className="feedback-form">
        <h1>Rate Your Experience</h1>
        <div className="minion-header"><img src="/pngegg.png" alt="" style={{ height: '200px',
width: '200px'

        }}/></div>
        
        <form onSubmit={handleSubmit}>
          <div className="rating-section">
            <div className="star-rating">
              {[...Array(3)].map((_, index) => {
                const ratingValue = index + 1;
                return (
                  <button
                    type="button"
                    key={ratingValue}
                    className="star"
                    onClick={() => setRating(ratingValue)}
                    onMouseEnter={() => setHover(ratingValue)}
                    onMouseLeave={() => setHover(rating)}
                  >
                    <img
                      src="/momos.png"
                      alt="momo"
                      style={{
                        width: '100px',
                        height: '100px',
                        filter: ratingValue <= (hover || rating) ? 'none' : 'grayscale(100%) brightness(80%)',
                        transition: 'filter 0.2s'
                      }}
                    />
                  </button>
                );
              })}
            </div>
            <div className="rating-text">
              {rating > 0 && <span>Selected: {rating} momo{rating > 1 ? 's' : ''}</span>}
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-400 text-purple-900 font-bold py-4 px-8 rounded-lg text-lg shadow-lg hover:shadow-xl hover:shadow-yellow-500/30 transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-amber-300"
            >
              Send Momos & Wishes 🥟
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FeedbackSection;