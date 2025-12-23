import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  User, Mail, MapPin, Calendar, Award, Target, TrendingUp,
  Camera, Edit2, Save, X, Shield, Zap, Database, Box,
  GitBranch, Clock, CheckCircle, Star
} from 'lucide-react';

interface UserProfileProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export default function UserProfile({ onNavigate, onLogout }: UserProfileProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Alex Johnson',
    email: 'alex.johnson@visionforge.ai',
    role: 'Senior ML Engineer',
    company: 'TechVision Inc.',
    location: 'San Francisco, CA',
    bio: 'Passionate about building intelligent computer vision systems. Specializing in object detection and image segmentation for autonomous vehicles.',
    joined: 'January 2024',
    avatar: '👨‍💻'
  });

  const stats = [
    { 
      label: 'Projects', 
      value: '24', 
      change: '+3 this month',
      icon: Box,
      color: 'violet'
    },
    { 
      label: 'Models Trained', 
      value: '156', 
      change: '+12 this month',
      icon: Zap,
      color: 'blue'
    },
    { 
      label: 'Datasets', 
      value: '45', 
      change: '+5 this month',
      icon: Database,
      color: 'green'
    },
    { 
      label: 'Deployments', 
      value: '32', 
      change: '+8 this month',
      icon: GitBranch,
      color: 'purple'
    }
  ];

  const achievements = [
    { 
      title: 'Early Adopter', 
      description: 'Joined in the first month',
      icon: '🚀',
      date: 'Jan 2024',
      rarity: 'Legendary'
    },
    { 
      title: 'Model Master', 
      description: 'Trained 100+ models',
      icon: '⚡',
      date: 'Mar 2024',
      rarity: 'Epic'
    },
    { 
      title: 'Annotation Expert', 
      description: 'Annotated 50,000+ images',
      icon: '🎯',
      date: 'Apr 2024',
      rarity: 'Rare'
    },
    { 
      title: 'Team Player', 
      description: 'Collaborated on 20+ projects',
      icon: '🤝',
      date: 'May 2024',
      rarity: 'Common'
    }
  ];

  const recentActivity = [
    { 
      action: 'Deployed model', 
      target: 'Vehicle Detection v3.2',
      time: '2 hours ago',
      icon: GitBranch,
      color: 'text-green-400'
    },
    { 
      action: 'Completed training', 
      target: 'Pedestrian Detector v2',
      time: '5 hours ago',
      icon: Zap,
      color: 'text-violet-400'
    },
    { 
      action: 'Uploaded dataset', 
      target: 'Urban Traffic 2024',
      time: '1 day ago',
      icon: Database,
      color: 'text-blue-400'
    },
    { 
      action: 'Created project', 
      target: 'Autonomous Navigation',
      time: '2 days ago',
      icon: Box,
      color: 'text-purple-400'
    }
  ];

  const skills = [
    { name: 'Object Detection', level: 95, projects: 18 },
    { name: 'Image Segmentation', level: 88, projects: 12 },
    { name: 'Model Optimization', level: 82, projects: 15 },
    { name: 'Data Augmentation', level: 90, projects: 20 },
    { name: 'Edge Deployment', level: 75, projects: 8 }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string, text: string, gradient: string }> = {
      violet: { 
        bg: 'bg-violet-500/10', 
        text: 'text-violet-400', 
        gradient: 'from-violet-500 to-purple-500' 
      },
      blue: { 
        bg: 'bg-blue-500/10', 
        text: 'text-blue-400', 
        gradient: 'from-blue-500 to-cyan-500' 
      },
      green: { 
        bg: 'bg-green-500/10', 
        text: 'text-green-400', 
        gradient: 'from-green-500 to-emerald-500' 
      },
      purple: { 
        bg: 'bg-purple-500/10', 
        text: 'text-purple-400', 
        gradient: 'from-purple-500 to-fuchsia-500' 
      }
    };
    return colors[color] || colors.violet;
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Legendary': return 'from-yellow-500 to-orange-500';
      case 'Epic': return 'from-purple-500 to-pink-500';
      case 'Rare': return 'from-blue-500 to-cyan-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <Sidebar 
        currentPage="profile" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6 space-y-6">
            {/* Profile Header */}
            <div className="relative bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 border border-violet-500/20 rounded-2xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 flex items-start gap-6">
                {/* Avatar */}
                <div className="relative group">
                  <div className="w-32 h-32 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center text-6xl shadow-2xl shadow-violet-500/30">
                    {profile.avatar}
                  </div>
                  <button className="absolute bottom-2 right-2 w-8 h-8 bg-gray-900 border border-gray-700 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="text-gray-400" size={16} />
                  </button>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-3xl text-white mb-2">{profile.name}</h1>
                      <p className="text-violet-400 mb-1">{profile.role}</p>
                      <p className="text-gray-400">{profile.company}</p>
                    </div>
                    
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                        isEditing
                          ? 'bg-gray-800 hover:bg-gray-700 text-white'
                          : 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white shadow-lg shadow-violet-500/20'
                      }`}
                    >
                      {isEditing ? (
                        <>
                          <X size={18} />
                          Cancel
                        </>
                      ) : (
                        <>
                          <Edit2 size={18} />
                          Edit Profile
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Mail size={16} />
                      <span className="text-sm">{profile.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin size={16} />
                      <span className="text-sm">{profile.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar size={16} />
                      <span className="text-sm">Joined {profile.joined}</span>
                    </div>
                  </div>

                  <p className="text-gray-300 max-w-3xl">{profile.bio}</p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                const colors = getColorClasses(stat.color);
                
                return (
                  <div
                    key={stat.label}
                    className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-all duration-300 group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className={colors.text} size={24} />
                      </div>
                      <TrendingUp className="text-green-500" size={18} />
                    </div>
                    <div className="text-3xl text-white font-semibold mb-1">{stat.value}</div>
                    <div className="text-gray-400 text-sm mb-2">{stat.label}</div>
                    <div className="text-green-400 text-xs">{stat.change}</div>
                  </div>
                );
              })}
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Skills */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <h2 className="text-xl text-white mb-6 flex items-center gap-2">
                    <Target className="text-violet-400" size={20} />
                    Skills & Expertise
                  </h2>
                  <div className="space-y-4">
                    {skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white">{skill.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-400 text-sm">{skill.projects} projects</span>
                            <span className="text-violet-400 font-semibold">{skill.level}%</span>
                          </div>
                        </div>
                        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full transition-all duration-1000"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <h2 className="text-xl text-white mb-6 flex items-center gap-2">
                    <Clock className="text-violet-400" size={20} />
                    Recent Activity
                  </h2>
                  <div className="space-y-4">
                    {recentActivity.map((activity, idx) => {
                      const Icon = activity.icon;
                      return (
                        <div
                          key={idx}
                          className="flex items-start gap-4 p-4 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors"
                        >
                          <div className={`w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <Icon className={activity.color} size={20} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-gray-400 text-sm">{activity.action}</span>
                              <span className="text-white font-medium">{activity.target}</span>
                            </div>
                            <span className="text-gray-500 text-xs">{activity.time}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Achievements */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <h2 className="text-xl text-white mb-6 flex items-center gap-2">
                    <Award className="text-violet-400" size={20} />
                    Achievements
                  </h2>
                  <div className="space-y-3">
                    {achievements.map((achievement, idx) => (
                      <div
                        key={idx}
                        className="relative p-4 bg-gradient-to-br from-gray-800 to-gray-800/50 border border-gray-700 rounded-xl hover:border-gray-600 transition-all duration-300 group overflow-hidden"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-br ${getRarityColor(achievement.rarity)} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                        
                        <div className="relative z-10 flex items-start gap-3">
                          <div className="text-3xl">{achievement.icon}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-white font-medium">{achievement.title}</h3>
                              <span className={`px-2 py-0.5 bg-gradient-to-r ${getRarityColor(achievement.rarity)} text-white text-xs rounded-full`}>
                                {achievement.rarity}
                              </span>
                            </div>
                            <p className="text-gray-400 text-sm mb-2">{achievement.description}</p>
                            <span className="text-gray-500 text-xs">{achievement.date}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 border border-violet-500/20 rounded-xl p-6">
                  <h3 className="text-white font-medium mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <button 
                      onClick={() => onNavigate('projects')}
                      className="w-full px-4 py-3 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-white rounded-lg transition-all duration-300 flex items-center gap-2"
                    >
                      <Box size={18} />
                      View All Projects
                    </button>
                    <button 
                      onClick={() => onNavigate('settings')}
                      className="w-full px-4 py-3 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-white rounded-lg transition-all duration-300 flex items-center gap-2"
                    >
                      <Shield size={18} />
                      Privacy Settings
                    </button>
                    <button className="w-full px-4 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg shadow-violet-500/20">
                      <Star size={18} />
                      Upgrade Plan
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
