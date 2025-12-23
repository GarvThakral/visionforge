import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  Cloud, Smartphone, Server, Rocket, Activity, TrendingUp,
  Globe, Code, Copy, Eye, BarChart3, AlertCircle, CheckCircle,
  Zap, Shield, Users, Database, Clock, Download, ExternalLink
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DeployProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export default function Deploy({ onNavigate, onLogout }: DeployProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedDeployment, setSelectedDeployment] = useState<string | null>('deploy-001');
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);

  const deploymentOptions = [
    {
      id: 'cloud',
      icon: Cloud,
      name: 'Cloud Deployment',
      description: 'Deploy to our managed cloud infrastructure with automatic scaling',
      features: ['Auto-scaling', 'Load balancing', '99.9% uptime', 'Global CDN'],
      gradient: 'from-violet-600 to-violet-700',
      recommended: true
    },
    {
      id: 'edge',
      icon: Smartphone,
      name: 'Edge Deployment',
      description: 'Deploy to edge devices for low-latency inference',
      features: ['Optimized models', 'Offline support', 'Low latency', 'Mobile SDKs'],
      gradient: 'from-fuchsia-600 to-fuchsia-700',
      recommended: false
    },
    {
      id: 'self-hosted',
      icon: Server,
      name: 'Self-Hosted',
      description: 'Deploy on your own infrastructure with full control',
      features: ['Full control', 'Custom configuration', 'Private network', 'Docker/K8s'],
      gradient: 'from-purple-600 to-purple-700',
      recommended: false
    }
  ];

  const activeDeployments = [
    {
      id: 'deploy-001',
      name: 'Vehicle Detection API',
      model: 'YOLOv8-Large v2.1',
      type: 'Cloud',
      status: 'running',
      endpoint: 'https://api.visionforge.ai/v1/vehicle-detection',
      requests: 145230,
      avgLatency: 42,
      uptime: 99.97,
      deployedAt: '2 weeks ago',
      region: 'US-East',
      instances: 3
    },
    {
      id: 'deploy-002',
      name: 'X-Ray Classifier',
      model: 'ResNet-50 v1.0',
      type: 'Cloud',
      status: 'running',
      endpoint: 'https://api.visionforge.ai/v1/xray-classifier',
      requests: 89456,
      avgLatency: 38,
      uptime: 99.94,
      deployedAt: '1 month ago',
      region: 'EU-West',
      instances: 2
    },
    {
      id: 'deploy-003',
      name: 'Product Recognition',
      model: 'Mask R-CNN v3.2',
      type: 'Edge',
      status: 'running',
      endpoint: 'Mobile SDK v2.1.0',
      requests: 234567,
      avgLatency: 15,
      uptime: 99.99,
      deployedAt: '3 days ago',
      region: 'Global',
      instances: 5
    }
  ];

  const requestData = [
    { time: '00:00', requests: 1200, errors: 12 },
    { time: '04:00', requests: 800, errors: 5 },
    { time: '08:00', requests: 2400, errors: 18 },
    { time: '12:00', requests: 3600, errors: 25 },
    { time: '16:00', requests: 3200, errors: 20 },
    { time: '20:00', requests: 2800, errors: 15 },
    { time: '24:00', requests: 1500, errors: 10 }
  ];

  const latencyData = [
    { time: '00:00', p50: 38, p95: 65, p99: 95 },
    { time: '04:00', p50: 35, p95: 60, p99: 88 },
    { time: '08:00', p50: 42, p95: 72, p99: 105 },
    { time: '12:00', p50: 45, p95: 78, p99: 115 },
    { time: '16:00', p50: 40, p95: 70, p99: 100 },
    { time: '20:00', p50: 38, p95: 68, p99: 95 },
    { time: '24:00', p50: 36, p95: 62, p99: 90 }
  ];

  const handleCopyEndpoint = (endpoint: string) => {
    navigator.clipboard.writeText(endpoint);
    setCopiedEndpoint(endpoint);
    setTimeout(() => setCopiedEndpoint(null), 2000);
  };

  const selectedDeploymentData = activeDeployments.find(d => d.id === selectedDeployment);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentPage="deploy" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto bg-gray-950">
          <div className="p-8 max-w-[1800px] mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl text-white mb-3">Deployment Center</h1>
              <p className="text-gray-400 text-lg">Deploy and monitor your models in production environments</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-violet-700 rounded-xl flex items-center justify-center">
                    <Rocket className="text-white" size={24} />
                  </div>
                  <TrendingUp className="text-green-400" size={20} />
                </div>
                <div className="text-3xl text-white mb-2">{activeDeployments.length}</div>
                <div className="text-gray-400">Active Deployments</div>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-fuchsia-600 to-fuchsia-700 rounded-xl flex items-center justify-center">
                    <Activity className="text-white" size={24} />
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 bg-green-500/10 rounded-lg">
                    <span className="text-green-400 text-sm">+24%</span>
                  </div>
                </div>
                <div className="text-3xl text-white mb-2">469.3K</div>
                <div className="text-gray-400">Total Requests (24h)</div>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center">
                    <Zap className="text-white" size={24} />
                  </div>
                  <CheckCircle className="text-green-400" size={20} />
                </div>
                <div className="text-3xl text-white mb-2">38ms</div>
                <div className="text-gray-400">Avg Response Time</div>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl flex items-center justify-center">
                    <Shield className="text-white" size={24} />
                  </div>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <div className="text-3xl text-white mb-2">99.97%</div>
                <div className="text-gray-400">Uptime SLA</div>
              </div>
            </div>

            {/* Deployment Options */}
            <div className="mb-8">
              <h2 className="text-2xl text-white mb-6">Deployment Options</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {deploymentOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <div
                      key={option.id}
                      className="group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 hover:border-violet-500/50 rounded-2xl p-6 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/10"
                    >
                      {option.recommended && (
                        <div className="absolute -top-3 -right-3 px-3 py-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs rounded-full shadow-lg">
                          Recommended
                        </div>
                      )}
                      <div className={`w-14 h-14 bg-gradient-to-br ${option.gradient} rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                        <Icon className="text-white" size={26} />
                      </div>
                      <h3 className="text-white text-xl mb-2">{option.name}</h3>
                      <p className="text-gray-400 text-sm mb-4 leading-relaxed">{option.description}</p>
                      <ul className="space-y-2 mb-4">
                        {option.features.map((feature, index) => (
                          <li key={index} className="text-gray-300 text-sm flex items-center gap-2">
                            <CheckCircle className="text-violet-400 flex-shrink-0" size={16} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <button className="w-full mt-4 px-4 py-3 bg-gray-800 hover:bg-gradient-to-r hover:from-violet-600 hover:to-fuchsia-600 text-white rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg">
                        <Rocket size={18} />
                        Deploy Now
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Deployments */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl text-white">Active Deployments</h2>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-gray-400 text-sm">{activeDeployments.length} running</span>
                </div>
              </div>

              <div className="space-y-4">
                {activeDeployments.map((deployment) => (
                  <div 
                    key={deployment.id}
                    onClick={() => setSelectedDeployment(deployment.id)}
                    className={`group bg-gray-900/50 backdrop-blur-sm border rounded-2xl p-6 transition-all duration-300 cursor-pointer ${
                      selectedDeployment === deployment.id 
                        ? 'border-violet-500 shadow-lg shadow-violet-500/20' 
                        : 'border-gray-800 hover:border-violet-500/50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-white text-xl">{deployment.name}</h3>
                          <span className="px-3 py-1 bg-green-600/10 text-green-400 border border-green-600/20 rounded-lg text-xs flex items-center gap-1.5">
                            <Activity size={12} />
                            {deployment.status}
                          </span>
                        </div>
                        <div className="text-gray-400 text-sm mb-3">{deployment.model}</div>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="px-3 py-1 bg-gray-800 rounded-lg text-gray-300 flex items-center gap-1.5">
                            <Cloud size={14} />
                            {deployment.type}
                          </span>
                          <span className="px-3 py-1 bg-gray-800 rounded-lg text-gray-300 flex items-center gap-1.5">
                            <Globe size={14} />
                            {deployment.region}
                          </span>
                          <span className="px-3 py-1 bg-gray-800 rounded-lg text-gray-300 flex items-center gap-1.5">
                            <Server size={14} />
                            {deployment.instances} instances
                          </span>
                          <span className="text-gray-500 flex items-center gap-1.5">
                            <Clock size={14} />
                            Deployed {deployment.deployedAt}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors">
                          <BarChart3 size={20} />
                        </button>
                        <button className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors">
                          <ExternalLink size={20} />
                        </button>
                      </div>
                    </div>

                    <div className="bg-gray-800/50 rounded-xl p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm flex-1 min-w-0">
                          <Globe size={16} className="text-gray-400 flex-shrink-0" />
                          <code className="text-gray-300 truncate">{deployment.endpoint}</code>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCopyEndpoint(deployment.endpoint);
                          }}
                          className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors flex-shrink-0 ml-2"
                        >
                          {copiedEndpoint === deployment.endpoint ? (
                            <CheckCircle size={16} className="text-green-400" />
                          ) : (
                            <Copy size={16} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                      <div className="bg-gray-800/30 rounded-xl p-4">
                        <div className="text-gray-400 text-sm mb-2">Total Requests</div>
                        <div className="text-white text-2xl">{deployment.requests.toLocaleString()}</div>
                        <div className="text-green-400 text-xs mt-1 flex items-center gap-1">
                          <TrendingUp size={12} />
                          +12% today
                        </div>
                      </div>
                      <div className="bg-gray-800/30 rounded-xl p-4">
                        <div className="text-gray-400 text-sm mb-2">Avg Latency</div>
                        <div className="text-white text-2xl">{deployment.avgLatency}ms</div>
                        <div className="text-green-400 text-xs mt-1 flex items-center gap-1">
                          <Zap size={12} />
                          Optimal
                        </div>
                      </div>
                      <div className="bg-gray-800/30 rounded-xl p-4">
                        <div className="text-gray-400 text-sm mb-2">Uptime</div>
                        <div className="text-white text-2xl">{deployment.uptime}%</div>
                        <div className="text-green-400 text-xs mt-1 flex items-center gap-1">
                          <Shield size={12} />
                          Healthy
                        </div>
                      </div>
                      <div className="bg-gray-800/30 rounded-xl p-4">
                        <div className="text-gray-400 text-sm mb-2">Status</div>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                          <span className="text-white text-lg">Live</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monitoring Dashboard */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-white">Request Volume</h3>
                  <span className="text-sm text-gray-400">Last 24 hours</span>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={requestData}>
                    <defs>
                      <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorErrors" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.3} />
                    <XAxis dataKey="time" stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                    <YAxis stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151', 
                        borderRadius: '12px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
                      }}
                    />
                    <Area type="monotone" dataKey="requests" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorRequests)" />
                    <Area type="monotone" dataKey="errors" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#colorErrors)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl text-white">Response Time Percentiles</h3>
                  <span className="text-sm text-gray-400">Last 24 hours</span>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={latencyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.3} />
                    <XAxis dataKey="time" stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                    <YAxis stroke="#9CA3AF" tick={{ fill: '#9CA3AF' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #374151', 
                        borderRadius: '12px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
                      }}
                    />
                    <Line type="monotone" dataKey="p50" stroke="#10B981" strokeWidth={2} name="p50" />
                    <Line type="monotone" dataKey="p95" stroke="#F59E0B" strokeWidth={2} name="p95" />
                    <Line type="monotone" dataKey="p99" stroke="#EF4444" strokeWidth={2} name="p99" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* API Documentation */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl flex items-center justify-center">
                  <Code className="text-white" size={24} />
                </div>
                <div>
                  <h2 className="text-2xl text-white">API Documentation</h2>
                  <p className="text-gray-400 text-sm">Quick start guide and integration examples</p>
                </div>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 bg-violet-600/20 rounded flex items-center justify-center text-violet-400 text-sm">1</span>
                    cURL Request
                  </h4>
                  <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
                    <pre className="text-gray-300 text-sm overflow-x-auto">
                      <code>{`curl -X POST https://api.visionforge.ai/v1/detect \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"image": "base64_encoded_image"}'`}</code>
                    </pre>
                  </div>
                </div>

                <div>
                  <h4 className="text-white mb-3 flex items-center gap-2">
                    <span className="w-6 h-6 bg-fuchsia-600/20 rounded flex items-center justify-center text-fuchsia-400 text-sm">2</span>
                    Response Format
                  </h4>
                  <div className="bg-gray-950 border border-gray-800 rounded-xl p-4">
                    <pre className="text-gray-300 text-sm overflow-x-auto">
                      <code>{`{
  "predictions": [{
    "class": "car",
    "confidence": 0.95,
    "bbox": [120, 200, 300, 400]
  }],
  "inference_time": 42
}`}</code>
                    </pre>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-xl transition-colors flex items-center gap-2 shadow-lg shadow-violet-500/20">
                  <Code size={18} />
                  View Full Documentation
                </button>
                <button className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl transition-colors flex items-center gap-2">
                  <Download size={18} />
                  Download SDK
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
