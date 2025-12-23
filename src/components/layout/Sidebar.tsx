import { 
  LayoutDashboard, 
  FolderOpen, 
  Tag, 
  Database, 
  Cpu, 
  Rocket, 
  GitBranch, 
  Globe, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Logo from '../Logo';

type Page = 'dashboard' | 'projects' | 'annotator' | 'dataset' | 'train' | 'deploy' | 'workflows' | 'universe' | 'settings';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({ currentPage, onNavigate, isCollapsed, onToggleCollapse }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard' as Page, icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'projects' as Page, icon: FolderOpen, label: 'Projects' },
    { id: 'annotator' as Page, icon: Tag, label: 'Annotator' },
    { id: 'dataset' as Page, icon: Database, label: 'Datasets' },
    { id: 'train' as Page, icon: Cpu, label: 'Train' },
    { id: 'deploy' as Page, icon: Rocket, label: 'Deploy' },
    { id: 'workflows' as Page, icon: GitBranch, label: 'Workflows' },
    { id: 'universe' as Page, icon: Globe, label: 'Universe' },
  ];

  return (
    <div 
      className={`bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen flex flex-col transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800">
        {!isCollapsed && <Logo />}
        {isCollapsed && <Logo variant="icon-only" size="sm" />}
        <button
          onClick={onToggleCollapse}
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <div className="space-y-1 px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800/50'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon size={20} />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Settings at bottom */}
      <div className="p-2 border-t border-gray-200 dark:border-gray-800">
        <button
          onClick={() => onNavigate('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
            currentPage === 'settings'
              ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800/50'
          }`}
          title={isCollapsed ? 'Settings' : undefined}
        >
          <Settings size={20} />
          {!isCollapsed && <span>Settings</span>}
        </button>
      </div>
    </div>
  );
}