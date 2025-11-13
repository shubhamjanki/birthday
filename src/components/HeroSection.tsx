import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import SplitText from './SplitText'; // Assuming SplitText component exists
import '../styles/HeroSection.css';

export default function CelebrationHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null); 
  const [fontLoaded, setFontLoaded] = useState(false);
  const [isCakeVisible, setCakeVisible] = useState(false);
  const [isContentVisible, setContentVisible] = useState(true); 
  const cakeRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // --- Font Loading ---
  useEffect(() => {
    const loadFont = async () => {
      const link = document.createElement('link');
      link.href = "https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Lato:wght@300&display=swap";
      link.rel = 'stylesheet';
      document.head.appendChild(link);
      
      await document.fonts.load('700 1em "Cinzel"');
      setFontLoaded(true);
    };
    loadFont();

    return () => {
      document.head.querySelector(`link[href*="Cinzel"]`)?.remove();
    };
  }, []);

  // --- Intro Animation ---
  useEffect(() => {
    if (!fontLoaded) return;

    const tl = gsap.timeline();
    tl.to('.subtitle', { duration: 1.5, opacity: 1, y: 0, ease: 'power2.out', delay: 1.5 });
    tl.to('.celebrate-button', { duration: 1.2, opacity: 1, scale: 1, ease: 'elastic.out(1, 0.75)' }, "-=1.0");

    // Star particle floating animation
    gsap.to('.particle', {
      opacity: (i) => 0.5 + Math.random() * 0.5,
      scale: (i) => 0.5 + Math.random() * 0.5,
      duration: (i) => 1.5 + Math.random() * 2.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: { each: 0.1, from: 'random' }
    });

    // Parallax motion
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !contentRef.current) return;
      const { clientX, clientY } = e;
      const { offsetWidth, offsetHeight } = containerRef.current;
      const xNorm = (clientX / offsetWidth - 0.5); 
      const yNorm = (clientY / offsetHeight - 0.5); 
      const amplitude = 15; 

      gsap.to(contentRef.current, {
        duration: 1,
        x: xNorm * amplitude,
        y: yNorm * amplitude,
        ease: 'power3.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      tl.kill();
      gsap.killTweensOf('.particle');
    };
  }, [fontLoaded]);

  // --- Cake Visibility and Animation ---
  useEffect(() => {
    // This effect runs when isCakeVisible becomes true
    if (isCakeVisible && cakeRef.current) {
      // Animate the cake in slowly
      gsap.fromTo(cakeRef.current, 
        { opacity: 0, scale: 0.8, y: 50 },
        { 
          duration: 2.5, // Increased duration for a slower effect
          opacity: 1, 
          scale: 1, 
          y: 0, 
          ease: 'power2.out' // A smoother ease
        }
      );
    }
  }, [isCakeVisible]);

  const handleShowCake = () => {
    // First, animate the current content out and push it "back" for depth,
    // then render the cake and make sure it's front-and-center.
    const fadeOutTl = gsap.timeline({
      onComplete: () => {
        // Once the fade-out is complete, update the state
        setContentVisible(false);
        setCakeVisible(true);

        // After state update / re-render, ensure the cake is front and centered
        // and give the remaining content a subtle "pushed-back" look.
        requestAnimationFrame(() => {
          // small timeout to allow DOM to mount the cake image
          setTimeout(() => {
            if (cakeRef.current) {
              // bring cake visually to the front and ensure centered transforms
              gsap.set(cakeRef.current, {
                zIndex: 100,
                top: '50%',
                left: '50%',
                xPercent: -50,
                yPercent: -50,
              });
              // a gentle pop-in (the existing isCakeVisible effect will also run)
              gsap.fromTo(
                cakeRef.current,
                { opacity: 0, scale: 0.9, y: 40 },
                { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'power2.out' }
              );
            }

            if (contentRef.current) {
              // move content slightly back and scale down for depth
              gsap.to(contentRef.current, {
                duration: 0.8,
                scale: 0.96,
                z: -200,
                ease: 'power3.out',
              });
            }
          }, 40);
        });
      }
    });
    
    fadeOutTl.to(['.celebrate-button', '.subtitle'], {
      duration: 0.7,
      opacity: 0,
      y: 30,
      ease: 'power2.in',
      stagger: 0.1,
    });

    // Also fade out the main title
    gsap.to(titleRef.current, {
      duration: 1,
      opacity: 0,
      y: -50,
      ease: 'power2.out',
      delay: 0.01
    });
  };

  return (
    <div ref={containerRef} className="celebration-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Lato:wght@300&display=swap');

        .celebration-container {
          width: 100%;
          min-height: 100vh;
          background-color: #0a0a1a;
          background-image: 
            radial-gradient(ellipse at 70% 30%, rgba(120, 80, 200, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 30% 70%, rgba(80, 150, 200, 0.3) 0%, transparent 50%);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          font-family: 'Lato', sans-serif;
          color: #e0e0e0;
        }

        .particles {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .particle {
          position: absolute;
          background: white;
          border-radius: 50%;
          opacity: 0; 
          animation: float 20s infinite linear;
        }

        @keyframes float {
          0% { transform: translateY(100vh) scale(1); }
          100% { transform: translateY(-10vh) scale(0); }
        }

        .content {
          text-align: center;
          z-index: 10;
          position: relative;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 90%;
          margin: auto;
        }

        .main-title {
          font-family: 'Cinzel', serif;
          font-size: clamp(3rem, 10vw, 7rem);
          color: #fff;
          margin: 0;
          letter-spacing: 0.2em;
          font-weight: 700;
          text-shadow: 
            0 0 15px rgba(255, 255, 255, 0.4),
            0 0 30px rgba(220, 175, 55, 0.5);
          animation: titleGlow 5s ease-in-out infinite;
        }

        @keyframes titleGlow {
          0%, 100% {
            text-shadow: 
              0 0 15px rgba(255, 255, 255, 0.4),
              0 0 30px rgba(220, 175, 55, 0.5);
          }
          50% {
            text-shadow: 
              0 0 20px rgba(255, 255, 255, 0.6),
              0 0 45px rgba(220, 175, 55, 0.7);
          }
        }

        .subtitle {
          font-size: clamp(1rem, 3vw, 1.5rem);
          font-weight: 300;
          margin: 1.5rem 0 2.5rem 0;
          color: #c0c0c0;
          letter-spacing: 0.1em;
          opacity: 0; 
          transform: translateY(20px);
          text-shadow: 0 0 5px rgba(255, 255, 255, 0.2);
        }

        .celebrate-button {
          font-family: 'Cinzel', cursive;
          background: transparent;
          color: #D4AF37; 
          border: 2px solid #D4AF37;
          padding: 15px 40px;
          font-size: 1.2rem;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.4s ease;
          text-transform: uppercase;
          letter-spacing: 2px;
          box-shadow: 0 0 15px rgba(220, 175, 55, 0);
          opacity: 0; 
          transform: scale(0.8);
        }

        .celebrate-button:hover {
          background: #D4AF37;
          color: #0a0a1a;
          box-shadow: 0 0 25px rgba(220, 175, 55, 0.7);
          transform: scale(1.05) translateY(-5px);
        }

        /* ✅ Centered Glowing Cake */
        .birthday-cake {
          width: clamp(500px, 30vw, 350px);
          height: auto;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 5;
          filter: drop-shadow(0 0 25px rgba(255, 200, 100, 0.6))
                  drop-shadow(0 0 45px rgba(255, 150, 50, 0.5))
                  drop-shadow(0 0 70px rgba(255, 100, 0, 0.4));
          animation: cakeGlow 2s ease-in-out infinite alternate;
        }

        @keyframes cakeGlow {
          0% {
            filter: drop-shadow(0 0 20px rgba(255, 200, 100, 0.4))
                    drop-shadow(0 0 35px rgba(255, 150, 50, 0.3))
                    drop-shadow(0 0 50px rgba(255, 100, 0, 0.2));
          }
          100% {
            filter: drop-shadow(0 0 40px rgba(255, 200, 100, 0.8))
                    drop-shadow(0 0 70px rgba(255, 150, 50, 0.6))
                    drop-shadow(0 0 100px rgba(255, 100, 0, 0.5));
          }
        }
      `}</style>

      {/* Floating Particles */}
      <div className="particles">
        {Array.from({ length: 50 }).map((_, i) => {
          const size = Math.random() * 3 + 1;
          const style = {
            left: `${Math.random() * 100}%`,
            width: `${size}px`,
            height: `${size}px`,
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${Math.random() * 15 + 10}s`,
          };
          return <div key={i} className="particle" style={style}></div>;
        })}
      </div>

      {/* Main Content */}
      <div ref={contentRef} className="content">
        <div ref={titleRef}>
          {fontLoaded && (
            <SplitText
              text="Happy Birthday aapka naam "
              tag="h1"
              className="main-title"
              delay={100}
              duration={1}
              ease="power3.out"
              from={{ opacity: 0, y: 50, scale: 0.8 }}
              to={{ opacity: 1, y: 0, scale: 1 }}
            />
          )}
        </div>

        {isContentVisible && (
          <>
            <p className="subtitle">A day to celebrate the brightest star in my universe.</p>
            <button className="celebrate-button" onClick={handleShowCake}>
              Begin the Journey
            </button>
          </>
        )}

        {isCakeVisible && (
          <img
            ref={cakeRef}
            src="/9353806.png"
            alt="A beautiful birthday cake"
            className="birthday-cake"
          />
        )}
      </div>
    </div>
  );
}
