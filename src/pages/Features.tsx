import { Check, Database, Cpu, Zap, Shield, Users, GitBranch, Code2, BarChart3, Globe, Lock, Sparkles } from 'lucide-react';
import SimplePageLayout from '../components/SimplePageLayout';

interface FeaturesProps {
  onNavigate: (page: any) => void;
}

export default function Features({ onNavigate }: FeaturesProps) {
  const features = [
    {
      icon: Database,
      title: 'Intelligent Data Management',
      description: 'Organize, version, and manage datasets with ease. Support for all major image formats and automatic quality checks.',
      highlights: [
        'Automatic duplicate detection',
        'Smart categorization and tagging',
        'Dataset versioning and rollback',
        'Cloud storage integration'
      ],
      color: 'violet'
    },
    {
      icon: Code2,
      title: 'Advanced Annotation Tools',
      description: 'Professional-grade annotation with bounding boxes, polygons, semantic segmentation, and keypoint detection.',
      highlights: [
        'AI-assisted auto-annotation',
        'Collaborative annotation workflows',
        'Custom annotation types',
        'Quality assurance tools'
      ],
      color: 'fuchsia'
    },
    {
      icon: Cpu,
      title: 'Model Training Pipeline',
      description: 'Train state-of-the-art computer vision models with automated hyperparameter tuning and distributed training.',
      highlights: [
        'Pre-trained model library',
        'Custom architecture support',
        'Automated augmentation',
        'Real-time training metrics'
      ],
      color: 'purple'
    },
    {
      icon: Rocket,
      title: 'One-Click Deployment',
      description: 'Deploy models to cloud, edge, or on-premise with automatic scaling and monitoring.',
      highlights: [
        'Multi-platform support',
        'Auto-scaling infrastructure',
        'API endpoints generation',
        'Performance monitoring'
      ],
      color: 'pink'
    },
    {
      icon: GitBranch,
      title: 'Workflow Automation',
      description: 'Build complex ML pipelines with our visual workflow builder. Automate data processing, training, and deployment.',
      highlights: [
        'Drag-and-drop interface',
        'Pre-built workflow templates',
        'Conditional logic support',
        'Webhook integrations'
      ],
      color: 'blue'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Work together seamlessly with role-based access control, real-time collaboration, and project management tools.',
      highlights: [
        'Granular permissions',
        'Activity tracking',
        'Comment and review system',
        'Team analytics dashboard'
      ],
      color: 'green'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'SOC 2 compliant with end-to-end encryption, SSO support, and comprehensive audit logs.',
      highlights: [
        'Data encryption at rest and in transit',
        'SAML/SSO integration',
        'Compliance certifications',
        'Detailed audit trails'
      ],
      color: 'cyan'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Comprehensive analytics to track model performance, dataset quality, and team productivity.',
      highlights: [
        'Real-time performance metrics',
        'Custom dashboard creation',
        'Automated reporting',
        'A/B testing support'
      ],
      color: 'orange'
    }
  ];

  const integrations = [
    { name: 'AWS', logo: '☁️' },
    { name: 'Google Cloud', logo: '🌩️' },
    { name: 'Azure', logo: '☁️' },
    { name: 'Docker', logo: '🐳' },
    { name: 'Kubernetes', logo: '☸️' },
    { name: 'TensorFlow', logo: '🔥' },
    { name: 'PyTorch', logo: '🔥' },
    { name: 'ONNX', logo: '⚡' }
  ];

  return (
    <SimplePageLayout onNavigate={onNavigate} title="Features">
      {/* Description */}
      <div className="text-center mb-16">
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Everything you need to build, train, and deploy computer vision models at scale. 
          From annotation to production, we've got you covered.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div 
              key={index}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-xl hover:shadow-violet-500/5 dark:hover:shadow-violet-500/10 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 dark:from-violet-500/20 dark:to-fuchsia-500/20 rounded-xl flex items-center justify-center mb-4">
                <Icon className="text-violet-600 dark:text-violet-400" size={28} />
              </div>
              <h3 className="text-2xl text-gray-900 dark:text-white mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{feature.description}</p>
              <ul className="space-y-2">
                {feature.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300 text-sm">
                    <Check size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Integrations */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-12 text-center mb-16">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-4">Works With Your Stack</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Seamlessly integrate with your existing tools and infrastructure
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          {integrations.map((integration, index) => (
            <div 
              key={index}
              className="flex flex-col items-center gap-2 px-6 py-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-violet-500/50 transition-colors"
            >
              <span className="text-3xl">{integration.logo}</span>
              <span className="text-sm text-gray-700 dark:text-gray-300">{integration.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 dark:from-violet-600/20 dark:to-fuchsia-600/20 border border-violet-500/20 rounded-2xl p-12 text-center">
        <Sparkles className="text-violet-600 dark:text-violet-400 mx-auto mb-4" size={32} />
        <h2 className="text-3xl text-gray-900 dark:text-white mb-4">Ready to Get Started?</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Start building your computer vision applications today
        </p>
        <button 
          onClick={() => onNavigate('signup')}
          className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all"
        >
          Start Free Trial
        </button>
      </div>
    </SimplePageLayout>
  );
}

const Rocket = ({ className, size }: { className?: string; size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
  </svg>
);
