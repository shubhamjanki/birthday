import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from './components/HeroSection';
import MemoryBook from './components/MemoryBook';
import FlowerGarden from './components/FlowerGarden';
import FeedbackSection from './components/FeedbackSection';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [showBook, setShowBook] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleGiftClick = () => {
    setIsTransitioning(true);
    
    // Play birthday music
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.log("Audio playback failed:", error);
      });
    }
    
    setTimeout(() => {
      setShowBook(true);
    }, 1000);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  useEffect(() => {
    if (showBook) {
      gsap.to('body', {
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        }
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [showBook]);

  // Cleanup on unmount only
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  return (
    <>
      {/* Audio element stays mounted throughout */}
      <audio 
        ref={audioRef} 
        loop
        preload="auto"
      >
        <source src="/happy-birthday-357371.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {!showBook ? (
        <div className={`cover-page ${isTransitioning ? 'fade-out' : ''}`}>
          <div className="cover-content">
            <div className="minions-container">
              <div className="minion minion-left">
                <img src="/pngwing.com.png" alt="Minion Left" className="minion-img" />
              </div>

              <div className="gift-box" onClick={handleGiftClick}>
                <img src="/a beautiful 3D gift .png" alt="Gift Box" className="gift-img" />
                <p className="gift-text">Gift lelo ji!!</p>
              </div>

              <div className="minion minion-right">
                <img src="/pngwing.com (1).png" alt="Minion Right" className="minion-img" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-x-hidden fade-in">
          <style>{`
            @keyframes twinkle {
              0%, 100% { opacity: 0.2; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.2); }
            }

            html {
              scroll-behavior: smooth;
            }

            body {
              overflow-x: hidden;
            }

            * {
              box-sizing: border-box;
            }
          `}</style>

          {/* Music control button */}
          <button className="music-control" onClick={toggleMute} aria-label="Toggle music">
            {isMuted ? '🔇' : '🔊'}
          </button>

          <HeroSection />
          <MemoryBook />
          <FlowerGarden />
          <FeedbackSection />
        </div>
      )}
    </>
  );
}

export default App;
