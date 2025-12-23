import { Calendar, User, ArrowRight } from 'lucide-react';
import SimplePageLayout from '../components/SimplePageLayout';

interface BlogProps {
  onNavigate: (page: any) => void;
}

export default function Blog({ onNavigate }: BlogProps) {
  const posts = [
    {
      title: 'Introducing Workflow Automation for Computer Vision',
      excerpt: 'Build complex ML pipelines with our new visual workflow builder. Automate everything from data ingestion to model deployment.',
      author: 'Sarah Chen',
      date: 'Dec 10, 2024',
      category: 'Product',
      image: '🚀'
    },
    {
      title: 'Best Practices for Dataset Management',
      excerpt: 'Learn how to organize, version, and maintain high-quality datasets for computer vision projects.',
      author: 'Michael Rodriguez',
      date: 'Dec 5, 2024',
      category: 'Tutorial',
      image: '📚'
    },
    {
      title: 'Case Study: Autonomous Vehicle Detection at Scale',
      excerpt: 'How AutoDrive reduced their model training time by 60% using VisionForge\'s distributed training infrastructure.',
      author: 'Emily Zhang',
      date: 'Nov 28, 2024',
      category: 'Case Study',
      image: '🚗'
    },
    {
      title: 'The Future of Edge Deployment',
      excerpt: 'Deploy computer vision models to edge devices with optimized inference and automatic updates.',
      author: 'David Kim',
      date: 'Nov 20, 2024',
      category: 'Technology',
      image: '⚡'
    },
    {
      title: 'Annotation Quality: A Deep Dive',
      excerpt: 'Why annotation quality matters and how to maintain high standards across large teams.',
      author: 'Sarah Chen',
      date: 'Nov 15, 2024',
      category: 'Tutorial',
      image: '🎯'
    },
    {
      title: 'VisionForge Raises $50M Series B',
      excerpt: 'We\'re excited to announce our Series B funding to accelerate product development and expand our team.',
      author: 'VisionForge Team',
      date: 'Nov 1, 2024',
      category: 'Company',
      image: '💰'
    }
  ];

  return (
    <SimplePageLayout onNavigate={onNavigate} title="Blog">
      <div className="text-center mb-12">
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Insights, tutorials, and updates from the VisionForge team
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {posts.map((post, index) => (
          <article 
            key={index}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
          >
            <div className="bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 dark:from-violet-500/20 dark:to-fuchsia-500/20 p-12 flex items-center justify-center">
              <span className="text-6xl">{post.image}</span>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 rounded-full text-xs">
                  {post.category}
                </span>
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                  <Calendar size={14} />
                  <span>{post.date}</span>
                </div>
              </div>
              <h3 className="text-xl text-gray-900 dark:text-white mb-2">{post.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                  <User size={14} />
                  <span>{post.author}</span>
                </div>
                <button className="flex items-center gap-2 text-violet-600 dark:text-violet-400 hover:gap-3 transition-all">
                  Read More
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="flex justify-center">
        <button className="px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:border-violet-500 transition-colors text-gray-700 dark:text-gray-300">
          Load More Posts
        </button>
      </div>
    </SimplePageLayout>
  );
}