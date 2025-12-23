import { useState, useCallback, useEffect } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  ZoomIn, ZoomOut, Move, Square, Pentagon, Circle, Tag, 
  Save, Undo, Redo, Trash2, Eye, EyeOff, ChevronLeft, ChevronRight,
  Search, Download, Upload, FolderOpen, X, Loader2, Pen, Lasso, MousePointer2,
  Grid3x3, Maximize2, RotateCcw, Sun, Contrast, Droplet
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import AnnotationCanvas, { Annotation } from '../components/AnnotationCanvas';
import ImageUploadModal from '../components/ImageUploadModal';

const SAM_API_URL = import.meta.env.VITE_SAM_API_URL || 'http://localhost:8000';

interface AnnotatorProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

interface ImageData {
  id: number;
  name: string;
  annotated: boolean;
  thumbnail: string;
  annotations: Annotation[];
  sessionId?: string | null;
  imageWidth?: number;
  imageHeight?: number;
}

export default function Annotator({ onNavigate, onLogout }: AnnotatorProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedTool, setSelectedTool] = useState<'move' | 'box' | 'polygon' | 'circle' | 'point' | 'pen' | 'lasso' | 'click'>('box');
  const [selectedClass, setSelectedClass] = useState('car');
  const [zoomLevel, setZoomLevel] = useState(100);
  const [selectedAnnotation, setSelectedAnnotation] = useState<string | null>(null);
  const [history, setHistory] = useState<Annotation[][]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [brushSize, setBrushSize] = useState(2);
  const [showGrid, setShowGrid] = useState(false);
  const [showControlsPanel, setShowControlsPanel] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);

  const classes = [
    { id: 'car', name: 'Car', color: '#3B82F6', count: 0 },
    { id: 'truck', name: 'Truck', color: '#10B981', count: 0 },
    { id: 'bus', name: 'Bus', color: '#F59E0B', count: 0 },
    { id: 'motorcycle', name: 'Motorcycle', color: '#EF4444', count: 0 },
    { id: 'bicycle', name: 'Bicycle', color: '#8B5CF6', count: 0 },
    { id: 'person', name: 'Person', color: '#EC4899', count: 0 },
    { id: 'traffic-light', name: 'Traffic Light', color: '#14B8A6', count: 0 },
    { id: 'stop-sign', name: 'Stop Sign', color: '#F97316', count: 0 }
  ];

  const [images, setImages] = useState<ImageData[]>(
    Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `image_${String(i + 1).padStart(4, '0')}.jpg`,
      annotated: false,
      thumbnail: 'https://images.unsplash.com/photo-1689486447690-af2be8daa35b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMGRldGVjdGlvbnxlbnwxfHx8fDE3NjQ0MzAyMjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      annotations: i === 0 ? [
        { id: '1', type: 'box', classId: 'car', points: [120, 200, 180, 100], visible: true },
        { id: '2', type: 'box', classId: 'person', points: [400, 250, 60, 140], visible: true },
        { id: '3', type: 'box', classId: 'truck', points: [600, 180, 220, 150], visible: true }
      ] : [],
      sessionId: null
    }))
  );

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const currentImage = images[currentImageIndex];

  const tools = [
    { id: 'move', icon: Move, name: 'Pan / Select (V)', key: 'v' },
    { id: 'box', icon: Square, name: 'Bounding Box (B)', key: 'b' },
    { id: 'polygon', icon: Pentagon, name: 'Polygon (P)', key: 'p' },
    { id: 'circle', icon: Circle, name: 'Circle (C)', key: 'c' },
    { id: 'point', icon: Tag, name: 'Keypoint (K)', key: 'k' },
    { id: 'pen', icon: Pen, name: 'Pen (N)', key: 'n' },
    { id: 'lasso', icon: Lasso, name: 'Lasso (L)', key: 'l' },
    { id: 'click', icon: MousePointer2, name: 'Click (M)', key: 'm' }
  ];

  // Update class counts
  const getClassCounts = useCallback(() => {
    const counts: Record<string, number> = {};
    currentImage.annotations.forEach(ann => {
      counts[ann.classId] = (counts[ann.classId] || 0) + 1;
    });
    return classes.map(cls => ({
      ...cls,
      count: counts[cls.id] || 0
    }));
  }, [currentImage.annotations]);

  const classesWithCounts = getClassCounts();

  const handleAnnotationsChange = useCallback((newAnnotations: Annotation[]) => {
    // Add to history
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(currentImage.annotations);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);

    // Update current image
    const updatedImages = images.map(img => 
      img.id === currentImage.id 
        ? { ...img, annotations: newAnnotations, annotated: newAnnotations.length > 0 }
        : img
    );
    setImages(updatedImages);
  }, [currentImage, images, history, historyIndex]);

  const handleUndo = () => {
    if (historyIndex > 0) {
      const previousAnnotations = history[historyIndex - 1];
      const updatedImages = images.map(img => 
        img.id === currentImage.id 
          ? { ...img, annotations: previousAnnotations }
          : img
      );
      setImages(updatedImages);
      setHistoryIndex(historyIndex - 1);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const nextAnnotations = history[historyIndex + 1];
      const updatedImages = images.map(img => 
        img.id === currentImage.id 
          ? { ...img, annotations: nextAnnotations }
          : img
      );
      setImages(updatedImages);
      setHistoryIndex(historyIndex + 1);
    }
  };

  const handleDeleteSelected = () => {
    if (selectedAnnotation) {
      const newAnnotations = currentImage.annotations.filter(a => a.id !== selectedAnnotation);
      handleAnnotationsChange(newAnnotations);
      setSelectedAnnotation(null);
    }
  };

  const handleToggleVisibility = (id: string) => {
    const newAnnotations = currentImage.annotations.map(a =>
      a.id === id ? { ...a, visible: !a.visible } : a
    );
    handleAnnotationsChange(newAnnotations);
  };

  const handleSave = () => {
    // Simulate saving
    const data = {
      image: currentImage.name,
      annotations: currentImage.annotations
    };
    console.log('Saving annotations:', data);
    
    // Download as JSON
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentImage.name}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getSelectedAnnotationInfo = () => {
    if (!selectedAnnotation) return null;
    const annotation = currentImage.annotations.find(a => a.id === selectedAnnotation);
    if (!annotation) return null;

    let info: any = {};
    switch (annotation.type) {
      case 'box':
        info = {
          x: Math.round(annotation.points[0]),
          y: Math.round(annotation.points[1]),
          width: Math.round(annotation.points[2]),
          height: Math.round(annotation.points[3])
        };
        break;
      case 'circle':
        info = {
          cx: Math.round(annotation.points[0]),
          cy: Math.round(annotation.points[1]),
          radius: Math.round(annotation.points[2])
        };
        break;
      case 'point':
        info = {
          x: Math.round(annotation.points[0]),
          y: Math.round(annotation.points[1])
        };
        break;
      case 'polygon':
        info = {
          points: annotation.points.length / 2
        };
        break;
    }
    return info;
  };

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Safety check for e.key
    if (!e.key) return;
    
    // Tool shortcuts
    const tool = tools.find(t => t.key === e.key.toLowerCase());
    if (tool) {
      setSelectedTool(tool.id as any);
      e.preventDefault();
      return;
    }

    // Other shortcuts
    if (e.key === 'Delete' || e.key === 'Backspace') {
      handleDeleteSelected();
      e.preventDefault();
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      handleUndo();
      e.preventDefault();
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'y') {
      handleRedo();
      e.preventDefault();
    } else if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      handleSave();
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      setCurrentImageIndex(prev => Math.max(0, prev - 1));
      e.preventDefault();
    } else if (e.key === 'ArrowRight') {
      setCurrentImageIndex(prev => Math.min(images.length - 1, prev + 1));
      e.preventDefault();
    }
  }, [tools, selectedAnnotation, currentImage, images, history, historyIndex]);

  // Add keyboard event listener
  useEffect(() => {
    const handler = (e: KeyboardEvent) => handleKeyDown(e);
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleKeyDown]);

  const handleImageUpload = useCallback(async (uploadedFiles: { name: string; previewUrl: string; file: File }[]) => {
    const createdImages: ImageData[] = [];

    for (const file of uploadedFiles) {
      try {
        const formData = new FormData();
        formData.append('file', file.file);

        const response = await fetch(`${SAM_API_URL}/upload`, {
          method: 'POST',
          body: formData
        });

        if (!response.ok) {
          throw new Error(`Upload failed with status ${response.status}`);
        }

        const data = await response.json();

        if (!data.success || !data.session_id) {
          throw new Error(data.message || 'Upload failed');
        }

        createdImages.push({
          id: images.length + createdImages.length + 1,
          name: file.name,
          annotated: false,
          thumbnail: file.previewUrl,
          annotations: [],
          sessionId: data.session_id,
          imageWidth: data.image_width,
          imageHeight: data.image_height
        });
      } catch (error) {
        console.error('Image upload failed', error);
        alert(`Failed to upload ${file.name} to SAM server: ${(error as Error).message}`);
      }
    }

    if (createdImages.length > 0) {
      const startIndex = images.length;
      setImages([...images, ...createdImages]);
      setCurrentImageIndex(startIndex);
    }
  }, [images]);

  const handleSmartAnnotate = useCallback(async (pos: { x: number; y: number }) => {
    if (!currentImage.sessionId) {
      alert('Please upload an image via "Upload Images" to enable SAM annotations.');
      return;
    }

    try {
      const response = await fetch(`${SAM_API_URL}/predict/point`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: currentImage.sessionId,
          x: pos.x,
          y: pos.y,
          label: 1
        })
      });

      if (!response.ok) {
        throw new Error(`Prediction failed with status ${response.status}`);
      }

      const data = await response.json();

      if (!data.success || !data.polygon) {
        throw new Error(data.message || 'No polygon returned from model');
      }

      const points = Array.isArray(data.polygon)
        ? (data.polygon as Array<[number, number]>).flatMap(([px, py]) => [px, py])
        : [];

      if (points.length < 6) {
        throw new Error('Returned polygon is invalid');
      }

      const newAnnotation: Annotation = {
        id: Date.now().toString(),
        type: 'polygon',
        classId: selectedClass,
        points,
        visible: true
      };

      handleAnnotationsChange([...currentImage.annotations, newAnnotation]);
    } catch (error) {
      console.error('Prediction error', error);
      alert(`Failed to generate annotation: ${(error as Error).message}`);
    }
  }, [currentImage, selectedClass, handleAnnotationsChange]);

  return (
    <div className="flex h-screen overflow-hidden">
      {showUploadModal && (
        <ImageUploadModal
          onUpload={handleImageUpload}
          onClose={() => setShowUploadModal(false)}
        />
      )}
      <Sidebar 
        currentPage="annotator" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-hidden bg-gray-950 flex">
          {/* Left Panel - Image Browser */}
          <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
            <div className="p-4 border-b border-gray-800">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input
                  type="text"
                  placeholder="Search images..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
                />
              </div>
              
              <button
                onClick={() => setShowUploadModal(true)}
                className="w-full mb-4 px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20"
              >
                <Upload size={16} />
                Upload Images
              </button>
              
              <div className="text-sm text-gray-400">
                {images.filter(img => img.annotated).length} / {images.length} annotated
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2 scroll-smooth">{images.map((image, index) => (
                <div
                  key={image.id}
                  onClick={() => {
                    setCurrentImageIndex(index);
                    setSelectedAnnotation(null);
                  }}
                  className={`relative rounded-lg overflow-hidden cursor-pointer border-2 transition-all duration-200 hover:scale-[1.02] ${
                    currentImageIndex === index
                      ? 'border-violet-500 ring-2 ring-violet-500/20 shadow-lg shadow-violet-500/10'
                      : 'border-transparent hover:border-gray-700'
                  }`}
                >
                  <ImageWithFallback 
                    src={image.thumbnail}
                    alt={image.name}
                    className="w-full aspect-video object-cover"
                  />
                  {image.annotated && (
                    <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full"></div>
                  )}
                  {image.annotations.length > 0 && (
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 backdrop-blur-sm rounded text-white text-xs">
                      {image.annotations.length}
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                    <div className="text-white text-xs truncate">{image.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center Panel - Canvas */}
          <div className="flex-1 flex flex-col bg-gray-950">
            {/* Toolbar */}
            <div className="bg-gray-900 border-b border-gray-800 p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* Navigation */}
                <button 
                  onClick={() => setCurrentImageIndex(Math.max(0, currentImageIndex - 1))}
                  disabled={currentImageIndex === 0}
                  className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors disabled:opacity-30"
                >
                  <ChevronLeft size={20} />
                </button>
                <span className="text-gray-300 text-sm px-2">
                  {currentImageIndex + 1} / {images.length}
                </span>
                <button 
                  onClick={() => setCurrentImageIndex(Math.min(images.length - 1, currentImageIndex + 1))}
                  disabled={currentImageIndex === images.length - 1}
                  className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors disabled:opacity-30"
                >
                  <ChevronRight size={20} />
                </button>

                <div className="w-px h-6 bg-gray-700 mx-2"></div>

                {/* Tools */}
                {tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.id}
                      onClick={() => setSelectedTool(tool.id as any)}
                      className={`p-2 rounded-lg transition-colors ${
                        selectedTool === tool.id
                          ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }`}
                      title={tool.name}
                    >
                      <Icon size={20} />
                    </button>
                  );
                })}

                <div className="w-px h-6 bg-gray-700 mx-2"></div>

                {/* Actions */}
                <button 
                  onClick={handleUndo}
                  disabled={historyIndex <= 0}
                  className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors disabled:opacity-30" 
                  title="Undo (Ctrl+Z)"
                >
                  <Undo size={20} />
                </button>
                <button 
                  onClick={handleRedo}
                  disabled={historyIndex >= history.length - 1}
                  className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors disabled:opacity-30" 
                  title="Redo (Ctrl+Y)"
                >
                  <Redo size={20} />
                </button>
                <button 
                  onClick={handleDeleteSelected}
                  disabled={!selectedAnnotation}
                  className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors disabled:opacity-30" 
                  title="Delete (Del)"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {/* Zoom Controls */}
                <button 
                  onClick={() => setZoomLevel(Math.max(25, zoomLevel - 25))}
                  className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
                  title="Zoom Out"
                >
                  <ZoomOut size={20} />
                </button>
                <span className="text-gray-300 text-sm px-2 w-16 text-center">{zoomLevel}%</span>
                <button 
                  onClick={() => setZoomLevel(Math.min(400, zoomLevel + 25))}
                  className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
                  title="Zoom In"
                >
                  <ZoomIn size={20} />
                </button>
                <button 
                  onClick={() => setZoomLevel(100)}
                  className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
                  title="Reset Zoom"
                >
                  <Maximize2 size={20} />
                </button>

                <div className="w-px h-6 bg-gray-700 mx-2"></div>

                {/* Grid Toggle */}
                <button 
                  onClick={() => setShowGrid(!showGrid)}
                  className={`p-2 rounded-lg transition-colors ${showGrid ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                  title="Toggle Grid"
                >
                  <Grid3x3 size={20} />
                </button>

                {/* Controls Panel Toggle */}
                <button 
                  onClick={() => setShowControlsPanel(!showControlsPanel)}
                  className={`p-2 rounded-lg transition-colors ${showControlsPanel ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
                  title="Advanced Controls"
                >
                  <Sun size={20} />
                </button>

                <div className="w-px h-6 bg-gray-700 mx-2"></div>

                {/* Save */}
                <button 
                  onClick={handleSave}
                  className="px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-colors flex items-center gap-2"
                >
                  <Download size={18} />
                  Export
                </button>
              </div>
            </div>

            {/* Advanced Controls Panel */}
            {showControlsPanel && (
              <div className="bg-gray-900 border-b border-gray-800 p-3 space-y-3">
                <div className="grid grid-cols-3 gap-4">
                  {/* Brush Size Control */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-400 flex items-center gap-2">
                        <Droplet size={16} />
                        Brush Size
                      </label>
                      <span className="text-xs text-gray-500">{brushSize}px</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="20"
                      value={brushSize}
                      onChange={(e) => setBrushSize(Number(e.target.value))}
                      className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-violet-600"
                    />
                  </div>

                  {/* Brightness Control */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-400 flex items-center gap-2">
                        <Sun size={16} />
                        Brightness
                      </label>
                      <span className="text-xs text-gray-500">{brightness}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="150"
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-violet-600"
                    />
                  </div>

                  {/* Contrast Control */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-400 flex items-center gap-2">
                        <Contrast size={16} />
                        Contrast
                      </label>
                      <span className="text-xs text-gray-500">{contrast}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="150"
                      value={contrast}
                      onChange={(e) => setContrast(Number(e.target.value))}
                      className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-violet-600"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setBrushSize(2);
                      setBrightness(100);
                      setContrast(100);
                    }}
                    className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg text-sm transition-colors flex items-center gap-2"
                  >
                    <RotateCcw size={14} />
                    Reset Controls
                  </button>
                </div>
              </div>
            )}

            {/* Canvas Area */}
            <div 
              className="flex-1 overflow-auto p-8 flex items-center justify-center bg-gray-950"
              style={{
                filter: `brightness(${brightness}%) contrast(${contrast}%)`
              }}
            >
              <AnnotationCanvas
                imageSrc={currentImage.thumbnail}
                annotations={currentImage.annotations}
                selectedTool={selectedTool}
                selectedClass={selectedClass}
                classes={classes}
                onAnnotationsChange={handleAnnotationsChange}
                onAnnotationSelect={setSelectedAnnotation}
                selectedAnnotation={selectedAnnotation}
                zoom={zoomLevel}
                showGrid={showGrid}
                brushSize={brushSize}
                onSmartAnnotate={handleSmartAnnotate}
              />
            </div>

            {/* Status Bar */}
            <div className="bg-gray-900 border-t border-gray-800 px-4 py-2 flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <span className="text-gray-400">{currentImage.name}</span>
                <span className="text-gray-600">•</span>
                <span className="text-gray-400">Tool: {tools.find(t => t.id === selectedTool)?.name}</span>
              </div>
              <div className="text-gray-400">
                {currentImage.annotations.filter(a => a.visible).length} annotations
              </div>
            </div>
          </div>

          {/* Right Panel - Properties */}
          <div className="w-80 bg-gray-900 border-l border-gray-800 flex flex-col">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-white">Classes</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {classesWithCounts.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => setSelectedClass(cls.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border transition-colors ${
                    selectedClass === cls.id
                      ? 'border-violet-500 bg-violet-600/10 ring-2 ring-violet-500/20'
                      : 'border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: cls.color }}
                    ></div>
                    <span className="text-white">{cls.name}</span>
                  </div>
                  <span className="text-gray-400 text-sm">{cls.count}</span>
                </button>
              ))}
            </div>

            <div className="p-4 border-t border-gray-800 space-y-4">
              <div>
                <h3 className="text-white mb-3">Current Annotations</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {currentImage.annotations.length === 0 ? (
                    <div className="text-gray-500 text-sm text-center py-4">
                      No annotations yet
                    </div>
                  ) : (
                    currentImage.annotations.map((annotation) => {
                      const classInfo = classes.find(c => c.id === annotation.classId);
                      return (
                        <div 
                          key={annotation.id} 
                          onClick={() => setSelectedAnnotation(annotation.id)}
                          className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                            selectedAnnotation === annotation.id
                              ? 'bg-violet-600/20 border border-violet-500'
                              : 'bg-gray-800 hover:bg-gray-700'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded"
                              style={{ backgroundColor: classInfo?.color }}
                            ></div>
                            <span className="text-gray-300 text-sm">{classInfo?.name}</span>
                            <span className="text-gray-500 text-xs">({annotation.type})</span>
                          </div>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleVisibility(annotation.id);
                            }}
                            className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-white transition-colors"
                          >
                            {annotation.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {selectedAnnotation && (
                <div>
                  <h4 className="text-white mb-2 text-sm">Properties</h4>
                  <div className="space-y-2 text-sm bg-gray-800 rounded-lg p-3">
                    {Object.entries(getSelectedAnnotationInfo() || {}).map(([key, value]) => (
                      <div key={key} className="flex justify-between text-gray-400">
                        <span className="capitalize">{key}:</span>
                        <span className="text-white">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-gray-800">
                <h4 className="text-white mb-2 text-sm">Keyboard Shortcuts</h4>
                <div className="space-y-1 text-xs text-gray-400">
                  <div className="flex justify-between">
                    <span>Move/Select:</span>
                    <span className="text-gray-500">V</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Box:</span>
                    <span className="text-gray-500">B</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Polygon:</span>
                    <span className="text-gray-500">P (double-click to finish)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pen Tool:</span>
                    <span className="text-gray-500">N (drag to draw)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lasso:</span>
                    <span className="text-gray-500">L (drag to select)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Click Annotate:</span>
                    <span className="text-gray-500">M (smart select)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delete:</span>
                    <span className="text-gray-500">Del / Backspace</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Navigate:</span>
                    <span className="text-gray-500">← →</span>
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
