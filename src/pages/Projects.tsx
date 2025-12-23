import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { Plus, Search, Filter, Grid, List, X, Upload, ChevronRight, Box, Image as ImageIcon, Layers, Tag, Eye, Activity } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ProjectsProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export default function Projects({ onNavigate, onLogout }: ProjectsProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createStep, setCreateStep] = useState(1);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedProjectType, setSelectedProjectType] = useState('');

  const projects = [
    {
      id: 1,
      name: 'Autonomous Vehicle Detection',
      type: 'Object Detection',
      thumbnail: 'https://images.unsplash.com/photo-1654844230367-91d278da0e7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYmplY3QlMjBkZXRlY3Rpb24lMjBkYXRhc2V0fGVufDF8fHx8MTc2NDQzMDE0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      images: 5420,
      classes: 8,
      annotations: 12340,
      lastModified: '2 hours ago',
      status: 'training',
      accuracy: 94.2
    },
    {
      id: 2,
      name: 'Medical X-Ray Analysis',
      type: 'Classification',
      thumbnail: 'https://images.unsplash.com/photo-1682490186701-8998d62c895d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWdtZW50YXRpb24lMjBtYXNrfGVufDF8fHx8MTc2NDQzMDE0OXww&ixlib=rb-4.1.0&q=80&w=1080',
      images: 8930,
      classes: 5,
      annotations: 8930,
      lastModified: '5 hours ago',
      status: 'deployed',
      accuracy: 97.8
    },
    {
      id: 3,
      name: 'Retail Product Recognition',
      type: 'Instance Segmentation',
      thumbnail: 'https://images.unsplash.com/photo-1654844230367-91d278da0e7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYmplY3QlMjBkZXRlY3Rpb24lMjBkYXRhc2V0fGVufDF8fHx8MTc2NDQzMDE0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      images: 12500,
      classes: 120,
      annotations: 45000,
      lastModified: '1 day ago',
      status: 'annotating',
      accuracy: 89.5
    },
    {
      id: 4,
      name: 'Defect Detection Pipeline',
      type: 'Object Detection',
      thumbnail: 'https://images.unsplash.com/photo-1682490186701-8998d62c895d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWdtZW50YXRpb24lMjBtYXNrfGVufDF8fHx8MTc2NDQzMDE0OXww&ixlib=rb-4.1.0&q=80&w=1080',
      images: 3200,
      classes: 15,
      annotations: 8500,
      lastModified: '2 days ago',
      status: 'ready',
      accuracy: 91.3
    },
    {
      id: 5,
      name: 'Face Recognition System',
      type: 'Classification',
      thumbnail: 'https://images.unsplash.com/photo-1654844230367-91d278da0e7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvYmplY3QlMjBkZXRlY3Rpb24lMjBkYXRhc2V0fGVufDF8fHx8MTc2NDQzMDE0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      images: 6700,
      classes: 250,
      annotations: 6700,
      lastModified: '3 days ago',
      status: 'ready',
      accuracy: null
    },
    {
      id: 6,
      name: 'Agricultural Crop Health',
      type: 'Semantic Segmentation',
      thumbnail: 'https://images.unsplash.com/photo-1682490186701-8998d62c895d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWdtZW50YXRpb24lMjBtYXNrfGVufDF8fHx8MTc2NDQzMDE0OXww&ixlib=rb-4.1.0&q=80&w=1080',
      images: 4200,
      classes: 6,
      annotations: 4200,
      lastModified: '1 week ago',
      status: 'annotating',
      accuracy: null
    }
  ];

  const projectTypes = [
    {
      id: 'object-detection',
      name: 'Object Detection',
      icon: Box,
      description: 'Detect and localize objects with bounding boxes'
    },
    {
      id: 'classification',
      name: 'Image Classification',
      icon: ImageIcon,
      description: 'Categorize entire images into classes'
    },
    {
      id: 'instance-segmentation',
      name: 'Instance Segmentation',
      icon: Layers,
      description: 'Separate individual object instances'
    },
    {
      id: 'semantic-segmentation',
      name: 'Semantic Segmentation',
      icon: Activity,
      description: 'Classify each pixel in an image'
    },
    {
      id: 'keypoint-detection',
      name: 'Keypoint Detection',
      icon: Tag,
      description: 'Detect and track specific points of interest'
    },
    {
      id: 'pose-estimation',
      name: 'Pose Estimation',
      icon: Eye,
      description: 'Estimate human or object poses'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'training':
        return 'bg-yellow-600/10 text-yellow-400 border-yellow-600/20';
      case 'deployed':
        return 'bg-green-600/10 text-green-400 border-green-600/20';
      case 'annotating':
        return 'bg-blue-600/10 text-blue-400 border-blue-600/20';
      case 'ready':
        return 'bg-purple-600/10 text-purple-400 border-purple-600/20';
      default:
        return 'bg-gray-600/10 text-gray-400 border-gray-600/20';
    }
  };

  const handleNextStep = () => {
    if (createStep < 3) {
      setCreateStep(createStep + 1);
    } else {
      // Create project
      setShowCreateModal(false);
      setCreateStep(1);
      setSelectedProjectType('');
    }
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
    setCreateStep(1);
    setSelectedProjectType('');
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentPage="projects" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto bg-gray-950">
          <div className="p-6">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl text-white mb-2">Projects</h1>
                <p className="text-gray-400">Manage your computer vision projects</p>
              </div>
              <button 
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all flex items-center gap-2"
              >
                <Plus size={20} />
                Create Project
              </button>
            </div>

            {/* Filters and Controls */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6">
              <div className="flex flex-wrap items-center gap-4">
                {/* Search */}
                <div className="flex-1 min-w-[300px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                      type="text"
                      placeholder="Search projects..."
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Filter Button */}
                <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 flex items-center gap-2 transition-colors">
                  <Filter size={18} />
                  Filters
                </button>

                {/* Sort */}
                <select className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 focus:outline-none focus:border-blue-500">
                  <option>Last Modified</option>
                  <option>Name</option>
                  <option>Created Date</option>
                  <option>Status</option>
                </select>

                {/* View Toggle */}
                <div className="flex gap-2 border border-gray-700 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-gray-700 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'} transition-colors`}
                  >
                    <Grid size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-gray-700 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'} transition-colors`}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Projects Grid */}
            {viewMode === 'grid' ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <div 
                    key={project.id}
                    className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-colors cursor-pointer group"
                    onClick={() => onNavigate('dataset')}
                  >
                    <div className="aspect-video bg-gray-800 overflow-hidden">
                      <ImageWithFallback 
                        src={project.thumbnail}
                        alt={project.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-white mb-1">{project.name}</h3>
                          <p className="text-sm text-gray-400">{project.type}</p>
                        </div>
                        <span className={`px-3 py-1 border rounded-full text-xs ${getStatusColor(project.status)}`}>
                          {project.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-3 mb-3">
                        <div>
                          <div className="text-gray-400 text-xs">Images</div>
                          <div className="text-white">{project.images.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-gray-400 text-xs">Classes</div>
                          <div className="text-white">{project.classes}</div>
                        </div>
                        <div>
                          <div className="text-gray-400 text-xs">Annotations</div>
                          <div className="text-white">{project.annotations.toLocaleString()}</div>
                        </div>
                      </div>

                      {project.accuracy && (
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-gray-400">Accuracy</span>
                            <span className="text-white">{project.accuracy}%</span>
                          </div>
                          <div className="w-full bg-gray-800 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                              style={{ width: `${project.accuracy}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      <div className="text-xs text-gray-500">
                        Modified {project.lastModified}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-800/50">
                    <tr>
                      <th className="text-left px-6 py-3 text-gray-400">Name</th>
                      <th className="text-left px-6 py-3 text-gray-400">Type</th>
                      <th className="text-left px-6 py-3 text-gray-400">Images</th>
                      <th className="text-left px-6 py-3 text-gray-400">Classes</th>
                      <th className="text-left px-6 py-3 text-gray-400">Status</th>
                      <th className="text-left px-6 py-3 text-gray-400">Accuracy</th>
                      <th className="text-left px-6 py-3 text-gray-400">Last Modified</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project) => (
                      <tr 
                        key={project.id}
                        className="border-t border-gray-800 hover:bg-gray-800/30 cursor-pointer transition-colors"
                        onClick={() => onNavigate('dataset')}
                      >
                        <td className="px-6 py-4 text-white">{project.name}</td>
                        <td className="px-6 py-4 text-gray-400">{project.type}</td>
                        <td className="px-6 py-4 text-gray-400">{project.images.toLocaleString()}</td>
                        <td className="px-6 py-4 text-gray-400">{project.classes}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 border rounded-full text-xs ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-400">
                          {project.accuracy ? `${project.accuracy}%` : '-'}
                        </td>
                        <td className="px-6 py-4 text-gray-400">{project.lastModified}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <div className="text-gray-400">
                Showing 1-6 of 6 projects
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors">
                  Previous
                </button>
                <button className="px-4 py-2 bg-blue-600 border border-blue-600 rounded-lg text-white">
                  1
                </button>
                <button className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-400 hover:text-white transition-colors">
                  Next
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-800">
              <div>
                <h2 className="text-2xl text-white">Create New Project</h2>
                <p className="text-gray-400 text-sm">Step {createStep} of 3</p>
              </div>
              <button 
                onClick={handleCloseModal}
                className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="px-6 pt-4">
              <div className="flex gap-2">
                {[1, 2, 3].map((step) => (
                  <div 
                    key={step}
                    className={`flex-1 h-1 rounded-full ${
                      step <= createStep ? 'bg-blue-600' : 'bg-gray-800'
                    }`}
                  ></div>
                ))}
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {createStep === 1 && (
                <div>
                  <h3 className="text-xl text-white mb-4">Choose Project Type</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {projectTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.id}
                          onClick={() => setSelectedProjectType(type.id)}
                          className={`p-6 border-2 rounded-xl text-left transition-all ${
                            selectedProjectType === type.id
                              ? 'border-blue-500 bg-blue-600/10'
                              : 'border-gray-800 hover:border-gray-700'
                          }`}
                        >
                          <Icon className={selectedProjectType === type.id ? 'text-blue-400' : 'text-gray-400'} size={32} />
                          <h4 className="text-white mt-3 mb-1">{type.name}</h4>
                          <p className="text-gray-400 text-sm">{type.description}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {createStep === 2 && (
                <div>
                  <h3 className="text-xl text-white mb-4">Configure Project</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-300 mb-2">Project Name</label>
                      <input
                        type="text"
                        placeholder="e.g., Vehicle Detection System"
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2">Description</label>
                      <textarea
                        placeholder="Describe your project..."
                        rows={4}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      ></textarea>
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2">Classes</label>
                      <input
                        type="text"
                        placeholder="Enter class names separated by commas"
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
                      />
                      <p className="text-gray-500 text-sm mt-1">e.g., car, truck, bus, motorcycle</p>
                    </div>
                  </div>
                </div>
              )}

              {createStep === 3 && (
                <div>
                  <h3 className="text-xl text-white mb-4">Upload Initial Data</h3>
                  <div className="border-2 border-dashed border-gray-700 rounded-xl p-12 text-center hover:border-blue-500/50 transition-colors cursor-pointer">
                    <Upload className="mx-auto text-gray-500 mb-4" size={48} />
                    <h4 className="text-white mb-2">Drop images here or click to browse</h4>
                    <p className="text-gray-400 text-sm mb-4">
                      Supports: JPG, PNG, WebP (Max 100MB per file)
                    </p>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                      Select Files
                    </button>
                  </div>
                  <div className="mt-4 text-center text-gray-400 text-sm">
                    You can also skip this step and upload images later
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between p-6 border-t border-gray-800">
              <button 
                onClick={() => setCreateStep(Math.max(1, createStep - 1))}
                className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                disabled={createStep === 1}
              >
                Back
              </button>
              <button 
                onClick={handleNextStep}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
                disabled={createStep === 1 && !selectedProjectType}
              >
                {createStep === 3 ? 'Create Project' : 'Continue'}
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
