import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  Search, Star, Download, Eye, TrendingUp, Filter, 
  Grid, List, Image as ImageIcon, Database
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface UniverseProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export default function Universe({ onNavigate, onLogout }: UniverseProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const datasets = [
    {
      id: 1,
      name: 'COCO 2017',
      author: 'Microsoft',
      description: 'Common Objects in Context - Large-scale object detection dataset',
      images: 330000,
      classes: 80,
      downloads: 125000,
      stars: 4520,
      type: 'Object Detection',
      license: 'CC BY 4.0',
      thumbnail: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhc2V0JTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NjQ0MzA0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      trending: true
    },
    {
      id: 2,
      name: 'ImageNet-1K',
      author: 'Stanford',
      description: 'Large Visual Recognition Challenge dataset',
      images: 1281167,
      classes: 1000,
      downloads: 89000,
      stars: 3890,
      type: 'Classification',
      license: 'Non-commercial',
      thumbnail: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhc2V0JTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NjQ0MzA0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      trending: true
    },
    {
      id: 3,
      name: 'Cityscapes',
      author: 'Daimler AG',
      description: 'Urban street scenes for semantic segmentation',
      images: 25000,
      classes: 30,
      downloads: 45000,
      stars: 2340,
      type: 'Segmentation',
      license: 'Academic',
      thumbnail: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhc2V0JTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NjQ0MzA0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      trending: false
    },
    {
      id: 4,
      name: 'Open Images V7',
      author: 'Google',
      description: 'Diverse collection of annotated images',
      images: 9000000,
      classes: 600,
      downloads: 67000,
      stars: 4120,
      type: 'Object Detection',
      license: 'CC BY 4.0',
      thumbnail: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhc2V0JTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NjQ0MzA0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      trending: true
    },
    {
      id: 5,
      name: 'PASCAL VOC',
      author: 'University of Oxford',
      description: 'Visual Object Classes challenge dataset',
      images: 17125,
      classes: 20,
      downloads: 52000,
      stars: 2890,
      type: 'Object Detection',
      license: 'Non-commercial',
      thumbnail: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhc2V0JTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NjQ0MzA0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      trending: false
    },
    {
      id: 6,
      name: 'ADE20K',
      author: 'MIT CSAIL',
      description: 'Scene parsing and segmentation dataset',
      images: 25574,
      classes: 150,
      downloads: 34000,
      stars: 1890,
      type: 'Segmentation',
      license: 'CC BY-NC 4.0',
      thumbnail: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhc2V0JTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NjQ0MzA0ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      trending: false
    }
  ];

  const filters = [
    { id: 'type', name: 'Type', options: ['All', 'Object Detection', 'Classification', 'Segmentation'] },
    { id: 'size', name: 'Size', options: ['All', 'Small (<10K)', 'Medium (10K-100K)', 'Large (>100K)'] },
    { id: 'license', name: 'License', options: ['All', 'CC BY 4.0', 'Non-commercial', 'Academic'] }
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentPage="universe" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-hidden bg-gray-950 flex">
          {/* Left Sidebar - Filters */}
          <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-white">Filters</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-6">
                {filters.map((filter) => (
                  <div key={filter.id}>
                    <h4 className="text-gray-300 mb-3">{filter.name}</h4>
                    <div className="space-y-2">
                      {filter.options.map((option) => (
                        <label key={option} className="flex items-center gap-2 cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-gray-400 text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <div>
                  <h4 className="text-gray-300 mb-3">Minimum Images</h4>
                  <input
                    type="range"
                    min="0"
                    max="100000"
                    step="1000"
                    className="w-full"
                  />
                  <div className="flex justify-between text-gray-500 text-xs mt-1">
                    <span>0</span>
                    <span>100K+</span>
                  </div>
                </div>

                <button className="w-full px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors">
                  Reset Filters
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Search Header */}
            <div className="bg-gray-900 border-b border-gray-800 p-6">
              <h1 className="text-3xl text-white mb-4">Explore Universe</h1>
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                  <input
                    type="text"
                    placeholder="Search datasets, models, and more..."
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <select className="px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 focus:outline-none focus:border-blue-500">
                  <option>Most Popular</option>
                  <option>Most Downloaded</option>
                  <option>Newest</option>
                  <option>Most Stars</option>
                </select>
                <div className="flex gap-2 border border-gray-700 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-3 ${viewMode === 'grid' ? 'bg-gray-700 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'} transition-colors`}
                  >
                    <Grid size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-3 ${viewMode === 'list' ? 'bg-gray-700 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'} transition-colors`}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Dataset Grid */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* Trending Section */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="text-blue-400" size={20} />
                  <h2 className="text-xl text-white">Trending This Week</h2>
                </div>
                
                {viewMode === 'grid' ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {datasets
                      .filter(d => d.trending)
                      .map((dataset) => (
                        <div 
                          key={dataset.id}
                          className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-colors cursor-pointer group"
                        >
                          <div className="aspect-video bg-gray-800 overflow-hidden">
                            <ImageWithFallback 
                              src={dataset.thumbnail}
                              alt={dataset.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-white mb-1">{dataset.name}</h3>
                                <p className="text-gray-400 text-sm">by {dataset.author}</p>
                              </div>
                              <button className="p-1.5 hover:bg-gray-800 rounded text-gray-400 hover:text-yellow-400 transition-colors">
                                <Star size={18} />
                              </button>
                            </div>
                            
                            <p className="text-gray-400 text-sm mb-3 line-clamp-2">{dataset.description}</p>
                            
                            <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                              <span className="flex items-center gap-1">
                                <ImageIcon size={14} />
                                {dataset.images.toLocaleString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Database size={14} />
                                {dataset.classes} classes
                              </span>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3 text-gray-400 text-sm">
                                <span className="flex items-center gap-1">
                                  <Download size={14} />
                                  {(dataset.downloads / 1000).toFixed(0)}K
                                </span>
                                <span className="flex items-center gap-1">
                                  <Star size={14} />
                                  {(dataset.stars / 1000).toFixed(1)}K
                                </span>
                              </div>
                              <span className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-300">
                                {dataset.type}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {datasets
                      .filter(d => d.trending)
                      .map((dataset) => (
                        <div 
                          key={dataset.id}
                          className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-blue-500/50 transition-colors cursor-pointer"
                        >
                          <div className="flex gap-4">
                            <div className="w-32 h-24 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                              <ImageWithFallback 
                                src={dataset.thumbnail}
                                alt={dataset.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h3 className="text-white mb-1">{dataset.name}</h3>
                                  <p className="text-gray-400 text-sm">by {dataset.author}</p>
                                </div>
                                <span className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-300">
                                  {dataset.type}
                                </span>
                              </div>
                              <p className="text-gray-400 text-sm mb-2">{dataset.description}</p>
                              <div className="flex items-center gap-4 text-gray-400 text-sm">
                                <span>{dataset.images.toLocaleString()} images</span>
                                <span>•</span>
                                <span>{dataset.classes} classes</span>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                  <Download size={14} />
                                  {(dataset.downloads / 1000).toFixed(0)}K
                                </span>
                                <span className="flex items-center gap-1">
                                  <Star size={14} />
                                  {(dataset.stars / 1000).toFixed(1)}K
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* All Datasets */}
              <div>
                <h2 className="text-xl text-white mb-4">All Datasets</h2>
                
                {viewMode === 'grid' ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {datasets.map((dataset) => (
                      <div 
                        key={dataset.id}
                        className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-colors cursor-pointer group"
                      >
                        <div className="aspect-video bg-gray-800 overflow-hidden">
                          <ImageWithFallback 
                            src={dataset.thumbnail}
                            alt={dataset.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-white mb-1">{dataset.name}</h3>
                              <p className="text-gray-400 text-sm">by {dataset.author}</p>
                            </div>
                            <button className="p-1.5 hover:bg-gray-800 rounded text-gray-400 hover:text-yellow-400 transition-colors">
                              <Star size={18} />
                            </button>
                          </div>
                          
                          <p className="text-gray-400 text-sm mb-3 line-clamp-2">{dataset.description}</p>
                          
                          <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                            <span className="flex items-center gap-1">
                              <ImageIcon size={14} />
                              {dataset.images.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Database size={14} />
                              {dataset.classes} classes
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-gray-400 text-sm">
                              <span className="flex items-center gap-1">
                                <Download size={14} />
                                {(dataset.downloads / 1000).toFixed(0)}K
                              </span>
                              <span className="flex items-center gap-1">
                                <Star size={14} />
                                {(dataset.stars / 1000).toFixed(1)}K
                              </span>
                            </div>
                            <span className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-300">
                              {dataset.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {datasets.map((dataset) => (
                      <div 
                        key={dataset.id}
                        className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-blue-500/50 transition-colors cursor-pointer"
                      >
                        <div className="flex gap-4">
                          <div className="w-32 h-24 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                            <ImageWithFallback 
                              src={dataset.thumbnail}
                              alt={dataset.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-white mb-1">{dataset.name}</h3>
                                <p className="text-gray-400 text-sm">by {dataset.author}</p>
                              </div>
                              <span className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-300">
                                {dataset.type}
                              </span>
                            </div>
                            <p className="text-gray-400 text-sm mb-2">{dataset.description}</p>
                            <div className="flex items-center gap-4 text-gray-400 text-sm">
                              <span>{dataset.images.toLocaleString()} images</span>
                              <span>•</span>
                              <span>{dataset.classes} classes</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Download size={14} />
                                {(dataset.downloads / 1000).toFixed(0)}K
                              </span>
                              <span className="flex items-center gap-1">
                                <Star size={14} />
                                {(dataset.stars / 1000).toFixed(1)}K
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
