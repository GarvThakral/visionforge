import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  Plus, Play, Pause, Square, BarChart3, Clock, Cpu, Zap,
  CheckCircle, XCircle, Loader, ChevronRight
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface TrainProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export default function Train({ onNavigate, onLogout }: TrainProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);

  const trainingJobs = [
    {
      id: 'job-001',
      name: 'Vehicle Detection v2.1',
      model: 'YOLOv8-Large',
      status: 'training',
      progress: 65,
      epoch: 13,
      totalEpochs: 20,
      accuracy: 94.2,
      loss: 0.142,
      startedAt: '2 hours ago',
      estimatedTime: '45 minutes'
    },
    {
      id: 'job-002',
      name: 'X-Ray Classifier',
      model: 'ResNet-50',
      status: 'training',
      progress: 42,
      epoch: 21,
      totalEpochs: 50,
      accuracy: 91.8,
      loss: 0.198,
      startedAt: '4 hours ago',
      estimatedTime: '2 hours'
    },
    {
      id: 'job-003',
      name: 'Product Recognition',
      model: 'Mask R-CNN',
      status: 'completed',
      progress: 100,
      epoch: 30,
      totalEpochs: 30,
      accuracy: 89.5,
      loss: 0.085,
      startedAt: '1 day ago',
      estimatedTime: '-'
    },
    {
      id: 'job-004',
      name: 'Defect Detection',
      model: 'EfficientDet-D4',
      status: 'failed',
      progress: 18,
      epoch: 5,
      totalEpochs: 25,
      accuracy: 67.3,
      loss: 0.456,
      startedAt: '2 days ago',
      estimatedTime: '-'
    }
  ];

  const trainingData = [
    { epoch: 1, trainLoss: 0.85, valLoss: 0.92, trainAcc: 65, valAcc: 62 },
    { epoch: 2, trainLoss: 0.72, valLoss: 0.78, trainAcc: 72, valAcc: 70 },
    { epoch: 3, trainLoss: 0.58, valLoss: 0.65, trainAcc: 78, valAcc: 76 },
    { epoch: 4, trainLoss: 0.45, valLoss: 0.52, trainAcc: 84, valAcc: 82 },
    { epoch: 5, trainLoss: 0.35, valLoss: 0.42, trainAcc: 88, valAcc: 86 },
    { epoch: 6, trainLoss: 0.28, valLoss: 0.35, trainAcc: 91, valAcc: 89 },
    { epoch: 7, trainLoss: 0.22, valLoss: 0.29, trainAcc: 93, valAcc: 91 }
  ];

  const models = [
    { id: 'yolov8', name: 'YOLOv8', variants: ['Nano', 'Small', 'Medium', 'Large', 'XLarge'] },
    { id: 'efficientdet', name: 'EfficientDet', variants: ['D0', 'D1', 'D2', 'D3', 'D4'] },
    { id: 'faster-rcnn', name: 'Faster R-CNN', variants: ['ResNet-50', 'ResNet-101'] },
    { id: 'mask-rcnn', name: 'Mask R-CNN', variants: ['ResNet-50', 'ResNet-101'] },
    { id: 'resnet', name: 'ResNet', variants: ['ResNet-18', 'ResNet-34', 'ResNet-50', 'ResNet-101'] },
    { id: 'efficientnet', name: 'EfficientNet', variants: ['B0', 'B1', 'B2', 'B3', 'B4'] }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'training':
        return <Loader className="text-yellow-400 animate-spin" size={20} />;
      case 'completed':
        return <CheckCircle className="text-green-400" size={20} />;
      case 'failed':
        return <XCircle className="text-red-400" size={20} />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'training':
        return 'bg-yellow-600/10 text-yellow-400 border-yellow-600/20';
      case 'completed':
        return 'bg-green-600/10 text-green-400 border-green-600/20';
      case 'failed':
        return 'bg-red-600/10 text-red-400 border-red-600/20';
      default:
        return 'bg-gray-600/10 text-gray-400 border-gray-600/20';
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentPage="train" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto bg-gray-950">
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl text-white mb-2">Model Training</h1>
                <p className="text-gray-400">Configure and monitor training jobs</p>
              </div>
              <button 
                onClick={() => setShowWizard(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                <Plus size={20} />
                New Training Job
              </button>
            </div>

            {/* Active Training Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center">
                    <Cpu className="text-blue-400" size={20} />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm">Active Jobs</div>
                    <div className="text-2xl text-white">2</div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-600/20 rounded-lg flex items-center justify-center">
                    <CheckCircle className="text-green-400" size={20} />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm">Completed</div>
                    <div className="text-2xl text-white">28</div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-yellow-600/20 rounded-lg flex items-center justify-center">
                    <Clock className="text-yellow-400" size={20} />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm">Avg Time</div>
                    <div className="text-2xl text-white">3.2h</div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center">
                    <Zap className="text-purple-400" size={20} />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm">GPU Hours</div>
                    <div className="text-2xl text-white">142</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Training Jobs */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
              <div className="p-4 border-b border-gray-800">
                <h2 className="text-xl text-white">Training Jobs</h2>
              </div>
              
              <div className="divide-y divide-gray-800">
                {trainingJobs.map((job) => (
                  <div key={job.id} className="p-6 hover:bg-gray-800/30 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-3">
                        {getStatusIcon(job.status)}
                        <div>
                          <h3 className="text-white mb-1">{job.name}</h3>
                          <div className="flex items-center gap-3 text-sm text-gray-400">
                            <span>{job.model}</span>
                            <span>•</span>
                            <span>Epoch {job.epoch}/{job.totalEpochs}</span>
                            <span>•</span>
                            <span>Started {job.startedAt}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 border rounded-full text-xs ${getStatusColor(job.status)}`}>
                          {job.status}
                        </span>
                        {job.status === 'training' && (
                          <>
                            <button className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors">
                              <Pause size={18} />
                            </button>
                            <button className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors">
                              <Square size={18} />
                            </button>
                          </>
                        )}
                        <button className="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors">
                          <BarChart3 size={18} />
                        </button>
                      </div>
                    </div>

                    {job.status === 'training' && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-white">{job.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                            style={{ width: `${job.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <div className="text-gray-400 text-sm">Accuracy</div>
                        <div className="text-white text-lg">{job.accuracy}%</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm">Loss</div>
                        <div className="text-white text-lg">{job.loss}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm">Time Remaining</div>
                        <div className="text-white text-lg">{job.estimatedTime}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-sm">Job ID</div>
                        <div className="text-white text-lg font-mono text-sm">{job.id}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Training Metrics */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-xl text-white mb-6">Training Metrics</h2>
              
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-white mb-4">Loss</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={trainingData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="epoch" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="trainLoss" stroke="#3B82F6" name="Train Loss" strokeWidth={2} />
                      <Line type="monotone" dataKey="valLoss" stroke="#EC4899" name="Val Loss" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div>
                  <h3 className="text-white mb-4">Accuracy</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={trainingData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="epoch" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="trainAcc" stroke="#3B82F6" name="Train Acc" strokeWidth={2} />
                      <Line type="monotone" dataKey="valAcc" stroke="#EC4899" name="Val Acc" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Training Wizard Modal */}
      {showWizard && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-800">
              <div>
                <h2 className="text-2xl text-white">Start Training</h2>
                <p className="text-gray-400 text-sm">Step {wizardStep} of 4</p>
              </div>
              <button 
                onClick={() => {
                  setShowWizard(false);
                  setWizardStep(1);
                }}
                className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
              >
                ×
              </button>
            </div>

            <div className="px-6 pt-4">
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((step) => (
                  <div 
                    key={step}
                    className={`flex-1 h-1 rounded-full ${step <= wizardStep ? 'bg-blue-600' : 'bg-gray-800'}`}
                  ></div>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {wizardStep === 1 && (
                <div>
                  <h3 className="text-xl text-white mb-4">Select Dataset Version</h3>
                  <div className="space-y-3">
                    {['v2.1 - Production (5,420 images)', 'v2.0 - Major Update (4,920 images)', 'v1.5 - Bug Fixes (4,500 images)'].map((version) => (
                      <button
                        key={version}
                        className="w-full p-4 border-2 border-gray-800 hover:border-blue-500 rounded-lg text-left transition-colors"
                      >
                        <div className="text-white">{version}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div>
                  <h3 className="text-xl text-white mb-4">Choose Model Architecture</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {models.map((model) => (
                      <button
                        key={model.id}
                        className="p-4 border-2 border-gray-800 hover:border-blue-500 rounded-lg text-left transition-colors"
                      >
                        <div className="text-white mb-2">{model.name}</div>
                        <div className="text-gray-400 text-sm">
                          {model.variants.join(', ')}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {wizardStep === 3 && (
                <div>
                  <h3 className="text-xl text-white mb-4">Configure Parameters</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-300 mb-2">Epochs</label>
                        <input
                          type="number"
                          defaultValue={50}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 mb-2">Batch Size</label>
                        <input
                          type="number"
                          defaultValue={32}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 mb-2">Learning Rate</label>
                        <input
                          type="text"
                          defaultValue="0.001"
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 mb-2">Optimizer</label>
                        <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-blue-500">
                          <option>Adam</option>
                          <option>SGD</option>
                          <option>RMSprop</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {wizardStep === 4 && (
                <div>
                  <h3 className="text-xl text-white mb-4">Review & Start</h3>
                  <div className="space-y-4">
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <div className="text-gray-400 text-sm mb-1">Dataset</div>
                      <div className="text-white">v2.1 - Production (5,420 images)</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <div className="text-gray-400 text-sm mb-1">Model</div>
                      <div className="text-white">YOLOv8 - Large</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-gray-400 mb-1">Epochs</div>
                          <div className="text-white">50</div>
                        </div>
                        <div>
                          <div className="text-gray-400 mb-1">Batch Size</div>
                          <div className="text-white">32</div>
                        </div>
                        <div>
                          <div className="text-gray-400 mb-1">Learning Rate</div>
                          <div className="text-white">0.001</div>
                        </div>
                        <div>
                          <div className="text-gray-400 mb-1">Optimizer</div>
                          <div className="text-white">Adam</div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-blue-600/10 border border-blue-500/20 rounded-lg p-4 text-sm text-gray-300">
                      Estimated training time: 3-4 hours
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between p-6 border-t border-gray-800">
              <button 
                onClick={() => setWizardStep(Math.max(1, wizardStep - 1))}
                className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                disabled={wizardStep === 1}
              >
                Back
              </button>
              <button 
                onClick={() => {
                  if (wizardStep < 4) {
                    setWizardStep(wizardStep + 1);
                  } else {
                    setShowWizard(false);
                    setWizardStep(1);
                  }
                }}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                {wizardStep === 4 ? (
                  <>
                    <Play size={18} />
                    Start Training
                  </>
                ) : (
                  <>
                    Continue
                    <ChevronRight size={18} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
