import { ArrowRight, Database, Cpu, Rocket, GitBranch, Check, Star, Code2, Zap, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Footer from '../components/layout/Footer';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import IntegrationsSection from '../components/IntegrationsSection';
import ThemeToggle from '../components/ThemeToggle';
import ScrollAnimatedFeatures from '../components/ScrollAnimatedFeatures';
import UseCasesSection from '../components/UseCasesSection';
import Logo from '../components/Logo';

interface LandingPageProps {
  onNavigate: (page: any) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);

  // Locomotive scroll effect for hero section
  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      if (!heroContentRef.current || !heroImageRef.current) return;

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      
      // Guard against division by zero
      if (viewportHeight === 0) return;
      
      // Calculate scroll progress through hero section (0 to 1)
      const progress = Math.max(0, Math.min(1, scrollY / viewportHeight));

      // Parallax effect on content - moves up slower with fade
      const contentTranslate = scrollY * 0.4;
      const contentOpacity = 1 - (progress * 1.2);
      heroContentRef.current.style.transform = `translate3d(0, ${contentTranslate}px, 0)`;
      heroContentRef.current.style.opacity = Math.max(0, contentOpacity).toString();

      // Parallax effect on image - moves up slower and scales
      const imageTranslate = scrollY * 0.25;
      const imageScale = 1 + (progress * 0.15);
      const imageOpacity = 1 - (progress * 0.7);
      heroImageRef.current.style.transform = `translate3d(0, ${imageTranslate}px, 0) scale(${imageScale})`;
      heroImageRef.current.style.opacity = Math.max(0, imageOpacity).toString();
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

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'ML Engineer at AutoDrive',
      content: 'VisionForge cut our development time in half. The annotation tools are incredibly intuitive and the training pipeline is robust.',
      avatar: '👩‍💻'
    },
    {
      name: 'Michael Roberts',
      role: 'CTO at MedVision',
      content: 'The platform\'s versioning and collaboration features make it easy for our team to work together on complex medical imaging projects.',
      avatar: '👨‍⚕️'
    },
    {
      name: 'Emily Zhang',
      role: 'Lead Data Scientist',
      content: 'Best-in-class deployment options. We can push models to production with confidence knowing they\'ll scale automatically.',
      avatar: '👩‍🔬'
    }
  ];

  const useCases = [
    {
      title: 'Autonomous Vehicles',
      description: 'Build and deploy models for object detection, lane detection, and traffic sign recognition with real-time inference capabilities.',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format&fit=crop'
    },
    {
      title: 'Medical Imaging',
      description: 'Develop accurate diagnostic tools for X-rays, MRIs, and CT scans with HIPAA-compliant infrastructure and precision annotation tools.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop'
    },
    {
      title: 'Retail & Inventory',
      description: 'Automate product recognition, shelf monitoring, and inventory management with edge-deployable models for retail environments.',
      image: 'https://images.unsplash.com/photo-1601598851547-4302969d0614?w=800&auto=format&fit=crop'
    },
    {
      title: 'Manufacturing & Quality Control',
      description: 'Detect defects and anomalies in production lines with high-speed inference and automated quality assurance workflows.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop'
    }
  ];

  const integrations = [
    'AWS', 'Azure', 'GCP', 'TensorFlow', 'PyTorch', 'ONNX', 'Docker', 'Kubernetes'
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      price: '$0',
      period: 'Forever free',
      features: [
        '5 projects',
        '1,000 images',
        'Basic annotations',
        'Community support'
      ]
    },
    {
      name: 'Professional',
      price: '$49',
      period: 'per user/month',
      popular: true,
      features: [
        'Unlimited projects',
        '50,000 images',
        'Advanced annotations',
        'Priority support',
        'Team collaboration',
        'API access'
      ]
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'Contact sales',
      features: [
        'Unlimited everything',
        'On-premise deployment',
        'Custom integrations',
        'Dedicated support',
        'SLA guarantees',
        'Training & onboarding'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo />
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Features</a>
            <a href="#use-cases" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Use Cases</a>
            <button 
              onClick={() => onNavigate('pricing')}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Pricing
            </button>
            <a href="#docs" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Docs</a>
          </nav>
          
          <div className="flex items-center gap-3">
            <ThemeToggle variant="landing" />
            <button 
              onClick={() => onNavigate('login')}
              className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Log In
            </button>
            <button 
              onClick={() => onNavigate('signup')}
              className="px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div ref={heroContentRef} className="text-center max-w-4xl mx-auto will-change-transform">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600/10 border border-violet-500/20 rounded-full text-violet-600 dark:text-violet-400 text-sm mb-6">
              <Star size={16} fill="currentColor" />
              <span>Trusted by 10,000+ AI teams</span>
            </div>
            <h1 className="text-6xl mb-6 text-gray-900 dark:text-white">
              Build Computer Vision
              <span className="block bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                At Lightning Speed
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              The modern platform for dataset management, model training, and deployment. 
              Ship production-ready computer vision models 10x faster.
            </p>
            <div className="flex items-center justify-center gap-4">
              <button 
                onClick={() => onNavigate('signup')}
                className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all flex items-center gap-2"
              >
                Start Free Trial
                <ArrowRight size={18} />
              </button>
              <button className="px-6 py-3 bg-gray-200 dark:bg-gray-800/50 hover:bg-gray-300 dark:hover:bg-gray-800 border border-gray-300 dark:border-gray-700/50 text-gray-900 dark:text-white rounded-lg transition-all">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Platform Screenshot */}
          <div className="mt-16 relative will-change-transform" ref={heroImageRef}>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-50 dark:from-[#0A0E1A] via-transparent to-transparent z-10 pointer-events-none"></div>
            <div className="rounded-xl overflow-hidden border border-gray-300 dark:border-gray-800 shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1695902173528-0b15104c4554?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwY29tcHV0ZXIlMjB2aXNpb258ZW58MXx8fHwxNzY0NDMwMDI5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="VisionForge Platform"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - NEW SCROLL ANIMATED */}
      <ScrollAnimatedFeatures />

      {/* Code Example Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 text-gray-900 dark:text-white">Designed for Developers</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Start running models in 2 minutes with VisionForge Inference
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
              {/* Code Header */}
              <div className="bg-gray-100 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 px-6 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code2 className="text-gray-600 dark:text-gray-400" size={18} />
                  <span className="text-gray-600 dark:text-gray-400 text-sm">Quick Start</span>
                </div>
                <button className="text-xs text-gray-500 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                  Copy
                </button>
              </div>

              {/* Code Content */}
              <div className="p-6">
                <pre className="text-sm text-gray-700 dark:text-gray-300">
                  <code>{`from visionforge import InferenceClient\n\nclient = InferenceClient(\n    api_url=\"http://localhost:9001\",\n    api_key=\"YOUR_API_KEY\"\n)\n\n# Run inference\nresult = client.infer(\n    \"model-id\",\n    image=\"path/to/image.jpg\"\n)\n\nprint(result.predictions)`}</code>
                </pre>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-px bg-gray-200 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-800">
                <div className="bg-gray-50 dark:bg-gray-900 px-6 py-4 text-center">
                  <div className="text-2xl text-gray-900 dark:text-white mb-1">10x</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Faster Deploy</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 px-6 py-4 text-center">
                  <div className="text-2xl text-gray-900 dark:text-white mb-1">99.9%</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Uptime SLA</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900 px-6 py-4 text-center">
                  <div className="text-2xl text-gray-900 dark:text-white mb-1">&lt;50ms</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Latency</div>
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <button 
                onClick={() => onNavigate('signup')}
                className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all inline-flex items-center gap-2"
              >
                Deploy with VisionForge
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <UseCasesSection useCases={useCases} />

      {/* Testimonials */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900 dark:text-white">Loved by Teams Worldwide</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              See what developers are building with VisionForge
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 hover:border-gray-300 dark:hover:border-gray-700 transition-all">
                <p className="text-gray-700 dark:text-gray-300 mb-6">&quot;{testimonial.content}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{testimonial.avatar}</div>
                  <div>
                    <div className="text-gray-900 dark:text-white text-sm">{testimonial.name}</div>
                    <div className="text-gray-600 dark:text-gray-400 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations - New Scroll-Animated Section */}
      <IntegrationsSection integrations={integrations} />

      {/* Pricing */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-white">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-400">
              Start free, upgrade as you grow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <div 
                key={index}
                className={`bg-gray-900 rounded-xl p-8 border transition-all ${
                  tier.popular
                    ? 'border-violet-500 ring-2 ring-violet-500/20 lg:scale-105' 
                    : 'border-gray-800 hover:border-gray-700'
                }`}
              >
                {tier.popular && (
                  <div className="inline-block px-3 py-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs rounded-full mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl text-white mb-2">{tier.name}</h3>
                <div className="mb-2">
                  <span className="text-4xl text-white">{tier.price}</span>
                </div>
                <p className="text-gray-400 text-sm mb-6">{tier.period}</p>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2">
                      <Check size={18} className="text-violet-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onNavigate('signup')}
                  className={`w-full py-3 rounded-lg transition-all ${
                    tier.popular
                      ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white'
                      : 'bg-gray-800/50 hover:bg-gray-800 text-white border border-gray-700/50'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={() => onNavigate('pricing')}
              className="text-violet-400 hover:text-violet-300 transition-colors inline-flex items-center gap-2"
            >
              View detailed pricing
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl mb-6 text-white">
            Ready to Build the Future?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of developers shipping computer vision models with VisionForge
          </p>
          <button 
            onClick={() => onNavigate('signup')}
            className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all inline-flex items-center gap-2"
          >
            Start Free Trial
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}