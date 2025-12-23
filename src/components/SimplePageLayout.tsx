import { ArrowLeft } from 'lucide-react';
import Footer from './layout/Footer';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';

interface SimplePageLayoutProps {
  onNavigate: (page: any) => void;
  title: string;
  children: React.ReactNode;
}

export default function SimplePageLayout({ onNavigate, title, children }: SimplePageLayoutProps) {
  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Back</span>
            </button>
            <div className="h-6 w-px bg-gray-300 dark:bg-gray-700" />
            <button 
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-2"
            >
              <Logo />
            </button>
          </div>
          
          <div className="flex items-center gap-3">
            <ThemeToggle />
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

      {/* Hero */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 dark:bg-violet-600/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/10 dark:bg-fuchsia-600/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl text-gray-900 dark:text-white mb-6">
            {title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 pb-16">
        {children}
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}