import { Twitter, Github, Linkedin, Mail } from 'lucide-react';
import Logo from '../Logo';

interface FooterProps {
  onNavigate?: (page: any) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              The modern platform for computer vision development. Build, train, and deploy AI models faster.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-gray-900 dark:text-white mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate?.('features')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('pricing')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('use-cases')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Use Cases
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('documentation')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Documentation
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-gray-900 dark:text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate?.('about')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('blog')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Blog
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('careers')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Careers
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('contact')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-gray-900 dark:text-white mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => onNavigate?.('privacy')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Privacy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('terms')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Terms
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate?.('security')}
                  className="text-gray-600 dark:text-gray-400 hover:text-violet-400 dark:hover:text-violet-400 transition-colors"
                >
                  Security
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 mb-8">
          <div className="max-w-md">
            <h4 className="text-gray-900 dark:text-white mb-2">Stay Updated</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Get the latest updates on new features and releases.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 text-gray-900 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-gray-500 dark:text-gray-500 text-sm">
          <p>&copy; 2025 VisionForge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}