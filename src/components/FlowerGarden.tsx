import React, { useEffect, useRef } from 'react';

const FlowerGarden: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && iframeRef.current) {
            // Reload the iframe when it comes into view
            const iframe = iframeRef.current;
            const src = iframe.src;
            iframe.src = '';
            iframe.src = src;
          }
        });
      },
      { threshold: 0.1 } // Trigger when 10% of the section is visible
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100vh' }}>
      <iframe
        ref={iframeRef}
        src="/flower.html"
        title="Flower HTML"
        style={{ width: '100%', height: '100%', border: 'none' }}
      />
    </div>
  );
};

export default FlowerGarden;