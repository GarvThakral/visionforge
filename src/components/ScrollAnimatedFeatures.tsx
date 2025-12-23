import { useEffect, useRef, useState } from 'react';
import { Database, GitBranch, Cpu, Rocket, Zap, Check, Star, ArrowRight } from 'lucide-react';

interface Feature {
  icon: any;
  title: string;
  description: string;
  color: string;
  stats?: { label: string; value: string }[];
  tags?: string[];
}

export default function ScrollAnimatedFeatures() {
  const [activeFeature, setActiveFeature] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const scrollAccumulator = useRef(0);
  const hasCompletedAnimation = useRef(false);
  const lockScrollY = useRef(0);
  const [sectionStyle, setSectionStyle] = useState<React.CSSProperties>({});

  const features: Feature[] = [
    {
      icon: Database,
      title: 'Dataset Management',
      description: 'Organize, version, and manage your computer vision datasets with powerful tools. Track every change and maintain data quality across your entire pipeline.',
      color: 'violet',
      tags: ['Versioning', 'Smart Search', 'Auto-tagging', 'Cloud Storage'],
      stats: [
        { label: 'Upload Speed', value: '10GB/min' },
        { label: 'Storage', value: 'Unlimited' }
      ]
    },
    {
      icon: GitBranch,
      title: 'Advanced Annotation',
      description: 'Professional annotation tools for bounding boxes, polygons, segmentation masks, and keypoints. Built for precision and speed with AI-assisted labeling.',
      color: 'emerald',
      stats: [
        { label: 'Annotation Speed', value: '3x Faster' },
        { label: 'AI Assist', value: '94% Accuracy' }
      ]
    },
    {
      icon: Cpu,
      title: 'Model Training',
      description: 'Train state-of-the-art models with our optimized infrastructure. Monitor progress in real-time and compare experiments with detailed analytics.',
      color: 'amber',
      tags: ['YOLOv8', 'EfficientDet', 'Mask R-CNN', 'Custom Models'],
      stats: [
        { label: 'Training Speed', value: '10x Faster' },
        { label: 'GPU Utilization', value: '98%' }
      ]
    },
    {
      icon: Rocket,
      title: 'One-Click Deploy',
      description: 'Deploy your models to cloud, edge devices, or on-premise with a single click. Auto-scaling ensures optimal performance under any load.',
      color: 'blue',
      tags: ['AWS', 'Azure', 'GCP', 'Edge Devices'],
      stats: [
        { label: 'Deploy Time', value: '<2 mins' },
        { label: 'Uptime', value: '99.9%' }
      ]
    }
  ];

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!cardsRef.current) return;

      const cards = cardsRef.current;
      const rect = cards.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate the center of the cards element
      const cardsCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      
      // Lock when cards are centered in viewport (within 100px tolerance)
      const shouldLock = Math.abs(cardsCenter - viewportCenter) < 100 && !hasCompletedAnimation.current;
      
      if (shouldLock) {
        e.preventDefault();
        
        // Lock the scroll position on first trigger
        if (!isLocked) {
          lockScrollY.current = window.scrollY;
          setIsLocked(true);
          // Force scroll position to stay locked
          window.scrollTo(0, lockScrollY.current);
        }
        
        // Accumulate scroll delta
        scrollAccumulator.current = Math.max(0, scrollAccumulator.current + e.deltaY);
        
        // Each card needs about 300px of scroll
        const scrollPerCard = 300;
        const totalScrollNeeded = scrollPerCard * features.length;
        
        // Calculate progress (0 to 1)
        const progress = Math.max(0, Math.min(1, scrollAccumulator.current / totalScrollNeeded));
        setScrollProgress(progress);
        
        // Calculate active feature
        const featureIndex = Math.min(
          features.length - 1,
          Math.floor(progress * features.length)
        );
        setActiveFeature(featureIndex);
        
        // Check if animation is complete
        if (progress >= 0.99) {
          setTimeout(() => {
            hasCompletedAnimation.current = true;
            setIsLocked(false);
          }, 500);
        }
      } else if (isLocked && !hasCompletedAnimation.current) {
        // Keep the page locked at the same position
        e.preventDefault();
        window.scrollTo(0, lockScrollY.current);
      }
    };

    const handleScroll = () => {
      if (!cardsRef.current) return;

      const cards = cardsRef.current;
      const rect = cards.getBoundingClientRect();
      
      // Keep position locked while animating
      if (isLocked && !hasCompletedAnimation.current) {
        window.scrollTo(0, lockScrollY.current);
      }
      
      // Reset if scrolling back up past the cards
      if (rect.top > window.innerHeight) {
        scrollAccumulator.current = 0;
        hasCompletedAnimation.current = false;
        setScrollProgress(0);
        setActiveFeature(0);
        setIsLocked(false);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [features.length, isLocked]);

  const getColorClasses = (color: string) => {
    const colors: Record<string, any> = {
      violet: {
        bg: 'bg-violet-500/10',
        border: 'border-violet-500/30',
        icon: 'from-violet-500 to-violet-600',
        text: 'text-violet-600 dark:text-violet-400',
        glow: 'shadow-violet-500/20',
        gradient: 'from-violet-500/20',
      },
      emerald: {
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/30',
        icon: 'from-emerald-500 to-emerald-600',
        text: 'text-emerald-600 dark:text-emerald-400',
        glow: 'shadow-emerald-500/20',
        gradient: 'from-emerald-500/20',
      },
      amber: {
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/30',
        icon: 'from-amber-500 to-amber-600',
        text: 'text-amber-600 dark:text-amber-400',
        glow: 'shadow-amber-500/20',
        gradient: 'from-amber-500/20',
      },
      blue: {
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/30',
        icon: 'from-blue-500 to-blue-600',
        text: 'text-blue-600 dark:text-blue-400',
        glow: 'shadow-blue-500/20',
        gradient: 'from-blue-500/20',
      }
    };
    return colors[color];
  };

  return (
    <div ref={sectionRef} className="py-32 bg-white dark:bg-gray-950 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-fuchsia-500/5 rounded-full blur-3xl"></div>

      {/* Scroll indicator */}
      {isLocked && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 animate-bounce">
          <div className="px-4 py-2 bg-gray-900 dark:bg-gray-800 border border-gray-700 rounded-full text-white text-sm">
            Scroll to explore {activeFeature + 1}/{features.length}
          </div>
          <div className="w-6 h-10 border-2 border-gray-700 rounded-full flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-violet-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 relative z-10" style={{ transform: 'scale(0.85)', transformOrigin: 'top center' }}>
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600/10 border border-violet-500/20 rounded-full text-violet-600 dark:text-violet-400 text-sm mb-6">
            <Zap size={16} />
            <span>Complete Platform</span>
          </div>
          <h2 className="text-5xl mb-4 text-gray-900 dark:text-white">Everything You Need</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A complete toolkit designed for modern computer vision development
          </p>
        </div>

        {/* Interactive Feature Cards Grid */}
        <div ref={cardsRef} className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-20">
          {/* Left side - Feature cards that stack and animate */}
          <div className="relative h-[500px] lg:sticky lg:top-24">
            {features.map((feature, index) => {
              const colors = getColorClasses(feature.color);
              const Icon = feature.icon;
              const isActive = activeFeature === index;
              const isPast = activeFeature > index;
              
              // Calculate transform based on position
              const translateY = isPast ? -100 : (index - activeFeature) * 100;
              const scale = isActive ? 1 : 0.9;
              const opacity = isActive ? 1 : isPast ? 0 : 0.5;

              return (
                <div
                  key={index}
                  className="absolute inset-0 transition-all duration-700 ease-out"
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    opacity: Number.isFinite(opacity) ? opacity : 0.5,
                    zIndex: features.length - index
                  }}
                >
                  <div 
                    className={`h-full bg-gradient-to-br ${colors.gradient} via-transparent to-transparent border-2 ${
                      isActive ? colors.border : 'border-gray-200 dark:border-gray-800'
                    } rounded-3xl p-6 backdrop-blur-sm transition-all duration-700 ${
                      isActive ? `shadow-2xl ${colors.glow}` : 'shadow-lg'
                    }`}
                  >
                    {/* Icon with animated glow */}
                    <div className={`w-16 h-16 bg-gradient-to-br ${colors.icon} rounded-2xl flex items-center justify-center mb-4 shadow-lg ${colors.glow} ${
                      isActive ? 'scale-110 rotate-3' : ''
                    } transition-all duration-500`}>
                      <Icon className="text-white" size={32} />
                    </div>

                    <h3 className="text-2xl text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Tags */}
                    {feature.tags && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {feature.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className={`px-2.5 py-1 ${colors.bg} ${colors.text} rounded-full text-xs ${
                              isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-70'
                            } transition-all duration-300`}
                            style={{ transitionDelay: `${tagIndex * 50}ms` }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Stats */}
                    {feature.stats && (
                      <div className="grid grid-cols-2 gap-3 mt-auto">
                        {feature.stats.map((stat, statIndex) => (
                          <div
                            key={statIndex}
                            className={`${colors.bg} border ${isActive ? colors.border : 'border-transparent'} rounded-xl p-3 transition-all duration-500`}
                            style={{ transitionDelay: `${statIndex * 100}ms` }}
                          >
                            <div className={`${colors.text} text-xs mb-1`}>{stat.label}</div>
                            <div className="text-gray-900 dark:text-white text-lg">{stat.value}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right side - Progress indicator and details */}
          <div className="space-y-6">
            {features.map((feature, index) => {
              const colors = getColorClasses(feature.color);
              const isActive = activeFeature >= index;

              return (
                <div
                  key={index}
                  className={`flex gap-4 transition-all duration-700 ${
                    isActive ? 'opacity-100 translate-x-0' : 'opacity-30 translate-x-8'
                  }`}
                  onClick={() => setActiveFeature(index)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Progress line */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-11 h-11 rounded-full border-2 ${
                        isActive ? `${colors.border} bg-gradient-to-br ${colors.icon}` : 'border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800'
                      } flex items-center justify-center transition-all duration-500 ${
                        activeFeature === index ? 'scale-125 shadow-lg' : ''
                      }`}
                    >
                      {isActive ? (
                        <Check className="text-white" size={20} />
                      ) : (
                        <span className="text-gray-400 dark:text-gray-600 text-sm">{index + 1}</span>
                      )}
                    </div>
                    {index < features.length - 1 && (
                      <div className={`w-0.5 h-16 my-2 ${
                        isActive ? `bg-gradient-to-b ${colors.icon}` : 'bg-gray-200 dark:bg-gray-800'
                      } transition-all duration-700`}></div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-6">
                    <h4 className={`text-lg mb-2 transition-all duration-500 ${
                      activeFeature === index ? colors.text : 'text-gray-900 dark:text-white'
                    }`}>
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {feature.description.slice(0, 80)}...
                    </p>
                    {activeFeature === index && (
                      <button className={`mt-3 ${colors.text} flex items-center gap-2 text-sm hover:gap-3 transition-all group`}>
                        Explore feature
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom stats bar */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 hover:border-violet-500/30 transition-all hover:shadow-lg">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Zap className="text-violet-600 dark:text-violet-400" size={24} />
              </div>
              <div>
                <h4 className="text-gray-900 dark:text-white mb-1 text-lg">Lightning Fast</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Process thousands of images per second with optimized inference</p>
              </div>
            </div>
          </div>
          
          <div className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 hover:border-emerald-500/30 transition-all hover:shadow-lg">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Check className="text-emerald-600 dark:text-emerald-400" size={24} />
              </div>
              <div>
                <h4 className="text-gray-900 dark:text-white mb-1 text-lg">99.9% Uptime</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Enterprise-grade reliability backed by our SLA guarantee</p>
              </div>
            </div>
          </div>
          
          <div className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 hover:border-amber-500/30 transition-all hover:shadow-lg">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Star className="text-amber-600 dark:text-amber-400" size={24} fill="currentColor" />
              </div>
              <div>
                <h4 className="text-gray-900 dark:text-white mb-1 text-lg">Trusted by 10K+</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Join the leading AI teams building the future</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}