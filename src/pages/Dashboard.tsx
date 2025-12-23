import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { TrendingUp, Database, Cpu, Users, ArrowRight, Clock, FolderOpen, Zap, Shield, TrendingDown, Activity, Sparkles } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export default function Dashboard({ onNavigate, onLogout }: DashboardProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const stats = [
    {
      icon: FolderOpen,
      label: 'Active Projects',
      value: '12',
      change: '+3',
      changePercent: 25,
      trend: 'up',
      subtext: 'this month',
      gradient: 'from-violet-600 to-violet-700',
      sparkleColor: '#8B5CF6',
      miniChartData: [
        { value: 7 },
        { value: 8 },
        { value: 9 },
        { value: 8 },
        { value: 10 },
        { value: 11 },
        { value: 12 }
      ]
    },
    {
      icon: Database,
      label: 'Total Images',
      value: '45.2K',
      change: '+5.4K',
      changePercent: 12,
      trend: 'up',
      subtext: 'from last month',
      gradient: 'from-fuchsia-600 to-fuchsia-700',
      sparkleColor: '#D946EF',
      miniChartData: [
        { value: 35000 },
        { value: 37000 },
        { value: 38500 },
        { value: 40000 },
        { value: 41500 },
        { value: 43000 },
        { value: 45200 }
      ]
    },
    {
      icon: Cpu,
      label: 'Models Trained',
      value: '28',
      change: '+5',
      changePercent: 22,
      trend: 'up',
      subtext: 'in progress',
      gradient: 'from-purple-600 to-purple-700',
      sparkleColor: '#A855F7',
      miniChartData: [
        { value: 18 },
        { value: 20 },
        { value: 22 },
        { value: 24 },
        { value: 25 },
        { value: 27 },
        { value: 28 }
      ]
    },
    {
      icon: Users,
      label: 'Team Members',
      value: '8',
      change: '+2',
      changePercent: 33,
      trend: 'up',
      subtext: 'pending invites',
      gradient: 'from-pink-600 to-pink-700',
      sparkleColor: '#EC4899',
      miniChartData: [
        { value: 6 },
        { value: 6 },
        { value: 7 },
        { value: 7 },
        { value: 7 },
        { value: 8 },
        { value: 8 }
      ]
    }
  ];

  const recentProjects = [
    {
      id: 1,
      name: 'Autonomous Vehicle Detection',
      type: 'Object Detection',
      images: 5420,
      accuracy: 94.2,
      lastModified: '2 hours ago',
      status: 'training',
      progress: 67
    },
    {
      id: 2,
      name: 'Medical X-Ray Analysis',
      type: 'Classification',
      images: 8930,
      accuracy: 97.8,
      lastModified: '5 hours ago',
      status: 'deployed',
      progress: 100
    },
    {
      id: 3,
      name: 'Retail Product Recognition',
      type: 'Instance Segmentation',
      images: 12500,
      accuracy: 89.5,
      lastModified: '1 day ago',
      status: 'annotating',
      progress: 43
    },
    {
      id: 4,
      name: 'Defect Detection Pipeline',
      type: 'Object Detection',
      images: 3200,
      accuracy: 91.3,
      lastModified: '2 days ago',
      status: 'ready',
      progress: 100
    }
  ];

  const activities = [
    {
      user: 'Sarah Chen',
      action: 'completed training on',
      target: 'Vehicle Detection v2.1',
      time: '10 minutes ago',
      avatar: '👩‍💻',
      type: 'success'
    },
    {
      user: 'Michael Roberts',
      action: 'deployed model',
      target: 'X-Ray Classifier',
      time: '1 hour ago',
      avatar: '👨‍⚕️',
      type: 'deploy'
    },
    {
      user: 'Emily Zhang',
      action: 'uploaded 500 images to',
      target: 'Product Recognition',
      time: '3 hours ago',
      avatar: '👩‍🔬',
      type: 'upload'
    },
    {
      user: 'David Kim',
      action: 'created new project',
      target: 'Face Recognition System',
      time: '5 hours ago',
      avatar: '👨‍💼',
      type: 'create'
    },
    {
      user: 'Anna Wilson',
      action: 'annotated 150 images in',
      target: 'Defect Detection',
      time: '1 day ago',
      avatar: '👩‍🎨',
      type: 'annotate'
    }
  ];

  const trainingData = [
    { name: 'Mon', models: 4, success: 3 },
    { name: 'Tue', models: 3, success: 3 },
    { name: 'Wed', models: 6, success: 5 },
    { name: 'Thu', models: 5, success: 4 },
    { name: 'Fri', models: 8, success: 7 },
    { name: 'Sat', models: 4, success: 4 },
    { name: 'Sun', models: 2, success: 2 }
  ];

  const accuracyData = [
    { epoch: 1, accuracy: 65, validation: 62 },
    { epoch: 2, accuracy: 72, validation: 69 },
    { epoch: 3, accuracy: 78, validation: 75 },
    { epoch: 4, accuracy: 84, validation: 81 },
    { epoch: 5, accuracy: 88, validation: 85 },
    { epoch: 6, accuracy: 91, validation: 88 },
    { epoch: 7, accuracy: 93, validation: 91 }
  ];

  const modelDistribution = [
    { name: 'Detection', value: 45, color: '#8B5CF6' },
    { name: 'Classification', value: 30, color: '#D946EF' },
    { name: 'Segmentation', value: 25, color: '#EC4899' }
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'training':
        return {
          bg: 'bg-yellow-600/10',
          text: 'text-yellow-400',
          border: 'border-yellow-600/20',
          icon: Activity
        };
      case 'deployed':
        return {
          bg: 'bg-green-600/10',
          text: 'text-green-400',
          border: 'border-green-600/20',
          icon: Zap
        };
      case 'annotating':
        return {
          bg: 'bg-blue-600/10',
          text: 'text-blue-400',
          border: 'border-blue-600/20',
          icon: Database
        };
      case 'ready':
        return {
          bg: 'bg-purple-600/10',
          text: 'text-purple-400',
          border: 'border-purple-600/20',
          icon: Shield
        };
      default:
        return {
          bg: 'bg-gray-600/10',
          text: 'text-gray-400',
          border: 'border-gray-600/20',
          icon: Activity
        };
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentPage="dashboard" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950">
          <div className="p-8 max-w-[1800px] mx-auto">
            {/* Welcome Banner */}
            <div className="relative bg-gradient-to-br from-violet-100 to-fuchsia-100 dark:from-violet-600/20 dark:via-fuchsia-600/20 dark:to-purple-600/20 border border-violet-200 dark:border-violet-500/20 rounded-2xl p-8 mb-8 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-200/50 to-transparent dark:from-violet-600/10 dark:to-transparent"></div>
              <div className="relative">
                <h1 className="text-4xl text-gray-900 dark:text-white mb-3">Welcome back, John! 👋</h1>
                <p className="text-gray-700 dark:text-gray-300 text-lg">You have <span className="text-violet-600 dark:text-violet-400">3 models</span> currently training and <span className="text-fuchsia-600 dark:text-fuchsia-400">5 ready</span> for deployment.</p>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-violet-200 to-fuchsia-200 dark:from-violet-600/30 dark:to-fuchsia-600/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={index} 
                    className="group relative bg-white dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-800 hover:border-violet-500/50 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-violet-500/20 hover:-translate-y-1"
                  >
                    {/* Gradient Glow Background */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
                      style={{
                        background: `radial-gradient(circle at 50% 0%, ${stat.sparkleColor}20, transparent 70%)`
                      }}
                    />
                    
                    {/* Sparkle Effect */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">
                      <Sparkles className="text-violet-400" size={20} />
                    </div>

                    <div className="relative p-6">
                      {/* Top Section: Icon and Percentage */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="relative">
                          {/* Pulsing background ring */}
                          <div 
                            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 animate-pulse"
                            style={{
                              background: `radial-gradient(circle, ${stat.sparkleColor}40, transparent 70%)`,
                              transform: 'scale(1.4)'
                            }}
                          />
                          <div 
                            className={`relative w-16 h-16 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}
                            style={{
                              boxShadow: `0 10px 25px -5px ${stat.sparkleColor}40`
                            }}
                          >
                            <Icon className="text-white" size={28} />
                          </div>
                        </div>
                        
                        {stat.trend === 'up' && (
                          <div className="flex flex-col items-end gap-1">
                            <div className="flex items-center gap-1 px-2.5 py-1.5 bg-green-500/10 border border-green-500/20 rounded-lg">
                              <TrendingUp className="text-green-400" size={16} />
                              <span className="text-green-400 text-sm font-medium">+{stat.changePercent}%</span>
                            </div>
                            <span className="text-xs text-gray-500">vs last week</span>
                          </div>
                        )}
                      </div>

                      {/* Value and Label */}
                      <div className="mb-4">
                        <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">{stat.value}</div>
                        <div className="text-gray-600 dark:text-gray-400 text-sm font-medium">{stat.label}</div>
                      </div>

                      {/* Change Info */}
                      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200 dark:border-gray-800">
                        <div className={`flex items-center gap-1.5 text-sm ${stat.trend === 'up' ? 'text-green-500 dark:text-green-400' : 'text-gray-500'}`}>
                          <span className="font-semibold">{stat.change}</span>
                        </div>
                        <span className="text-gray-400 dark:text-gray-600">•</span>
                        <span className="text-sm text-gray-500 dark:text-gray-500">{stat.subtext}</span>
                      </div>

                      {/* Mini Sparkline Chart */}
                      <div className="h-12 -mx-2">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={stat.miniChartData}>
                            <defs>
                              <linearGradient id={`miniGradient${index}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={stat.sparkleColor} stopOpacity={0.4}/>
                                <stop offset="100%" stopColor={stat.sparkleColor} stopOpacity={0.05}/>
                              </linearGradient>
                            </defs>
                            <Line 
                              type="monotone" 
                              dataKey="value" 
                              stroke={stat.sparkleColor}
                              strokeWidth={2.5}
                              fill={`url(#miniGradient${index})`}
                              dot={false}
                              animationDuration={1000}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Hover Indicator */}
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-violet-500/0 to-transparent group-hover:via-violet-500/100 transition-all duration-500" />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid xl:grid-cols-3 gap-8 mb-8">
              {/* Recent Projects */}
              <div className="xl:col-span-2 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl text-white">Recent Projects</h2>
                  <button 
                    onClick={() => onNavigate('projects')}
                    className="text-violet-400 hover:text-violet-300 text-sm flex items-center gap-2 group transition-colors"
                  >
                    View All
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="space-y-4">
                  {recentProjects.map((project) => {
                    const statusConfig = getStatusConfig(project.status);
                    const StatusIcon = statusConfig.icon;
                    
                    return (
                      <div 
                        key={project.id}
                        className="group bg-gray-800/50 border border-gray-700 hover:border-violet-500/50 rounded-xl p-5 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-violet-500/5"
                        onClick={() => onNavigate('projects')}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="text-white text-lg mb-2 group-hover:text-violet-400 transition-colors">{project.name}</h3>
                            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400 mb-3">
                              <span className="flex items-center gap-1.5">
                                <Database size={14} />
                                {project.type}
                              </span>
                              <span>•</span>
                              <span>{project.images.toLocaleString()} images</span>
                              <span>•</span>
                              <span className="text-violet-400">{project.accuracy}% accuracy</span>
                            </div>
                            
                            {/* Progress Bar */}
                            <div className="mb-3">
                              <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                                <span>Progress</span>
                                <span>{project.progress}%</span>
                              </div>
                              <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full transition-all duration-500"
                                  style={{ width: `${project.progress}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="ml-4 flex flex-col items-end gap-3">
                            <span className={`px-3 py-1.5 border rounded-lg text-xs flex items-center gap-1.5 ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
                              <StatusIcon size={12} />
                              {project.status}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm pt-3 border-t border-gray-700">
                          <span className="text-gray-500 flex items-center gap-1.5">
                            <Clock size={14} />
                            Updated {project.lastModified}
                          </span>
                          <ArrowRight size={16} className="text-gray-600 group-hover:text-violet-400 group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Activity Feed */}
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <h2 className="text-2xl text-white mb-6">Recent Activity</h2>
                
                <div className="space-y-4">
                  {activities.map((activity, index) => (
                    <div key={index} className="flex gap-3 group">
                      <div className="text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110">{activity.avatar}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-300 leading-relaxed">
                          <span className="text-white">{activity.user}</span>
                          {' '}{activity.action}{' '}
                          <span className="text-violet-400">{activity.target}</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                          <Clock size={10} />
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid xl:grid-cols-3 gap-8 mb-8">
              {/* Training Activity */}
              <div className="xl:col-span-2 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl text-white">Training Activity</h2>
                  <span className="text-sm text-gray-400">Last 7 days</span>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={trainingData}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                        <stop offset="100%" stopColor="#D946EF" stopOpacity={0.3}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.3} />
                    <XAxis dataKey="name" stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                    <YAxis stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151', 
                        borderRadius: '12px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
                      }}
                      labelStyle={{ color: '#F3F4F6' }}
                    />
                    <Bar dataKey="models" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Model Distribution */}
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <h2 className="text-2xl text-white mb-6">Model Types</h2>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={modelDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {modelDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151', 
                        borderRadius: '12px' 
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-3 mt-4">
                  {modelDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="text-gray-300 text-sm">{item.name}</span>
                      </div>
                      <span className="text-white">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Model Accuracy Trend - Full Width */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl text-white">Model Accuracy Trend</h2>
                <span className="text-sm text-gray-400">Training vs Validation</span>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={accuracyData}>
                  <defs>
                    <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorValidation" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D946EF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#D946EF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.3} />
                  <XAxis dataKey="epoch" stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                  <YAxis stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151', 
                      borderRadius: '12px',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
                    }}
                    labelStyle={{ color: '#F3F4F6' }}
                  />
                  <Area type="monotone" dataKey="accuracy" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorAccuracy)" />
                  <Area type="monotone" dataKey="validation" stroke="#D946EF" strokeWidth={3} fillOpacity={1} fill="url(#colorValidation)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
              <h2 className="text-2xl text-white mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button 
                  onClick={() => onNavigate('projects')}
                  className="group p-6 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-violet-500/50 rounded-xl transition-all duration-300 text-left hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/10"
                >
                  <FolderOpen className="text-violet-400 mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <div className="text-white mb-1">New Project</div>
                  <div className="text-gray-400 text-sm">Create a new project</div>
                </button>
                <button 
                  onClick={() => onNavigate('annotator')}
                  className="group p-6 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-fuchsia-500/50 rounded-xl transition-all duration-300 text-left hover:-translate-y-1 hover:shadow-lg hover:shadow-fuchsia-500/10"
                >
                  <Database className="text-fuchsia-400 mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <div className="text-white mb-1">Annotate</div>
                  <div className="text-gray-400 text-sm">Start annotating images</div>
                </button>
                <button 
                  onClick={() => onNavigate('train')}
                  className="group p-6 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-purple-500/50 rounded-xl transition-all duration-300 text-left hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/10"
                >
                  <Cpu className="text-purple-400 mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <div className="text-white mb-1">Train Model</div>
                  <div className="text-gray-400 text-sm">Start a training job</div>
                </button>
                <button 
                  onClick={() => onNavigate('universe')}
                  className="group p-6 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-pink-500/50 rounded-xl transition-all duration-300 text-left hover:-translate-y-1 hover:shadow-lg hover:shadow-pink-500/10"
                >
                  <TrendingUp className="text-pink-400 mb-3 group-hover:scale-110 transition-transform" size={28} />
                  <div className="text-white mb-1">Explore</div>
                  <div className="text-gray-400 text-sm">Browse public datasets</div>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}