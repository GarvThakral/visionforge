import { motion } from 'motion/react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'compact' | 'icon-only';
  animated?: boolean;
  className?: string;
}

export default function Logo({ 
  size = 'md', 
  variant = 'default',
  animated = false,
  className = ''
}: LogoProps) {
  const sizeConfig = {
    sm: { container: 'h-6', icon: 24, text: 'text-base' },
    md: { container: 'h-8', icon: 32, text: 'text-lg' },
    lg: { container: 'h-12', icon: 48, text: 'text-2xl' }
  };

  const config = sizeConfig[size];
  const iconSize = config.icon;

  const LogoIcon = animated ? motion.svg : 'svg';

  const iconAnimation = animated ? {
    initial: { scale: 0.95, opacity: 0 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: { 
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  } : {};

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Icon */}
      <div className="relative">
        <LogoIcon
          width={iconSize}
          height={iconSize}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          {...iconAnimation}
        >
          {/* Background gradient circle */}
          <defs>
            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#d946ef" />
            </linearGradient>
            
            {/* Glow filter for premium effect */}
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Outer circle with gradient */}
          <circle 
            cx="24" 
            cy="24" 
            r="22" 
            fill="url(#logo-gradient)"
            opacity="0.1"
          />
          
          {/* Main gradient border ring */}
          <circle 
            cx="24" 
            cy="24" 
            r="22" 
            stroke="url(#logo-gradient)"
            strokeWidth="2"
            fill="none"
            opacity="0.6"
          />

          {/* Neural network nodes - creating a vision/eye pattern */}
          {/* Center focal point */}
          <circle 
            cx="24" 
            cy="24" 
            r="4" 
            fill="url(#logo-gradient)"
            filter="url(#glow)"
          />

          {/* Inner ring of nodes (iris) */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => {
            const radian = (angle * Math.PI) / 180;
            const x = 24 + Math.cos(radian) * 10;
            const y = 24 + Math.sin(radian) * 10;
            return (
              <circle
                key={`inner-${i}`}
                cx={x}
                cy={y}
                r="2"
                fill="url(#logo-gradient)"
                opacity="0.7"
              />
            );
          })}

          {/* Outer ring of nodes */}
          {[30, 90, 150, 210, 270, 330].map((angle, i) => {
            const radian = (angle * Math.PI) / 180;
            const x = 24 + Math.cos(radian) * 17;
            const y = 24 + Math.sin(radian) * 17;
            return (
              <circle
                key={`outer-${i}`}
                cx={x}
                cy={y}
                r="1.5"
                fill="url(#logo-gradient)"
                opacity="0.5"
              />
            );
          })}

          {/* Connection lines creating neural network effect */}
          {/* From center to inner ring */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => {
            const radian = (angle * Math.PI) / 180;
            const x = 24 + Math.cos(radian) * 10;
            const y = 24 + Math.sin(radian) * 10;
            return (
              <line
                key={`line-center-${i}`}
                x1="24"
                y1="24"
                x2={x}
                y2={y}
                stroke="url(#logo-gradient)"
                strokeWidth="1"
                opacity="0.3"
              />
            );
          })}

          {/* From inner ring to outer ring */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => {
            const innerRadian = (angle * Math.PI) / 180;
            const outerRadian = ((angle + 30) * Math.PI) / 180;
            const x1 = 24 + Math.cos(innerRadian) * 10;
            const y1 = 24 + Math.sin(innerRadian) * 10;
            const x2 = 24 + Math.cos(outerRadian) * 17;
            const y2 = 24 + Math.sin(outerRadian) * 17;
            return (
              <line
                key={`line-outer-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="url(#logo-gradient)"
                strokeWidth="0.5"
                opacity="0.2"
              />
            );
          })}

          {/* Accent corner elements for "forge" concept */}
          {/* Top-right */}
          <path
            d="M 36 12 L 38 12 L 38 14"
            stroke="url(#logo-gradient)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
          
          {/* Bottom-left */}
          <path
            d="M 12 36 L 10 36 L 10 34"
            stroke="url(#logo-gradient)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </LogoIcon>
      </div>

      {/* Text */}
      {variant !== 'icon-only' && (
        <span className={`${config.text} font-semibold text-gray-900 dark:text-white tracking-tight`}>
          {variant === 'compact' ? 'VF' : 'VisionForge'}
        </span>
      )}
    </div>
  );
}
