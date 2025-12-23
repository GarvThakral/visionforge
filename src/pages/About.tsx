import { Users, Target, Zap, Heart, Award, Globe } from 'lucide-react';
import SimplePageLayout from '../components/SimplePageLayout';

interface AboutProps {
  onNavigate: (page: any) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const values = [
    {
      icon: Target,
      title: 'Innovation First',
      description: 'We push the boundaries of what\'s possible in computer vision technology.'
    },
    {
      icon: Users,
      title: 'Customer Success',
      description: 'Your success is our success. We\'re committed to helping you achieve your goals.'
    },
    {
      icon: Heart,
      title: 'Open & Transparent',
      description: 'We believe in honest communication and transparent practices with our community.'
    },
    {
      icon: Zap,
      title: 'Speed & Quality',
      description: 'Fast iteration without compromising on quality or reliability.'
    }
  ];

  const team = [
    { name: 'Sarah Chen', role: 'CEO & Co-Founder', avatar: '👩‍💻', bio: 'Former ML lead at Google Brain' },
    { name: 'Michael Rodriguez', role: 'CTO & Co-Founder', avatar: '👨‍💼', bio: 'Ex-Tesla Autopilot Engineer' },
    { name: 'Emily Zhang', role: 'Head of Product', avatar: '👩‍🔬', bio: 'Product leader from Meta AI' },
    { name: 'David Kim', role: 'Head of Engineering', avatar: '👨‍💻', bio: 'Previously at OpenAI' }
  ];

  const stats = [
    { value: '10,000+', label: 'Active Users' },
    { value: '50M+', label: 'Images Processed' },
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '150+', label: 'Countries' }
  ];

  return (
    <SimplePageLayout onNavigate={onNavigate} title="About VisionForge">
      {/* Mission */}
      <div className="text-center mb-16">
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
          We're on a mission to democratize computer vision. VisionForge empowers developers, 
          researchers, and businesses to build world-class AI models without the complexity of traditional ML infrastructure.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 text-center"
          >
            <div className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent mb-2">
              {stat.value}
            </div>
            <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Story */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 mb-16">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-6">Our Story</h2>
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            VisionForge was founded in 2022 by a team of ML engineers frustrated with the complexity 
            of existing computer vision tools. We saw talented teams spending months on infrastructure 
            instead of building innovative models.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
            Starting in a small office in San Francisco, we set out to build a platform that would make 
            computer vision accessible to everyone. Today, we're proud to serve thousands of teams across 
            150+ countries, from startups to Fortune 500 companies.
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Our journey is just beginning. We're committed to continuous innovation and helping shape 
            the future of AI and computer vision.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-8 text-center">Our Values</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div 
                key={index}
                className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <Icon className="text-violet-600 dark:text-violet-400 mb-4" size={32} />
                <h3 className="text-xl text-gray-900 dark:text-white mb-2">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team */}
      <div className="mb-16">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-8 text-center">Meet the Team</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-6xl mb-4">{member.avatar}</div>
              <h3 className="text-lg text-gray-900 dark:text-white mb-1">{member.name}</h3>
              <p className="text-violet-600 dark:text-violet-400 text-sm mb-2">{member.role}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 dark:from-violet-600/20 dark:to-fuchsia-600/20 border border-violet-500/20 rounded-2xl p-12 text-center">
        <Globe className="text-violet-600 dark:text-violet-400 mx-auto mb-4" size={32} />
        <h2 className="text-3xl text-gray-900 dark:text-white mb-4">Join Our Mission</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          We're always looking for talented people to join our team
        </p>
        <button 
          onClick={() => onNavigate('careers')}
          className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all"
        >
          View Open Positions
        </button>
      </div>
    </SimplePageLayout>
  );
}
