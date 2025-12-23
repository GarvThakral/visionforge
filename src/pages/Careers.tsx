import { MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';
import SimplePageLayout from '../components/SimplePageLayout';

interface CareersProps {
  onNavigate: (page: any) => void;
}

export default function Careers({ onNavigate }: CareersProps) {
  const benefits = [
    { icon: '🏥', title: 'Health & Wellness', desc: 'Comprehensive health, dental, and vision insurance' },
    { name: '💰', title: 'Competitive Salary', desc: 'Market-leading compensation and equity packages' },
    { icon: '🏖️', title: 'Unlimited PTO', desc: 'Take the time you need to recharge' },
    { icon: '🏠', title: 'Remote First', desc: 'Work from anywhere in the world' },
    { icon: '📚', title: 'Learning Budget', desc: '$5,000/year for courses, conferences, and books' },
    { icon: '🎯', title: 'Growth Opportunities', desc: 'Clear career paths and mentorship programs' }
  ];

  const positions = [
    {
      title: 'Senior ML Engineer',
      department: 'Engineering',
      location: 'Remote (US)',
      type: 'Full-time',
      description: 'Build and optimize computer vision models at scale'
    },
    {
      title: 'Product Designer',
      department: 'Design',
      location: 'San Francisco, CA',
      type: 'Full-time',
      description: 'Design intuitive interfaces for complex ML workflows'
    },
    {
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description: 'Scale infrastructure for millions of inference requests'
    },
    {
      title: 'Customer Success Manager',
      department: 'Sales',
      location: 'New York, NY',
      type: 'Full-time',
      description: 'Help enterprise customers succeed with VisionForge'
    },
    {
      title: 'Technical Writer',
      department: 'Marketing',
      location: 'Remote',
      type: 'Full-time',
      description: 'Create exceptional documentation and tutorials'
    }
  ];

  return (
    <SimplePageLayout onNavigate={onNavigate} title="Careers">
      <div className="text-center mb-12">
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Join us in building the future of computer vision. We're looking for talented, 
          passionate people who want to make an impact.
        </p>
      </div>

      {/* Benefits */}
      <div className="mb-16">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-8 text-center">Why Work at VisionForge</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-3">{benefit.icon}</div>
              <h3 className="text-lg text-gray-900 dark:text-white mb-2">{benefit.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Open Positions */}
      <div>
        <h2 className="text-3xl text-gray-900 dark:text-white mb-8 text-center">Open Positions</h2>
        <div className="space-y-4">
          {positions.map((position, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg transition-all hover:border-violet-500/50 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl text-gray-900 dark:text-white mb-2">{position.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">{position.description}</p>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center gap-1">
                      <Briefcase size={14} />
                      <span>{position.department}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{position.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{position.type}</span>
                    </div>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all whitespace-nowrap">
                  Apply Now
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 dark:from-violet-600/20 dark:to-fuchsia-600/20 border border-violet-500/20 rounded-2xl p-12 text-center">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-4">Don't See a Perfect Fit?</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          We're always looking for exceptional talent. Send us your resume!
        </p>
        <button 
          onClick={() => onNavigate('contact')}
          className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all"
        >
          Get in Touch
        </button>
      </div>
    </SimplePageLayout>
  );
}
