import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/MemoryBook.css';
gsap.registerPlugin(ScrollTrigger);

// Define your memories here
const memories = [
  {
    front: {
      image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=500',
      text: "The day we met, a new chapter began.",
    },
    back: {
      image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=500',
      text: "",
    },
  },
  {
    front: {
      image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=500',
      text: "Laughing until we cried. My favorite sound is your laughter.",
    },
    back: {
      image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=500',
      text: "That rainy afternoon we spent just talking for hours.",
    },
  },
  {
    front: {
      image: 'https://images.unsplash.com/photo-1504275107627-0c424655d60c?w=500',
      text: "Exploring new places and making them our own.",
    },
    back: {
      image: 'https://images.unsplash.com/photo-1517264109451-4aa33b0d4aff?w=500',
      text: "Here's to all the memories we have yet to create.",
    },
  },
];

export default function MemoryBook() {


  const sectionRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = memories.length; // Total number of flippable pages/cover

 


  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const pages = section.querySelectorAll('.page');
    const bookCover = section.querySelector('.book-cover.front');

    // Set initial z-indexes
    gsap.set(pages, { zIndex: (i) => pages.length - i });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: `+=${pages.length * 500 + 1000}`, // Adjust scroll distance
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    // Animate title in
    tl.to(titleRef.current, { opacity: 1, duration: 0.5, y: -20 });

    // Open the book cover
    tl.to(bookCover, {
      rotationY: -180,
      duration: 1,
      ease: 'power2.inOut',
    }, "+=0.2");

    // Flip through pages
    pages.forEach((page, index) => {
      tl.to(page, {
        rotationY: -180,
        duration: 1,
        ease: 'power2.inOut',
      }, `-=0.2`); // Overlap animations slightly
    });
    
    // Animate title out
    tl.to(titleRef.current, { opacity: 0, duration: 0.5, y: -40 }, "-=0.5");

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  

  return (
    <section ref={sectionRef} className="memory-section">
      <div className="book-container">
        <div>
          <h2 ref={titleRef} className="book-title">Our Memory Book</h2>
        </div>
        <div ref={bookRef} className="book">
          {/* Back Cover */}
          <div className="book-cover back" style={{ zIndex: 0 }}>
            <div className="cover-content">
              <h3>To Be continued ....</h3>
            </div>
          </div>

          {/* Pages */}
          {memories.map((memory, index) => (
            <div
              key={index}
              className={`page ${currentPage > index + 1 ? 'flipped' : ''}`}
              style={{ zIndex: memories.length - index }}
            >
              <div className="page-content front">
                <img src={memory.front.image} alt={`Memory ${index + 1} front`} />
                <p>"{memory.front.text}"</p>
              </div>
              <div className="page-content back">
                <img src={memory.back.image} alt={`Memory ${index + 1} back`} />
                <p>"{memory.back.text}"</p>
              </div>
            </div>
          ))}

          {/* Front Cover */}
          <div
            className={`book-cover front ${currentPage > 0 ? 'flipped' : ''}`}
            style={{ zIndex: memories.length + 1 }}
          >
            <div className="cover-content">
              <h3>For aapka naam</h3>
              <span>A Collection of Moments</span>
            </div>
          </div>
        </div>
        {/* <div className="navigation-controls">
          <button onClick={handlePrevPage} disabled={currentPage === 0}>
            Previous
          </button>
          <button onClick={handleNextPage} disabled={currentPage === totalPages}>
            Next
          </button>
        </div> */}
      </div>
      </section>
  );
}