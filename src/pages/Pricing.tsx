import { Check, ArrowRight, HelpCircle, Zap, Shield, TrendingUp, Users, Star, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Footer from '../components/layout/Footer';

interface PricingProps {
  onNavigate: (page: any) => void;
}

export default function Pricing({ onNavigate }: PricingProps) {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = cardRefs.current.map((card, index) => {
      if (!card) return null;
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleCards((prev) => new Set(prev).add(index));
            }
          });
        },
        { threshold: 0.2 }
      );
      
      observer.observe(card);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  const tiers = [
    {
      name: 'Starter',
      price: '$0',
      period: 'Forever free',
      description: 'Perfect for individuals and small projects',
      features: [
        '5 projects',
        '1,000 images',
        'Basic annotations',
        '5 GB storage',
        'Community support',
        'Standard models',
        'Public datasets access'
      ],
      cta: 'Get Started',
      popular: false,
      gradient: 'from-gray-600 to-gray-700'
    },
    {
      name: 'Professional',
      price: '$49',
      period: 'per user/month',
      description: 'For teams building production applications',
      features: [
        'Unlimited projects',
        '50,000 images',
        'Advanced annotations',
        '100 GB storage',
        'Priority support',
        'Custom models',
        'API access',
        'Team collaboration',
        'Version control',
        'Advanced analytics'
      ],
      cta: 'Start Free Trial',
      popular: true,
      gradient: 'from-violet-600 to-fuchsia-600'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'Contact sales',
      description: 'For organizations with advanced needs',
      features: [
        'Unlimited everything',
        'Unlimited storage',
        'On-premise deployment',
        'Dedicated support',
        'Custom integrations',
        'SLA guarantee',
        'Advanced security',
        'SSO/SAML',
        'Custom training',
        'Dedicated account manager'
      ],
      cta: 'Contact Sales',
      popular: false,
      gradient: 'from-blue-600 to-cyan-600'
    },
    {
      name: 'Academic',
      price: 'Free',
      period: 'For students & researchers',
      description: 'Supporting education and research',
      features: [
        '10 projects',
        '25,000 images',
        'All annotation tools',
        '50 GB storage',
        'Priority support',
        'Academic models',
        'Research datasets',
        'Citation support'
      ],
      cta: 'Apply Now',
      popular: false,
      gradient: 'from-green-600 to-emerald-600'
    }
  ];

  const faqs = [
    {
      question: 'Can I change plans at any time?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any charges.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and wire transfers for enterprise customers.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes! Professional and Enterprise plans come with a 14-day free trial. No credit card required to start.'
    },
    {
      question: 'What happens when I exceed my limits?',
      answer: 'We\'ll notify you before you reach your limits. You can upgrade your plan or purchase additional resources as needed.'
    },
    {
      question: 'Do you offer discounts for non-profits?',
      answer: 'Yes! We offer special pricing for non-profit organizations and educational institutions. Contact our sales team for details.'
    },
    {
      question: 'Can I cancel my subscription?',
      answer: 'Yes, you can cancel anytime. Your access will continue until the end of your billing period, and you won\'t be charged again.'
    }
  ];

  const addons = [
    {
      name: 'Additional Storage',
      price: '$10/month',
      description: 'per 100 GB'
    },
    {
      name: 'GPU Hours',
      price: '$2.50/hour',
      description: 'for training acceleration'
    },
    {
      name: 'API Requests',
      price: '$0.001/request',
      description: 'beyond included quota'
    },
    {
      name: 'Team Members',
      price: '$39/month',
      description: 'per additional user'
    }
  ];

  return (
    <div className="bg-gray-950 min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
              <span className="text-white">V</span>
            </div>
            <span className="text-white">VisionForge</span>
          </button>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate('login')}
              className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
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

      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600/10 border border-violet-500/20 rounded-full mb-6">
            <Sparkles className="text-violet-400" size={16} />
            <span className="text-violet-400 text-sm">14-day free trial • No credit card required</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl text-white mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Choose the plan that fits your needs. All plans include core features with no hidden fees.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Shield size={16} />
              <span>SOC 2 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} />
              <span>10k+ Teams</span>
            </div>
            <div className="flex items-center gap-2">
              <Star size={16} />
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((tier, index) => (
              <div 
                key={tier.name}
                className={`relative bg-gray-900 border rounded-2xl p-6 flex flex-col transition-all duration-700 group hover:shadow-2xl ${
                  tier.popular 
                    ? 'border-violet-500 ring-2 ring-violet-500/20 lg:scale-105 shadow-xl shadow-violet-500/10' 
                    : 'border-gray-800 hover:border-gray-700'
                } ${
                  visibleCards.has(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`
                }}
                ref={(el) => cardRefs.current[index] = el}
              >
                {tier.popular && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-fuchsia-600/5 rounded-2xl"></div>
                    <div className="inline-block px-3 py-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm rounded-full mb-4 self-start relative z-10 shadow-lg shadow-violet-500/20">
                      Most Popular
                    </div>
                  </>
                )}
                
                <div className="relative z-10">
                  <h3 className="text-2xl text-white mb-2">{tier.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{tier.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl text-white font-semibold">{tier.price}</span>
                    <div className="text-gray-400 text-sm mt-1">{tier.period}</div>
                  </div>

                  <ul className="space-y-3 mb-6 flex-1">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-300 text-sm">
                        <Check size={18} className={`${tier.popular ? 'text-violet-400' : 'text-green-400'} flex-shrink-0 mt-0.5`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button 
                    onClick={() => onNavigate('signup')}
                    className={`w-full py-3 rounded-lg transition-all duration-300 font-medium ${
                      tier.popular
                        ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white shadow-lg shadow-violet-500/20'
                        : 'bg-gray-800 hover:bg-gray-700 text-white'
                    }`}
                  >
                    {tier.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-white mb-4">Add-ons & Extensions</h2>
            <p className="text-gray-400">Scale your resources as you grow</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon) => (
              <div key={addon.name} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h3 className="text-white mb-2">{addon.name}</h3>
                <div className="text-2xl text-blue-400 mb-2">{addon.price}</div>
                <p className="text-gray-400 text-sm">{addon.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl text-white mb-8 text-center">Feature Comparison</h2>
          
          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left px-6 py-4 text-gray-400">Feature</th>
                  <th className="text-center px-6 py-4 text-gray-400">Starter</th>
                  <th className="text-center px-6 py-4 text-gray-400">Professional</th>
                  <th className="text-center px-6 py-4 text-gray-400">Enterprise</th>
                  <th className="text-center px-6 py-4 text-gray-400">Academic</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Projects', '5', 'Unlimited', 'Unlimited', '10'],
                  ['Images', '1,000', '50,000', 'Unlimited', '25,000'],
                  ['Storage', '5 GB', '100 GB', 'Unlimited', '50 GB'],
                  ['Team Members', '1', '5', 'Unlimited', '3'],
                  ['API Access', '✗', '✓', '✓', '✓'],
                  ['Custom Models', '✗', '✓', '✓', '✓'],
                  ['Priority Support', '✗', '✓', '✓', '✓'],
                  ['SLA', '✗', '✗', '99.9%', '✗']
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-800 last:border-0">
                    <td className="px-6 py-4 text-white">{row[0]}</td>
                    <td className="px-6 py-4 text-center text-gray-300">{row[1]}</td>
                    <td className="px-6 py-4 text-center text-gray-300">{row[2]}</td>
                    <td className="px-6 py-4 text-center text-gray-300">{row[3]}</td>
                    <td className="px-6 py-4 text-center text-gray-300">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-900/30">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl text-white mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="flex items-start gap-3">
                  <HelpCircle className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="text-white mb-2">{faq.question}</h3>
                    <p className="text-gray-400">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of developers building the future of computer vision
          </p>
          <button 
            onClick={() => onNavigate('signup')}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors inline-flex items-center gap-2"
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