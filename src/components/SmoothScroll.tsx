import { useEffect, useRef, ReactNode } from 'react';

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    let currentScroll = 0;
    let targetScroll = 0;
    const ease = 0.075; // Smoothness factor (lower = smoother but slower)

    const smoothScroll = () => {
      if (!scrollRef.current) return;

      // Get the scroll position from the actual window
      targetScroll = window.scrollY;
      
      // Interpolate between current and target
      currentScroll += (targetScroll - currentScroll) * ease;
      
      // Apply transform to create smooth effect
      scrollRef.current.style.transform = `translate3d(0, -${currentScroll}px, 0)`;
      
      rafId = requestAnimationFrame(smoothScroll);
    };

    // Start the animation loop
    rafId = requestAnimationFrame(smoothScroll);

    // Handle scroll events
    const handleScroll = () => {
      if (scrollRef.current) {
        const maxScroll = scrollRef.current.scrollHeight - window.innerHeight;
        targetScroll = Math.min(window.scrollY, maxScroll);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <div 
        ref={scrollRef}
        className="fixed top-0 left-0 w-full will-change-transform"
      >
        {children}
      </div>
      {/* Spacer to enable scrolling */}
      <div 
        style={{ 
          height: '100%',
          pointerEvents: 'none'
        }}
      />
    </>
  );
}
