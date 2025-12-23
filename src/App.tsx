import { useState } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Annotator from './pages/Annotator';
import DatasetManagement from './pages/DatasetManagement';
import Train from './pages/Train';
import Deploy from './pages/Deploy';
import Workflows from './pages/Workflows';
import Universe from './pages/Universe';
import Settings from './pages/Settings';
import Pricing from './pages/Pricing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Notifications from './pages/Notifications';
import HelpDocs from './pages/HelpDocs';
import UserProfile from './pages/UserProfile';
import Features from './pages/Features';
import UseCases from './pages/UseCases';
import Documentation from './pages/Documentation';
import About from './pages/About';
import Blog from './pages/Blog';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Security from './pages/Security';

type Page = 
  | 'landing' 
  | 'login' 
  | 'signup' 
  | 'dashboard' 
  | 'projects' 
  | 'annotator' 
  | 'dataset' 
  | 'train' 
  | 'deploy' 
  | 'workflows' 
  | 'universe' 
  | 'settings' 
  | 'pricing'
  | 'notifications'
  | 'help'
  | 'profile'
  | 'features'
  | 'use-cases'
  | 'documentation'
  | 'about'
  | 'blog'
  | 'careers'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'security';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { theme } = useTheme();

  const handleNavigation = (page: Page) => {
    setCurrentPage(page);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('landing');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigation} />;
      case 'login':
        return <Login onNavigate={handleNavigation} onLogin={handleLogin} />;
      case 'signup':
        return <Signup onNavigate={handleNavigation} />;
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'projects':
        return <Projects onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'annotator':
        return <Annotator onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'dataset':
        return <DatasetManagement onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'train':
        return <Train onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'deploy':
        return <Deploy onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'workflows':
        return <Workflows onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'universe':
        return <Universe onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'settings':
        return <Settings onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'pricing':
        return <Pricing onNavigate={handleNavigation} />;
      case 'notifications':
        return <Notifications onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'help':
        return <HelpDocs onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'profile':
        return <UserProfile onNavigate={handleNavigation} onLogout={handleLogout} />;
      case 'features':
        return <Features onNavigate={handleNavigation} />;
      case 'use-cases':
        return <UseCases onNavigate={handleNavigation} />;
      case 'documentation':
        return <Documentation onNavigate={handleNavigation} />;
      case 'about':
        return <About onNavigate={handleNavigation} />;
      case 'blog':
        return <Blog onNavigate={handleNavigation} />;
      case 'careers':
        return <Careers onNavigate={handleNavigation} />;
      case 'contact':
        return <Contact onNavigate={handleNavigation} />;
      case 'privacy':
        return <Privacy onNavigate={handleNavigation} />;
      case 'terms':
        return <Terms onNavigate={handleNavigation} />;
      case 'security':
        return <Security onNavigate={handleNavigation} />;
      default:
        return <LandingPage onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-950 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {renderPage()}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}