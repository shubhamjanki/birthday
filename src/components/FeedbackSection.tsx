import { useState } from 'react';
import './SamosaFeedback.css';

const FeedbackSection = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating > 0) {
      setSubmitted(true);
    }
  };

  const ratingLabels = ['Not Good', 'Good', 'Amazing!'];

  if (submitted) {
    return (
      <div className="feedback-container">
        <div className="thank-you-card">
          <div className="celebration-minion">
            <img src="/800fc981-3b6d-47aa-9cfa-f329d5d416fa.webp" alt="Celebration" />
          </div>
          <h2 className="thank-you-title">Thank You! 🎉</h2>
          <p className="thank-you-message">Your feedback means the world to us!</p>
          <div className="rating-summary">
            <p>You rated us: <strong>{rating} momo{rating > 1 ? 's' : ''}</strong></p>
            <div className="momos-display">
              {[...Array(rating)].map((_, i) => (
                <img key={i} src="/momos.png" alt="momo" className="momo-icon" />
              ))}
            </div>
          </div>
          {feedback && (
            <div className="feedback-display">
              <p className="feedback-label">Your message:</p>
              <p className="feedback-text">"{feedback}"</p>
            </div>
          )}
          <button 
            className="back-button"
            onClick={() => {
              setSubmitted(false);
              setRating(0);
              setHover(0);
              setFeedback('');
            }}
          >
            Give Another Feedback
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-container">
      <div className="feedback-card">
        <div className="card-header">
          <h1 className="feedback-title">How Was Your Experience?</h1>
          {/* <p className="feedback-subtitle">We'd love to hear your thoughts!</p> */}
          <div className="minion-avatar">
            <img src="/pngegg.png" alt="Minion" />
          </div>
          
        </div>

        <form onSubmit={handleSubmit} className="feedback-form">
          <div className="rating-container">
            <p className="rating-label">Rate with Momos:</p>
            <div className="momos-rating">
              {[1, 2, 3].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`momo-button ${value <= (hover || rating) ? 'active' : ''}`}
                  onClick={() => setRating(value)}
                  onMouseEnter={() => setHover(value)}
                  onMouseLeave={() => setHover(0)}
                  data-testid={`button-rating-${value}`}
                >
                  <img
                    src="/momos.png"
                    alt={`${value} momo${value > 1 ? 's' : ''}`}
                    className="momo-image"
                  />
                </button>
              ))}
            </div>
            {(hover || rating) > 0 && (
              <p className="rating-feedback">
                {ratingLabels[(hover || rating) - 1]}
              </p>
            )}
          </div>

          

          <button
            type="submit"
            className="submit-button"
            disabled={rating === 0}
            data-testid="button-submit-feedback"
          >
            <span className="button-text">Submit Feedback</span>
            <span className="button-icon">🥟</span>
          </button>
        </form>
       
      </div>
    </div>
  );
};

export default FeedbackSection;