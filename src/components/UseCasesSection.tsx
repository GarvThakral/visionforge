import { useEffect, useRef, useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Sparkles } from 'lucide-react';

interface UseCase {
  title: string;
  description: string;
  image: string;
}

interface UseCasesSectionProps {
  useCases: UseCase[];
}

export default function UseCasesSection({ useCases }: UseCasesSectionProps) {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1 && !visibleCards.includes(index)) {
              // Stagger the animation by adding a small delay based on index
              setTimeout(() => {
                setVisibleCards(prev => [...prev, index]);
              }, index * 150); // 150ms stagger between each card
            }
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    // Observe all cards
    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="use-cases" className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-fuchsia-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          {/* Animated badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600/10 to-fuchsia-600/10 border border-violet-500/20 rounded-full text-violet-600 dark:text-violet-400 text-sm mb-6 animate-fade-in">
            <Sparkles size={16} className="animate-pulse" />
            <span>Industry Solutions</span>
          </div>
          
          <h2 className="text-4xl mb-4 text-gray-900 dark:text-white animate-slide-up">
            Built for Every Industry
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 animate-slide-up" style={{ animationDelay: '100ms' }}>
            From autonomous vehicles to medical imaging
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => {
            const isVisible = visibleCards.includes(index);
            
            return (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                className={`group relative overflow-hidden rounded-xl border transition-all duration-700 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0 scale-100 rotate-0' 
                    : 'opacity-0 translate-y-12 scale-95 rotate-1'
                }`}
                style={{
                  transitionDelay: `${index * 50}ms`,
                  borderColor: isVisible 
                    ? 'rgb(139 92 246 / 0.3)' 
                    : 'rgb(229 231 235 / 1)',
                }}
              >
                {/* Animated glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br from-violet-500/0 via-fuchsia-500/0 to-violet-500/0 transition-all duration-700 ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Sparkle effects on corners */}
                {isVisible && (
                  <>
                    <div className="absolute top-4 right-4 w-2 h-2 bg-violet-500 rounded-full animate-ping" style={{ animationDelay: `${index * 200}ms` }}></div>
                    <div className="absolute top-4 right-4 w-2 h-2 bg-violet-500 rounded-full" style={{ animationDelay: `${index * 200}ms` }}></div>
                  </>
                )}

                <div className="relative">
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback 
                      src={useCase.image}
                      alt={useCase.title}
                      className={`w-full h-full object-cover transition-all duration-700 ${
                        isVisible 
                          ? 'scale-100 blur-0' 
                          : 'scale-110 blur-sm'
                      } group-hover:scale-105`}
                    />
                    
                    {/* Gradient overlay that appears on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  <div className="p-6 bg-gray-50 dark:bg-gray-900 relative">
                    {/* Animated border top */}
                    <div className={`absolute top-0 left-0 h-0.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 transition-all duration-700 ${
                      isVisible ? 'w-full' : 'w-0'
                    }`} style={{ transitionDelay: `${index * 100 + 300}ms` }}></div>
                    
                    <h3 className={`text-xl text-gray-900 dark:text-white mb-2 transition-all duration-500 ${
                      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                    }`} style={{ transitionDelay: `${index * 100 + 400}ms` }}>
                      {useCase.title}
                    </h3>
                    
                    <p className={`text-gray-600 dark:text-gray-400 transition-all duration-500 ${
                      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                    }`} style={{ transitionDelay: `${index * 100 + 500}ms` }}>
                      {useCase.description}
                    </p>

                    {/* Hover arrow indicator */}
                    <div className="mt-4 flex items-center gap-2 text-violet-600 dark:text-violet-400 opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                      <span className="text-sm">Learn more</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Animated shine effect */}
                {isVisible && (
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none"
                    style={{ animationDelay: `${index * 200 + 600}ms` }}
                  ></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
          animation-fill-mode: forwards;
        }
      `}</style>
    </section>
  );
}