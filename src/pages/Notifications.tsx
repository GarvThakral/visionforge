import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  Bell, CheckCheck, Trash2, Settings, Filter, 
  Zap, AlertCircle, CheckCircle, Info, MessageSquare,
  GitBranch, Clock, X
} from 'lucide-react';

interface NotificationsProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error' | 'activity';
  title: string;
  message: string;
  time: string;
  read: boolean;
  category: 'training' | 'deployment' | 'team' | 'system' | 'account';
  action?: {
    label: string;
    onClick: () => void;
  };
}

export default function Notifications({ onNavigate, onLogout }: NotificationsProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'unread' | 'training' | 'deployment' | 'team' | 'system'>('all');
  
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      category: 'training',
      title: 'Model training completed',
      message: 'Your YOLOv8 model "Urban Detection V3" finished training with 94.2% mAP',
      time: '5 minutes ago',
      read: false,
      action: { label: 'View Results', onClick: () => onNavigate('train') }
    },
    {
      id: '2',
      type: 'warning',
      category: 'deployment',
      title: 'High API usage detected',
      message: 'Your deployment endpoint has reached 85% of monthly quota',
      time: '1 hour ago',
      read: false,
      action: { label: 'View Usage', onClick: () => onNavigate('deploy') }
    },
    {
      id: '3',
      type: 'info',
      category: 'team',
      title: 'New team member added',
      message: 'Sarah Chen joined your workspace as an annotator',
      time: '3 hours ago',
      read: false
    },
    {
      id: '4',
      type: 'activity',
      category: 'training',
      title: 'Dataset annotation progress',
      message: '2,450 images annotated in "Traffic Dataset 2024" (82% complete)',
      time: '5 hours ago',
      read: true,
      action: { label: 'Continue Annotating', onClick: () => onNavigate('annotator') }
    },
    {
      id: '5',
      type: 'success',
      category: 'deployment',
      title: 'Model deployed successfully',
      message: 'Vehicle Detection v2.1 is now live on production endpoint',
      time: '1 day ago',
      read: true,
      action: { label: 'View Deployment', onClick: () => onNavigate('deploy') }
    },
    {
      id: '6',
      type: 'error',
      category: 'system',
      title: 'Export failed',
      message: 'Failed to export dataset to COCO format. Please try again.',
      time: '1 day ago',
      read: true,
      action: { label: 'Retry Export', onClick: () => {} }
    },
    {
      id: '7',
      type: 'info',
      category: 'account',
      title: 'Billing cycle reminder',
      message: 'Your next billing date is December 15, 2024',
      time: '2 days ago',
      read: true,
      action: { label: 'View Billing', onClick: () => onNavigate('settings') }
    },
    {
      id: '8',
      type: 'activity',
      category: 'training',
      title: 'Training queued',
      message: 'Your model "Pedestrian Detector v3" is queued for training',
      time: '3 days ago',
      read: true
    }
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="text-green-500" size={20} />;
      case 'warning': return <AlertCircle className="text-yellow-500" size={20} />;
      case 'error': return <AlertCircle className="text-red-500" size={20} />;
      case 'info': return <Info className="text-blue-500" size={20} />;
      case 'activity': return <Zap className="text-violet-500" size={20} />;
      default: return <Bell className="text-gray-500" size={20} />;
    }
  };

  const getGradientColor = (type: string) => {
    switch (type) {
      case 'success': return 'from-green-500/10 to-emerald-500/10 border-green-500/20';
      case 'warning': return 'from-yellow-500/10 to-orange-500/10 border-yellow-500/20';
      case 'error': return 'from-red-500/10 to-pink-500/10 border-red-500/20';
      case 'info': return 'from-blue-500/10 to-cyan-500/10 border-blue-500/20';
      case 'activity': return 'from-violet-500/10 to-fuchsia-500/10 border-violet-500/20';
      default: return 'from-gray-500/10 to-gray-500/10 border-gray-500/20';
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'unread') return !n.read;
    return n.category === selectedFilter;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
      <Sidebar 
        currentPage="notifications" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl text-gray-900 dark:text-white mb-2">Notifications</h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <CheckCheck size={18} />
                    Mark all read
                  </button>
                )}
                {notifications.length > 0 && (
                  <button
                    onClick={clearAll}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Trash2 size={18} />
                    Clear all
                  </button>
                )}
              </div>
            </div>

            {/* Filter tabs */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-2 flex items-center gap-2 overflow-x-auto">
              {[
                { id: 'all', label: 'All', icon: Bell },
                { id: 'unread', label: 'Unread', icon: MessageSquare, count: unreadCount },
                { id: 'training', label: 'Training', icon: Zap },
                { id: 'deployment', label: 'Deployment', icon: GitBranch },
                { id: 'team', label: 'Team', icon: MessageSquare },
                { id: 'system', label: 'System', icon: Settings }
              ].map((filter) => {
                const Icon = filter.icon;
                return (
                  <button
                    key={filter.id}
                    onClick={() => setSelectedFilter(filter.id as any)}
                    className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 whitespace-nowrap ${
                      selectedFilter === filter.id
                        ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Icon size={16} />
                    {filter.label}
                    {filter.count !== undefined && filter.count > 0 && (
                      <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                        {filter.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Notifications list */}
            <div className="space-y-3">
              {filteredNotifications.length === 0 ? (
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-12 text-center">
                  <Bell className="mx-auto mb-4 text-gray-400 dark:text-gray-600" size={48} />
                  <h3 className="text-xl text-gray-900 dark:text-white mb-2">No notifications</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedFilter === 'unread' 
                      ? "You're all caught up! No unread notifications."
                      : `No ${selectedFilter === 'all' ? '' : selectedFilter} notifications to show.`}
                  </p>
                </div>
              ) : (
                filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`group relative bg-gradient-to-r ${getGradientColor(notification.type)} border rounded-xl p-5 transition-all duration-300 hover:shadow-lg ${
                      !notification.read ? 'ring-2 ring-violet-500/20' : ''
                    }`}
                  >
                    {/* Unread indicator */}
                    {!notification.read && (
                      <div className="absolute top-5 left-2 w-2 h-2 bg-violet-500 rounded-full animate-pulse"></div>
                    )}

                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className="flex-shrink-0 mt-1">
                        {getIcon(notification.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-1">
                          <h3 className="text-gray-900 dark:text-white font-medium">{notification.title}</h3>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500 dark:text-gray-500 text-sm flex items-center gap-1 whitespace-nowrap">
                              <Clock size={14} />
                              {notification.time}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{notification.message}</p>

                        <div className="flex items-center gap-2">
                          {notification.action && (
                            <button
                              onClick={notification.action.onClick}
                              className="px-3 py-1.5 bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm transition-colors"
                            >
                              {notification.action.label}
                            </button>
                          )}
                          
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="px-3 py-1.5 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm transition-colors"
                            >
                              Mark as read
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Delete button */}
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="flex-shrink-0 p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}