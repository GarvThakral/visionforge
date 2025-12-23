import { Book, Code2, Rocket, Wrench, MessageSquare, Video } from 'lucide-react';
import SimplePageLayout from '../components/SimplePageLayout';

interface DocumentationProps {
  onNavigate: (page: any) => void;
}

export default function Documentation({ onNavigate }: DocumentationProps) {
  const sections = [
    {
      icon: Rocket,
      title: 'Quick Start',
      description: 'Get up and running in under 5 minutes',
      articles: ['Installation', 'First Project', 'Upload Your First Dataset', 'Train Your First Model']
    },
    {
      icon: Book,
      title: 'Guides',
      description: 'In-depth tutorials and best practices',
      articles: ['Data Management', 'Annotation Workflows', 'Model Training', 'Deployment Strategies']
    },
    {
      icon: Code2,
      title: 'API Reference',
      description: 'Complete API documentation',
      articles: ['REST API', 'Python SDK', 'JavaScript SDK', 'Webhooks']
    },
    {
      icon: Wrench,
      title: 'Integrations',
      description: 'Connect with your favorite tools',
      articles: ['AWS Integration', 'Google Cloud', 'Azure', 'Custom Integrations']
    },
    {
      icon: MessageSquare,
      title: 'Support',
      description: 'Get help when you need it',
      articles: ['FAQs', 'Troubleshooting', 'Contact Support', 'Community Forum']
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Learn by watching',
      articles: ['Platform Overview', 'Annotation Tutorial', 'Training Best Practices', 'Deployment Guide']
    }
  ];

  return (
    <SimplePageLayout onNavigate={onNavigate} title="Documentation">
      <div className="text-center mb-12">
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Everything you need to know about using VisionForge, from beginner tutorials to advanced API references.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <div 
              key={index}
              className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <Icon className="text-violet-600 dark:text-violet-400 mb-4" size={32} />
              <h3 className="text-xl text-gray-900 dark:text-white mb-2">{section.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{section.description}</p>
              <ul className="space-y-2">
                {section.articles.map((article, idx) => (
                  <li key={idx}>
                    <a href="#" className="text-violet-600 dark:text-violet-400 hover:underline text-sm">
                      {article}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 dark:from-violet-600/20 dark:to-fuchsia-600/20 border border-violet-500/20 rounded-2xl p-12 text-center">
        <h2 className="text-3xl text-gray-900 dark:text-white mb-4">Can't Find What You're Looking For?</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Our support team is here to help
        </p>
        <button 
          onClick={() => onNavigate('contact')}
          className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all"
        >
          Contact Support
        </button>
      </div>
    </SimplePageLayout>
  );
}
