import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  Image as ImageIcon, Activity, GitBranch, Settings as SettingsIcon, 
  Filter, Download, Upload, Trash2, Tag, CheckCircle, AlertCircle,
  TrendingUp, Plus
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface DatasetManagementProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export default function DatasetManagement({ onNavigate, onLogout }: DatasetManagementProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'images' | 'health' | 'versions' | 'preprocessing'>('images');

  const tabs = [
    { id: 'images' as const, icon: ImageIcon, label: 'Images' },
    { id: 'health' as const, icon: Activity, label: 'Health Check' },
    { id: 'versions' as const, icon: GitBranch, label: 'Versions' },
    { id: 'preprocessing' as const, icon: SettingsIcon, label: 'Preprocessing' }
  ];

  const images = Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    name: `image_${String(i + 1).padStart(4, '0')}.jpg`,
    annotated: i % 3 === 0,
    annotations: Math.floor(Math.random() * 5) + 1,
    thumbnail: 'https://images.unsplash.com/photo-1689486447690-af2be8daa35b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMGRldGVjdGlvbnxlbnwxfHx8fDE3NjQ0MzAyMjR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }));

  const classDistribution = [
    { name: 'Car', value: 450, color: '#3B82F6' },
    { name: 'Person', value: 678, color: '#EC4899' },
    { name: 'Truck', value: 234, color: '#10B981' },
    { name: 'Bicycle', value: 312, color: '#8B5CF6' },
    { name: 'Motorcycle', value: 189, color: '#EF4444' },
    { name: 'Bus', value: 123, color: '#F59E0B' }
  ];

  const qualityMetrics = [
    { metric: 'Brightness', value: 85 },
    { metric: 'Contrast', value: 78 },
    { metric: 'Sharpness', value: 92 },
    { metric: 'Color Balance', value: 88 }
  ];

  const annotationProgress = [
    { date: 'Jan 1', annotated: 120 },
    { date: 'Jan 8', annotated: 245 },
    { date: 'Jan 15', annotated: 378 },
    { date: 'Jan 22', annotated: 512 },
    { date: 'Jan 29', annotated: 645 },
    { date: 'Feb 5', annotated: 789 },
    { date: 'Feb 12', annotated: 920 }
  ];

  const versions = [
    {
      id: 'v2.1',
      name: 'Production Release',
      date: '2024-01-15',
      images: 5420,
      annotations: 12340,
      status: 'deployed',
      changes: 'Added 500 new images, improved annotations'
    },
    {
      id: 'v2.0',
      name: 'Major Update',
      date: '2024-01-01',
      images: 4920,
      annotations: 10200,
      status: 'archived',
      changes: 'Rebalanced classes, quality improvements'
    },
    {
      id: 'v1.5',
      name: 'Bug Fixes',
      date: '2023-12-15',
      images: 4500,
      annotations: 9500,
      status: 'archived',
      changes: 'Fixed annotation errors in 120 images'
    }
  ];

  const preprocessingSteps = [
    { id: 1, name: 'Resize', enabled: true, config: '640x640' },
    { id: 2, name: 'Normalize', enabled: true, config: 'ImageNet mean/std' },
    { id: 3, name: 'Augmentation', enabled: true, config: 'Flip, Rotate, Brightness' },
    { id: 4, name: 'Format Conversion', enabled: true, config: 'COCO JSON' }
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentPage="dataset" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto bg-gray-950">
          <div className="p-6">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <button onClick={() => onNavigate('projects')} className="hover:text-blue-400">Projects</button>
                <span>/</span>
                <span className="text-white">Autonomous Vehicle Detection</span>
              </div>
              <h1 className="text-3xl text-white">Dataset Management</h1>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Total Images</div>
                <div className="text-3xl text-white mb-1">5,420</div>
                <div className="text-green-400 text-sm flex items-center gap-1">
                  <TrendingUp size={14} />
                  +12% this week
                </div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Annotated</div>
                <div className="text-3xl text-white mb-1">4,986</div>
                <div className="text-gray-400 text-sm">92% complete</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Total Annotations</div>
                <div className="text-3xl text-white mb-1">12,340</div>
                <div className="text-gray-400 text-sm">2.3 per image</div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-gray-400 text-sm mb-1">Classes</div>
                <div className="text-3xl text-white mb-1">8</div>
                <div className="text-gray-400 text-sm">Balanced</div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-gray-800">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-white'
                        : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            {activeTab === 'images' && (
              <div>
                {/* Filters */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 flex items-center gap-2 transition-colors">
                        <Filter size={18} />
                        Filter
                      </button>
                      <div className="flex gap-2">
                        <button className="px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 text-sm transition-colors">
                          All
                        </button>
                        <button className="px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 text-sm transition-colors">
                          Annotated
                        </button>
                        <button className="px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 text-sm transition-colors">
                          Unannotated
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 flex items-center gap-2 transition-colors">
                        <Upload size={18} />
                        Upload
                      </button>
                      <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 flex items-center gap-2 transition-colors">
                        <Download size={18} />
                        Export
                      </button>
                    </div>
                  </div>
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-4 lg:grid-cols-6 gap-4">
                  {images.map((image) => (
                    <div
                      key={image.id}
                      onClick={() => onNavigate('annotator')}
                      className="group relative aspect-square bg-gray-900 border border-gray-800 rounded-lg overflow-hidden cursor-pointer hover:border-blue-500/50 transition-colors"
                    >
                      <ImageWithFallback 
                        src={image.thumbnail}
                        alt={image.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute bottom-0 left-0 right-0 p-2">
                          <div className="text-white text-xs mb-1 truncate">{image.name}</div>
                          <div className="flex items-center gap-1 text-gray-300 text-xs">
                            <Tag size={12} />
                            {image.annotations} annotations
                          </div>
                        </div>
                      </div>
                      {image.annotated && (
                        <div className="absolute top-2 right-2">
                          <CheckCircle size={16} className="text-green-400" fill="currentColor" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'health' && (
              <div>
                <div className="grid lg:grid-cols-2 gap-6 mb-6">
                  {/* Class Distribution */}
                  <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <h3 className="text-white mb-4">Class Distribution</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={classDistribution}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          dataKey="value"
                          label={(entry) => entry.name}
                        >
                          {classDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      {classDistribution.map((item) => (
                        <div key={item.name} className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }}></div>
                          <span className="text-gray-400 text-sm">{item.name}: {item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quality Metrics */}
                  <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                    <h3 className="text-white mb-4">Image Quality Metrics</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={qualityMetrics} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis type="number" stroke="#9CA3AF" />
                        <YAxis dataKey="metric" type="category" stroke="#9CA3AF" width={100} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                        />
                        <Bar dataKey="value" fill="#3B82F6" radius={[0, 8, 8, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Annotation Progress */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
                  <h3 className="text-white mb-4">Annotation Progress</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={annotationProgress}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                      />
                      <Line type="monotone" dataKey="annotated" stroke="#3B82F6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Health Issues */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                  <h3 className="text-white mb-4">Health Issues</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-4 bg-yellow-600/10 border border-yellow-600/20 rounded-lg">
                      <AlertCircle className="text-yellow-400 flex-shrink-0 mt-0.5" size={20} />
                      <div>
                        <div className="text-white mb-1">Class Imbalance Detected</div>
                        <div className="text-gray-400 text-sm">Person class has 3x more samples than other classes. Consider balancing.</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-green-600/10 border border-green-600/20 rounded-lg">
                      <CheckCircle className="text-green-400 flex-shrink-0 mt-0.5" size={20} />
                      <div>
                        <div className="text-white mb-1">Image Quality Good</div>
                        <div className="text-gray-400 text-sm">All images meet minimum quality standards.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'versions' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <p className="text-gray-400">Track and manage dataset versions</p>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2">
                    <Plus size={18} />
                    Create Version
                  </button>
                </div>

                <div className="space-y-4">
                  {versions.map((version, index) => (
                    <div key={version.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start gap-4">
                          <div className="flex flex-col items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              version.status === 'deployed' ? 'bg-green-600/20 text-green-400' : 'bg-gray-700 text-gray-400'
                            }`}>
                              {index === 0 ? <CheckCircle size={20} /> : <GitBranch size={20} />}
                            </div>
                            {index < versions.length - 1 && (
                              <div className="w-0.5 h-16 bg-gray-800 mt-2"></div>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-white text-xl">{version.id}</h3>
                              {version.status === 'deployed' && (
                                <span className="px-3 py-1 bg-green-600/10 text-green-400 border border-green-600/20 rounded-full text-xs">
                                  Deployed
                                </span>
                              )}
                            </div>
                            <div className="text-gray-300 mb-1">{version.name}</div>
                            <div className="text-gray-500 text-sm mb-3">{version.date}</div>
                            <div className="flex items-center gap-6 text-sm">
                              <div className="text-gray-400">
                                <span className="text-white">{version.images.toLocaleString()}</span> images
                              </div>
                              <div className="text-gray-400">
                                <span className="text-white">{version.annotations.toLocaleString()}</span> annotations
                              </div>
                            </div>
                            <div className="mt-3 text-gray-400 text-sm">
                              {version.changes}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 text-sm transition-colors">
                            <Download size={16} />
                          </button>
                          {version.status !== 'deployed' && (
                            <button className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 text-sm transition-colors">
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'preprocessing' && (
              <div>
                <div className="mb-6">
                  <p className="text-gray-400">Configure preprocessing pipeline for training</p>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
                  <h3 className="text-white mb-4">Pipeline Steps</h3>
                  <div className="space-y-3">
                    {preprocessingSteps.map((step, index) => (
                      <div key={step.id}>
                        <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-8 h-8 bg-blue-600/20 text-blue-400 rounded-lg flex items-center justify-center">
                              {step.id}
                            </div>
                            <div>
                              <div className="text-white">{step.name}</div>
                              <div className="text-gray-400 text-sm">{step.config}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" checked={step.enabled} className="sr-only peer" readOnly />
                              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                            <button className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors">
                              <SettingsIcon size={18} />
                            </button>
                          </div>
                        </div>
                        {index < preprocessingSteps.length - 1 && (
                          <div className="flex justify-center py-2">
                            <div className="w-0.5 h-6 bg-gray-700"></div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 transition-colors">
                    Reset to Default
                  </button>
                  <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                    Save Pipeline
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
