import { useEffect, useRef, ReactNode } from 'react';

interface LocomotiveHeroProps {
  children: ReactNode;
}

export default function LocomotiveHero({ children }: LocomotiveHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      if (!heroRef.current || !contentRef.current || !imageRef.current) return;

      const scrollY = window.scrollY;
      const heroRect = heroRef.current.getBoundingClientRect();
      const heroTop = heroRect.top + scrollY;
      const heroHeight = heroRect.height;
      
      // Calculate scroll progress through hero section (0 to 1)
      const progress = Math.max(0, Math.min(1, scrollY / heroHeight));

      // Parallax effect on content - moves up slower
      const contentTranslate = scrollY * 0.5;
      contentRef.current.style.transform = `translate3d(0, ${contentTranslate}px, 0)`;
      
      // Fade out content as you scroll
      const contentOpacity = 1 - (progress * 1.5);
      contentRef.current.style.opacity = Math.max(0, contentOpacity).toString();

      // Parallax effect on image - moves up slower and scales
      const imageTranslate = scrollY * 0.3;
      const imageScale = 1 + (progress * 0.1);
      imageRef.current.style.transform = `translate3d(0, ${imageTranslate}px, 0) scale(${imageScale})`;
      
      // Fade out image
      const imageOpacity = 1 - (progress * 0.8);
      imageRef.current.style.opacity = Math.max(0, imageOpacity).toString();
    };

    const smoothScroll = () => {
      handleScroll();
      rafId = requestAnimationFrame(smoothScroll);
    };

    rafId = requestAnimationFrame(smoothScroll);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={heroRef} className="relative">
      <div ref={contentRef} className="will-change-transform">
        {children}
      </div>
      <div 
        ref={imageRef} 
        className="locomotive-image-wrapper will-change-transform"
      />
    </div>
  );
}
