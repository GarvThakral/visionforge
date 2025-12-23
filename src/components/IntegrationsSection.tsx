import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

interface TechCard {
  id: number;
  name: string;
  logo: string;
  orbit: number; // 1, 2, 3 (inner, middle, outer)
  angle: number; // degrees
  delay: number;
}

const techCards: TechCard[] = [
  // Inner orbit - 8 cards
  { id: 1, name: 'PyTorch', logo: '🔥', orbit: 1, angle: 0, delay: 0 },
  { id: 2, name: 'TensorFlow', logo: '🧮', orbit: 1, angle: 45, delay: 50 },
  { id: 3, name: 'Docker', logo: '🐳', orbit: 1, angle: 90, delay: 100 },
  { id: 4, name: 'Kubernetes', logo: '⚓', orbit: 1, angle: 135, delay: 150 },
  { id: 5, name: 'AWS', logo: '☁️', orbit: 1, angle: 180, delay: 200 },
  { id: 6, name: 'Google Cloud', logo: '🌐', orbit: 1, angle: 225, delay: 250 },
  { id: 7, name: 'Azure', logo: '☁️', orbit: 1, angle: 270, delay: 300 },
  { id: 8, name: 'NVIDIA', logo: '🎯', orbit: 1, angle: 315, delay: 350 },
  
  // Middle orbit - 12 cards
  { id: 9, name: 'Ultralytics', logo: '⚡', orbit: 2, angle: 0, delay: 400 },
  { id: 10, name: 'OpenCV', logo: '👁️', orbit: 2, angle: 30, delay: 425 },
  { id: 11, name: 'ONNX', logo: '🔗', orbit: 2, angle: 60, delay: 450 },
  { id: 12, name: 'Hugging Face', logo: '🤗', orbit: 2, angle: 90, delay: 475 },
  { id: 13, name: 'MLflow', logo: '📊', orbit: 2, angle: 120, delay: 500 },
  { id: 14, name: 'Weights & Biases', logo: '📈', orbit: 2, angle: 150, delay: 525 },
  { id: 15, name: 'Comet', logo: '☄️', orbit: 2, angle: 180, delay: 550 },
  { id: 16, name: 'FastAPI', logo: '⚡', orbit: 2, angle: 210, delay: 575 },
  { id: 17, name: 'Flask', logo: '🧪', orbit: 2, angle: 240, delay: 600 },
  { id: 18, name: 'Redis', logo: '🔴', orbit: 2, angle: 270, delay: 625 },
  { id: 19, name: 'PostgreSQL', logo: '🐘', orbit: 2, angle: 300, delay: 650 },
  { id: 20, name: 'MongoDB', logo: '🍃', orbit: 2, angle: 330, delay: 675 },
  
  // Outer orbit - 10 cards
  { id: 21, name: 'Jetson', logo: '🎮', orbit: 3, angle: 18, delay: 700 },
  { id: 22, name: 'Raspberry Pi', logo: '🥧', orbit: 3, angle: 54, delay: 725 },
  { id: 23, name: 'Edge Impulse', logo: '📡', orbit: 3, angle: 90, delay: 750 },
  { id: 24, name: 'Triton', logo: '🔱', orbit: 3, angle: 126, delay: 775 },
  { id: 25, name: 'TensorRT', logo: '⚙️', orbit: 3, angle: 162, delay: 800 },
  { id: 26, name: 'CoreML', logo: '🍎', orbit: 3, angle: 198, delay: 825 },
  { id: 27, name: 'OpenVINO', logo: '🔷', orbit: 3, angle: 234, delay: 850 },
  { id: 28, name: 'Label Studio', logo: '🏷️', orbit: 3, angle: 270, delay: 875 },
  { id: 29, name: 'CVAT', logo: '🎨', orbit: 3, angle: 306, delay: 900 },
  { id: 30, name: 'Roboflow', logo: '🤖', orbit: 3, angle: 342, delay: 925 },
];

