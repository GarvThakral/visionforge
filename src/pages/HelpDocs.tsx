import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  Search, BookOpen, Video, Code, MessageCircle, ExternalLink,
  ChevronRight, Zap, Database, Box, GitBranch, Settings,
  FileText, HelpCircle, Book, Sparkles, ArrowRight, Play
} from 'lucide-react';

interface HelpDocsProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export default function HelpDocs({ onNavigate, onLogout }: HelpDocsProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    {
      id: 'getting-started',
      name: 'Getting Started',
      icon: Sparkles,
      color: 'violet',
      description: 'Learn the basics of VisionForge',
      articles: [
        { title: 'Quick Start Guide', time: '5 min read', popular: true },
        { title: 'Creating Your First Project', time: '10 min read', popular: true },
        { title: 'Understanding the Dashboard', time: '7 min read', popular: false },
        { title: 'Uploading Your Dataset', time: '5 min read', popular: false }
      ]
    },
    {
      id: 'annotation',
      name: 'Annotation Tools',
      icon: Box,
      color: 'blue',
      description: 'Master our annotation interface',
      articles: [
        { title: 'Annotation Basics', time: '8 min read', popular: true },
        { title: 'Keyboard Shortcuts', time: '3 min read', popular: true },
        { title: 'Advanced Polygon Tools', time: '12 min read', popular: false },
        { title: 'Class Management', time: '6 min read', popular: false },
        { title: 'Collaborative Annotation', time: '10 min read', popular: false }
      ]
    },
    {
      id: 'datasets',
      name: 'Dataset Management',
      icon: Database,
      color: 'green',
      description: 'Organize and manage your data',
      articles: [
        { title: 'Dataset Formats', time: '10 min read', popular: true },
        { title: 'Data Augmentation', time: '15 min read', popular: true },
        { title: 'Version Control', time: '8 min read', popular: false },
        { title: 'Export Options', time: '7 min read', popular: false },
        { title: 'Dataset Versioning', time: '12 min read', popular: false }
      ]
    },
    {
      id: 'training',
      name: 'Model Training',
      icon: Zap,
      color: 'yellow',
      description: 'Train custom computer vision models',
      articles: [
        { title: 'Training Your First Model', time: '20 min read', popular: true },
        { title: 'Hyperparameter Tuning', time: '25 min read', popular: true },
        { title: 'Transfer Learning', time: '18 min read', popular: false },
        { title: 'Model Architectures', time: '30 min read', popular: false },
        { title: 'Training Optimization', time: '22 min read', popular: false }
      ]
    },
    {
      id: 'deployment',
      name: 'Deployment',
      icon: GitBranch,
      color: 'purple',
      description: 'Deploy models to production',
      articles: [
        { title: 'Deployment Options', time: '15 min read', popular: true },
        { title: 'REST API Guide', time: '20 min read', popular: true },
        { title: 'Edge Deployment', time: '25 min read', popular: false },
        { title: 'Monitoring & Metrics', time: '12 min read', popular: false },
        { title: 'Scaling Best Practices', time: '18 min read', popular: false }
      ]
    },
    {
      id: 'api',
      name: 'API Reference',
      icon: Code,
      color: 'pink',
      description: 'Integrate with our API',
      articles: [
        { title: 'API Authentication', time: '10 min read', popular: true },
        { title: 'Python SDK', time: '15 min read', popular: true },
        { title: 'JavaScript SDK', time: '15 min read', popular: false },
        { title: 'Webhooks', time: '12 min read', popular: false },
        { title: 'Rate Limits', time: '5 min read', popular: false }
      ]
    }
  ];

  const quickLinks = [
    { 
      title: 'Video Tutorials', 
      icon: Video, 
      description: 'Watch step-by-step guides',
      count: '24 videos',
      color: 'from-red-500 to-pink-500'
    },
    { 
      title: 'Code Examples', 
      icon: Code, 
      description: 'Ready-to-use code snippets',
      count: '50+ examples',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      title: 'Community Forum', 
      icon: MessageCircle, 
      description: 'Get help from the community',
      count: '1.2k members',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      title: 'API Docs', 
      icon: FileText, 
      description: 'Complete API reference',
      count: 'v2.0',
      color: 'from-violet-500 to-fuchsia-500'
    }
  ];

  const popularArticles = [
    { title: 'Quick Start Guide', category: 'Getting Started', views: '12.5k' },
    { title: 'Training Your First Model', category: 'Model Training', views: '8.2k' },
    { title: 'Annotation Basics', category: 'Annotation Tools', views: '7.8k' },
    { title: 'REST API Guide', category: 'Deployment', views: '6.4k' },
    { title: 'Dataset Formats', category: 'Dataset Management', views: '5.9k' }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      violet: 'from-violet-500 to-purple-500',
      blue: 'from-blue-500 to-cyan-500',
      green: 'from-green-500 to-emerald-500',
      yellow: 'from-yellow-500 to-orange-500',
      purple: 'from-purple-500 to-fuchsia-500',
      pink: 'from-pink-500 to-rose-500'
    };
    return colors[color] || colors.violet;
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
      <Sidebar 
        currentPage="help" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6 space-y-8">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 border border-violet-500/20 rounded-2xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center">
                    <BookOpen className="text-white" size={24} />
                  </div>
                  <h1 className="text-3xl text-gray-900 dark:text-white">Help &amp; Documentation</h1>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-lg mb-6">
                  Everything you need to build, train, and deploy computer vision models
                </p>

                {/* Search bar */}
                <div className="relative max-w-2xl">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search documentation..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-300 dark:border-gray-700 rounded-xl pl-12 pr-4 py-4 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-violet-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.title}
                    className="group bg-gray-900 border border-gray-800 hover:border-gray-700 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/10 text-left"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${link.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-white font-medium mb-1 group-hover:text-violet-400 transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-2">{link.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-xs">{link.count}</span>
                      <ExternalLink className="text-gray-600 group-hover:text-violet-400 transition-colors" size={16} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Categories */}
              <div className="lg:col-span-2 space-y-4">
                <h2 className="text-2xl text-white mb-4">Documentation</h2>
                
                {categories.map((category) => {
                  const Icon = category.icon;
                  const isExpanded = selectedCategory === category.id;
                  
                  return (
                    <div
                      key={category.id}
                      className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => setSelectedCategory(isExpanded ? null : category.id)}
                        className="w-full p-6 flex items-center justify-between hover:bg-gray-800/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 bg-gradient-to-br ${getColorClasses(category.color)} rounded-xl flex items-center justify-center`}>
                            <Icon className="text-white" size={24} />
                          </div>
                          <div className="text-left">
                            <h3 className="text-white font-medium mb-1">{category.name}</h3>
                            <p className="text-gray-400 text-sm">{category.description}</p>
                          </div>
                        </div>
                        <ChevronRight 
                          className={`text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} 
                          size={20} 
                        />
                      </button>

                      {isExpanded && (
                        <div className="border-t border-gray-800 p-4 bg-gray-800/30">
                          <div className="space-y-2">
                            {category.articles.map((article, idx) => (
                              <button
                                key={idx}
                                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-800 transition-colors group"
                              >
                                <div className="flex items-center gap-3">
                                  <FileText className="text-gray-500 group-hover:text-violet-400 transition-colors" size={18} />
                                  <div className="text-left">
                                    <div className="flex items-center gap-2">
                                      <span className="text-white text-sm group-hover:text-violet-400 transition-colors">
                                        {article.title}
                                      </span>
                                      {article.popular && (
                                        <span className="px-2 py-0.5 bg-violet-500/20 text-violet-400 text-xs rounded-full">
                                          Popular
                                        </span>
                                      )}
                                    </div>
                                    <span className="text-gray-500 text-xs">{article.time}</span>
                                  </div>
                                </div>
                                <ArrowRight className="text-gray-600 group-hover:text-violet-400 transition-colors" size={16} />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Popular Articles */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                    <Sparkles className="text-violet-400" size={18} />
                    Popular Articles
                  </h3>
                  <div className="space-y-3">
                    {popularArticles.map((article, idx) => (
                      <button
                        key={idx}
                        className="w-full text-left p-3 rounded-lg hover:bg-gray-800 transition-colors group"
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="text-white text-sm group-hover:text-violet-400 transition-colors line-clamp-2">
                            {article.title}
                          </span>
                          <span className="text-gray-500 text-xs whitespace-nowrap">{article.views}</span>
                        </div>
                        <span className="text-gray-500 text-xs">{article.category}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Need More Help */}
                <div className="bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 border border-violet-500/20 rounded-xl p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center mb-4">
                    <HelpCircle className="text-white" size={24} />
                  </div>
                  <h3 className="text-white font-medium mb-2">Need More Help?</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Can't find what you're looking for? Our support team is here to help.
                  </p>
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20">
                    <MessageCircle size={18} />
                    Contact Support
                  </button>
                </div>

                {/* Video Tutorial CTA */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center mb-4">
                    <Play className="text-white" size={24} />
                  </div>
                  <h3 className="text-white font-medium mb-2">Video Tutorials</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Learn VisionForge with our comprehensive video series
                  </p>
                  <button className="w-full px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2">
                    Watch Now
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}