const IntegrationsSection: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('integrations-section');
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionHeight = rect.height;
      
      // Calculate progress: starts at 0, reaches 1 as section scrolls through viewport
      const progress = Math.max(0, Math.min(1, 
        (windowHeight - rect.top - windowHeight * 0.3) / (sectionHeight * 0.4)
      ));
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getOrbitRadius = (orbit: number) => {
    switch (orbit) {
      case 1: return 180; // inner
      case 2: return 300; // middle
      case 3: return 420; // outer
      default: return 180;
    }
  };

  const getCardPosition = (card: TechCard) => {
    const radius = getOrbitRadius(card.orbit);
    const angle = (card.angle * Math.PI) / 180;
    
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
    };
  };

  const getCardOpacity = (card: TechCard) => {
    // Cards appear based on scroll progress and their delay
    const appearThreshold = card.delay / 1000; // Convert delay to 0-1 scale
    return scrollProgress > appearThreshold ? 1 : 0;
  };

  const getCardScale = (card: TechCard) => {
    const appearThreshold = card.delay / 1000;
    if (scrollProgress <= appearThreshold) return 0.5;
    
    const progress = Math.min(1, (scrollProgress - appearThreshold) * 5);
    return 0.5 + (progress * 0.5);
  };

  return (
    <section 
      id="integrations-section"
      className="relative py-32 overflow-hidden bg-white"
      style={{ minHeight: '140vh' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Center Content */}
        <div 
          className="text-center relative z-20 mb-20 transition-all duration-1000"
          style={{
            opacity: Math.min(1, scrollProgress * 2),
            transform: `scale(${1 - scrollProgress * 0.1})`,
          }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-2xl mb-6 shadow-xl">
            <Zap className="text-white" size={40} />
          </div>
          <h2 className="text-5xl mb-4 text-gray-900">
            Integrate with your favorite tools
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            VisionForge seamlessly connects with your existing workflow. Deploy anywhere, train with any framework, and scale with enterprise infrastructure.
          </p>
        </div>

        {/* Orbital Cards Container */}
        <div 
          className="relative mx-auto"
          style={{ 
            height: '900px',
            maxWidth: '1000px',
          }}
        >
          {/* Orbit rings - visual guides */}
          {[1, 2, 3].map((orbit) => {
            const radius = getOrbitRadius(orbit);
            return (
              <div
                key={orbit}
                className="absolute top-1/2 left-1/2 border-2 border-gray-300 rounded-full pointer-events-none"
                style={{
                  width: `${radius * 2}px`,
                  height: `${radius * 2}px`,
                  transform: 'translate(-50%, -50%)',
                  opacity: scrollProgress * 0.8,
                  transition: 'opacity 1s ease-out',
                }}
              />
            );
          })}

          {/* Labels between orbits */}
          {/* Between center and orbit 1 */}
          <div
            className="absolute top-1/2 left-1/2 pointer-events-none text-center"
            style={{
              transform: 'translate(-50%, -50%) translateY(-90px)',
              opacity: scrollProgress,
              transition: 'opacity 1s ease-out 0.3s',
            }}
          >
            <div className="text-xs text-gray-500 mb-1">CORE</div>
            <div className="w-8 h-0.5 bg-gradient-to-r from-violet-500 to-fuchsia-600 mx-auto" />
          </div>

          {/* Between orbit 1 and 2 */}
          <div
            className="absolute top-1/2 left-1/2 pointer-events-none text-center"
            style={{
              transform: 'translate(-50%, -50%) translateY(-240px)',
              opacity: scrollProgress,
              transition: 'opacity 1s ease-out 0.5s',
            }}
          >
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-gray-300 shadow-sm">
              <div className="text-lg">🔥</div>
              <div className="text-xs text-gray-700">Training & ML</div>
            </div>
          </div>

          {/* Between orbit 2 and 3 */}
          <div
            className="absolute top-1/2 left-1/2 pointer-events-none text-center"
            style={{
              transform: 'translate(-50%, -50%) translateY(-360px)',
              opacity: scrollProgress,
              transition: 'opacity 1s ease-out 0.7s',
            }}
          >
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-gray-300 shadow-sm">
              <div className="text-lg">🚀</div>
              <div className="text-xs text-gray-700">Deployment</div>
            </div>
          </div>

          {/* Outer label */}
          <div
            className="absolute top-1/2 left-1/2 pointer-events-none text-center"
            style={{
              transform: 'translate(-50%, -50%) translateY(-480px)',
              opacity: scrollProgress,
              transition: 'opacity 1s ease-out 0.9s',
            }}
          >
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-gray-300 shadow-sm">
              <div className="text-lg">⚡</div>
              <div className="text-xs text-gray-700">Edge & IoT</div>
            </div>
          </div>

          {/* Additional labels at different positions (left, right, bottom) */}
          {/* Left side - between orbit 1 and 2 */}
          <div
            className="absolute top-1/2 left-1/2 pointer-events-none text-center"
            style={{
              transform: 'translate(-50%, -50%) translateX(-240px)',
              opacity: scrollProgress,
              transition: 'opacity 1s ease-out 0.6s',
            }}
          >
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-gray-300 shadow-sm">
              <div className="text-lg">☁️</div>
              <div className="text-xs text-gray-700">Cloud</div>
            </div>
          </div>

          {/* Right side - between orbit 1 and 2 */}
          <div
            className="absolute top-1/2 left-1/2 pointer-events-none text-center"
            style={{
              transform: 'translate(-50%, -50%) translateX(240px)',
              opacity: scrollProgress,
              transition: 'opacity 1s ease-out 0.6s',
            }}
          >
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-gray-300 shadow-sm">
              <div className="text-lg">📊</div>
              <div className="text-xs text-gray-700">Analytics</div>
            </div>
          </div>

          {/* Bottom side - between orbit 1 and 2 */}
          <div
            className="absolute top-1/2 left-1/2 pointer-events-none text-center"
            style={{
              transform: 'translate(-50%, -50%) translateY(240px)',
              opacity: scrollProgress,
              transition: 'opacity 1s ease-out 0.6s',
            }}
          >
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-gray-300 shadow-sm">
              <div className="text-lg">🗄️</div>
              <div className="text-xs text-gray-700">Data Storage</div>
            </div>
          </div>

          {/* Technology Cards */}
          {techCards.map((card) => {
            const position = getCardPosition(card);
            const isHovered = hoveredCard === card.id;
            const opacity = getCardOpacity(card);
            const scale = getCardScale(card);
            
            return (
              <div
                key={card.id}
                className="absolute top-1/2 left-1/2 transition-all duration-500 cursor-pointer group"
                style={{
                  transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) scale(${scale}) ${isHovered ? 'scale(1.15)' : ''}`,
                  opacity: opacity,
                  transitionDelay: `${card.delay}ms`,
                }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  className={`
                    bg-white rounded-2xl p-5 border border-gray-200
                    transition-all duration-300
                    ${isHovered 
                      ? 'shadow-2xl border-violet-300' 
                      : 'shadow-lg'
                    }
                  `}
                  style={{
                    width: '100px',
                    height: '100px',
                  }}
                >
                  <div className="flex flex-col items-center justify-center h-full">
                    <div className="text-4xl mb-2">{card.logo}</div>
                    <div 
                      className="text-xs text-gray-700 text-center font-medium truncate w-full px-1"
                      style={{ fontSize: '10px' }}
                    >
                      {card.name}
                    </div>
                  </div>
                  
                  {/* Orbit indicator */}
                  <div 
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    {card.orbit}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Central Glow Effect */}
          <div 
            className="absolute top-1/2 left-1/2 pointer-events-none"
            style={{
              width: '600px',
              height: '600px',
              transform: 'translate(-50%, -50%)',
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%)',
              opacity: scrollProgress,
              transition: 'opacity 1s ease-out',
            }}
          />
        </div>

        {/* Scroll indicator */}
        <div className="text-center mt-16 space-y-2">
          <div className="text-gray-400 text-sm">
            Scroll to reveal integrations
          </div>
          <div className="w-48 h-1 bg-gray-200 rounded-full mx-auto overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-600 transition-all duration-300"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;