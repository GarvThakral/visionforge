import React, { useRef, useEffect, useState, useCallback } from 'react';

export interface Annotation {
  id: string;
  type: 'box' | 'polygon' | 'circle' | 'point' | 'pen' | 'lasso';
  classId: string;
  points: number[]; // For box: [x, y, width, height], polygon: [x1, y1, x2, y2, ...], circle: [cx, cy, radius], point: [x, y], pen/lasso: [x1, y1, x2, y2, ...]
  visible: boolean;
  opacity?: number;
}

interface AnnotationCanvasProps {
  imageSrc: string;
  annotations: Annotation[];
  selectedTool: 'move' | 'box' | 'polygon' | 'circle' | 'point' | 'pen' | 'lasso' | 'click';
  selectedClass: string;
  classes: Array<{ id: string; color: string; name: string }>;
  onAnnotationsChange: (annotations: Annotation[]) => void;
  onAnnotationSelect: (id: string | null) => void;
  selectedAnnotation: string | null;
  zoom: number;
  brushSize?: number;
  showGrid?: boolean;
  snapToGrid?: boolean;
  gridSize?: number;
  onSmartAnnotate?: (pos: { x: number; y: number }) => void;
}

export default function AnnotationCanvas({
  imageSrc,
  annotations,
  selectedTool,
  selectedClass,
  classes,
  onAnnotationsChange,
  onAnnotationSelect,
  selectedAnnotation,
  zoom,
  brushSize = 2,
  showGrid = false,
  snapToGrid = false,
  gridSize = 20,
  onSmartAnnotate
}: AnnotationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentDraw, setCurrentDraw] = useState<number[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [dragAnnotationId, setDragAnnotationId] = useState<string | null>(null);
  const [resizeHandle, setResizeHandle] = useState<string | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [clickPoints, setClickPoints] = useState<number[]>([]);

  // Load image
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImageSize({ width: img.width, height: img.height });
      imageRef.current = img;
      drawCanvas();
    };
    img.src = imageSrc;
  }, [imageSrc]);

  // Draw canvas whenever dependencies change
  useEffect(() => {
    drawCanvas();
  }, [annotations, selectedAnnotation, imageSize, currentDraw, zoom]);

  const getMousePos = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / (zoom / 100),
      y: (e.clientY - rect.top) / (zoom / 100)
    };
  }, [zoom]);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !imageRef.current) return;

    // Set canvas size
    canvas.width = imageSize.width;
    canvas.height = imageSize.height;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw image
    ctx.drawImage(imageRef.current, 0, 0);

    // Draw all annotations
    annotations.forEach((annotation) => {
      if (!annotation.visible) return;

      const classInfo = classes.find(c => c.id === annotation.classId);
      const color = classInfo?.color || '#3B82F6';
      const isSelected = annotation.id === selectedAnnotation;

      ctx.strokeStyle = isSelected ? '#FFFFFF' : color;
      ctx.lineWidth = isSelected ? 3 : 2;
      ctx.fillStyle = `${color}33`;

      switch (annotation.type) {
        case 'box':
          const [x, y, w, h] = annotation.points;
          ctx.fillRect(x, y, w, h);
          ctx.strokeRect(x, y, w, h);
          
          // Draw resize handles if selected
          if (isSelected) {
            ctx.fillStyle = '#FFFFFF';
            const handleSize = 8;
            // Corners
            ctx.fillRect(x - handleSize/2, y - handleSize/2, handleSize, handleSize);
            ctx.fillRect(x + w - handleSize/2, y - handleSize/2, handleSize, handleSize);
            ctx.fillRect(x - handleSize/2, y + h - handleSize/2, handleSize, handleSize);
            ctx.fillRect(x + w - handleSize/2, y + h - handleSize/2, handleSize, handleSize);
            // Edges
            ctx.fillRect(x + w/2 - handleSize/2, y - handleSize/2, handleSize, handleSize);
            ctx.fillRect(x + w/2 - handleSize/2, y + h - handleSize/2, handleSize, handleSize);
            ctx.fillRect(x - handleSize/2, y + h/2 - handleSize/2, handleSize, handleSize);
            ctx.fillRect(x + w - handleSize/2, y + h/2 - handleSize/2, handleSize, handleSize);
          }
          
          // Draw label
          if (classInfo) {
            ctx.fillStyle = color;
            ctx.fillRect(x, y - 24, ctx.measureText(classInfo.name).width + 12, 24);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '14px sans-serif';
            ctx.fillText(classInfo.name, x + 6, y - 6);
          }
          break;

        case 'polygon':
          if (annotation.points.length >= 6) {
            ctx.beginPath();
            ctx.moveTo(annotation.points[0], annotation.points[1]);
            for (let i = 2; i < annotation.points.length; i += 2) {
              ctx.lineTo(annotation.points[i], annotation.points[i + 1]);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Draw vertices if selected
            if (isSelected) {
              ctx.fillStyle = '#FFFFFF';
              for (let i = 0; i < annotation.points.length; i += 2) {
                ctx.beginPath();
                ctx.arc(annotation.points[i], annotation.points[i + 1], 5, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
          break;

        case 'circle':
          const [cx, cy, radius] = annotation.points;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          if (isSelected) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(cx + radius - 4, cy - 4, 8, 8);
          }
          break;

        case 'point':
          const [px, py] = annotation.points;
          ctx.fillStyle = color;
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, isSelected ? 8 : 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          break;

        case 'pen':
        case 'lasso':
          if (annotation.points.length >= 4) {
            ctx.beginPath();
            ctx.moveTo(annotation.points[0], annotation.points[1]);
            for (let i = 2; i < annotation.points.length; i += 2) {
              ctx.lineTo(annotation.points[i], annotation.points[i + 1]);
            }
            ctx.stroke();
          }
          break;
      }
    });

    // Draw current drawing
    if (currentDraw.length > 0) {
      const classInfo = classes.find(c => c.id === selectedClass);
      const color = classInfo?.color || '#3B82F6';
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.fillStyle = `${color}33`;

      switch (selectedTool) {
        case 'box':
          if (currentDraw.length === 4) {
            const [x, y, w, h] = currentDraw;
            ctx.fillRect(x, y, w, h);
            ctx.strokeRect(x, y, w, h);
          }
          break;

        case 'polygon':
          if (currentDraw.length >= 2) {
            ctx.beginPath();
            ctx.moveTo(currentDraw[0], currentDraw[1]);
            for (let i = 2; i < currentDraw.length; i += 2) {
              ctx.lineTo(currentDraw[i], currentDraw[i + 1]);
            }
            ctx.stroke();

            // Draw vertices
            ctx.fillStyle = color;
            for (let i = 0; i < currentDraw.length; i += 2) {
              ctx.beginPath();
              ctx.arc(currentDraw[i], currentDraw[i + 1], 4, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          break;

        case 'circle':
          if (currentDraw.length === 3) {
            const [cx, cy, radius] = currentDraw;
            ctx.beginPath();
            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          break;

        case 'pen':
        case 'lasso':
          if (currentDraw.length >= 4) {
            ctx.beginPath();
            ctx.moveTo(currentDraw[0], currentDraw[1]);
            for (let i = 2; i < currentDraw.length; i += 2) {
              ctx.lineTo(currentDraw[i], currentDraw[i + 1]);
            }
            ctx.stroke();
          }
          break;
      }
    }
  }, [annotations, selectedAnnotation, imageSize, currentDraw, classes, selectedClass, selectedTool, zoom]);

  const getResizeHandle = (x: number, y: number, annotation: Annotation): string | null => {
    if (annotation.type !== 'box') return null;
    
    const [bx, by, bw, bh] = annotation.points;
    const handleSize = 12;
    
    const handles = {
      'nw': { x: bx, y: by },
      'n': { x: bx + bw/2, y: by },
      'ne': { x: bx + bw, y: by },
      'e': { x: bx + bw, y: by + bh/2 },
      'se': { x: bx + bw, y: by + bh },
      's': { x: bx + bw/2, y: by + bh },
      'sw': { x: bx, y: by + bh },
      'w': { x: bx, y: by + bh/2 },
    };
    
    for (const [handle, pos] of Object.entries(handles)) {
      if (Math.abs(x - pos.x) < handleSize && Math.abs(y - pos.y) < handleSize) {
        return handle;
      }
    }
    
    return null;
  };

  const isPointInAnnotation = (x: number, y: number, annotation: Annotation): boolean => {
    switch (annotation.type) {
      case 'box':
        const [bx, by, bw, bh] = annotation.points;
        return x >= bx && x <= bx + bw && y >= by && y <= by + bh;
      
      case 'circle':
        const [cx, cy, radius] = annotation.points;
        const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
        return dist <= radius;
      
      case 'polygon':
        // Simple point-in-polygon check
        let inside = false;
        for (let i = 0, j = annotation.points.length - 2; i < annotation.points.length; j = i, i += 2) {
          const xi = annotation.points[i];
          const yi = annotation.points[i + 1];
          const xj = annotation.points[j];
          const yj = annotation.points[j + 1];
          
          if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) {
            inside = !inside;
          }
        }
        return inside;
      
      case 'point':
        const [px, py] = annotation.points;
        return Math.sqrt((x - px) ** 2 + (y - py) ** 2) <= 10;
      
      default:
        return false;
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const pos = getMousePos(e);
    
    if (selectedTool === 'move') {
      // Check for annotation selection or drag
      const clickedAnnotation = [...annotations].reverse().find(a => 
        a.visible && isPointInAnnotation(pos.x, pos.y, a)
      );
      
      if (clickedAnnotation) {
        onAnnotationSelect(clickedAnnotation.id);
        setIsDragging(true);
        setDragStart(pos);
        setDragAnnotationId(clickedAnnotation.id);
      } else {
        onAnnotationSelect(null);
      }
    } else if (selectedTool === 'click') {
      if (onSmartAnnotate) {
        onSmartAnnotate(pos);
      } else {
        // Fallback: quick box if no smart handler is provided
        const boxSize = 80;
        const newAnnotation: Annotation = {
          id: Date.now().toString(),
          type: 'box',
          classId: selectedClass,
          points: [pos.x - boxSize/2, pos.y - boxSize/2, boxSize, boxSize],
          visible: true
        };
        onAnnotationsChange([...annotations, newAnnotation]);
      }
      return;
    } else if (selectedTool === 'box') {
      setIsDrawing(true);
      setCurrentDraw([pos.x, pos.y, 0, 0]);
    } else if (selectedTool === 'polygon') {
      if (!isDrawing) {
        setIsDrawing(true);
        setCurrentDraw([pos.x, pos.y]);
      } else {
        setCurrentDraw([...currentDraw, pos.x, pos.y]);
      }
    } else if (selectedTool === 'circle') {
      setIsDrawing(true);
      setCurrentDraw([pos.x, pos.y, 0]);
    } else if (selectedTool === 'point') {
      const newAnnotation: Annotation = {
        id: Date.now().toString(),
        type: 'point',
        classId: selectedClass,
        points: [pos.x, pos.y],
        visible: true
      };
      onAnnotationsChange([...annotations, newAnnotation]);
    } else if (selectedTool === 'pen' || selectedTool === 'lasso') {
      setIsDrawing(true);
      setCurrentDraw([pos.x, pos.y]);
    }
    
    // Check for resize handle
    if (selectedAnnotation && selectedTool === 'move') {
      const annotation = annotations.find(a => a.id === selectedAnnotation);
      if (annotation) {
        const handle = getResizeHandle(pos.x, pos.y, annotation);
        if (handle) {
          setResizeHandle(handle);
          setDragStart(pos);
          e.stopPropagation();
        }
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const pos = getMousePos(e);
    
    if (isDragging && dragStart && dragAnnotationId) {
      const dx = pos.x - dragStart.x;
      const dy = pos.y - dragStart.y;
      
      const updatedAnnotations = annotations.map(a => {
        if (a.id === dragAnnotationId) {
          const newPoints = [...a.points];
          
          switch (a.type) {
            case 'box':
              newPoints[0] += dx;
              newPoints[1] += dy;
              break;
            case 'circle':
              newPoints[0] += dx;
              newPoints[1] += dy;
              break;
            case 'polygon':
            case 'point':
              for (let i = 0; i < newPoints.length; i += 2) {
                newPoints[i] += dx;
                newPoints[i + 1] += dy;
              }
              break;
          }
          
          return { ...a, points: newPoints };
        }
        return a;
      });
      
      onAnnotationsChange(updatedAnnotations);
      setDragStart(pos);
    } else if (resizeHandle && dragStart && selectedAnnotation) {
      const annotation = annotations.find(a => a.id === selectedAnnotation);
      if (annotation && annotation.type === 'box') {
        const [x, y, w, h] = annotation.points;
        let newX = x, newY = y, newW = w, newH = h;
        
        switch (resizeHandle) {
          case 'nw':
            newX = pos.x;
            newY = pos.y;
            newW = w + (x - pos.x);
            newH = h + (y - pos.y);
            break;
          case 'n':
            newY = pos.y;
            newH = h + (y - pos.y);
            break;
          case 'ne':
            newY = pos.y;
            newW = pos.x - x;
            newH = h + (y - pos.y);
            break;
          case 'e':
            newW = pos.x - x;
            break;
          case 'se':
            newW = pos.x - x;
            newH = pos.y - y;
            break;
          case 's':
            newH = pos.y - y;
            break;
          case 'sw':
            newX = pos.x;
            newW = w + (x - pos.x);
            newH = pos.y - y;
            break;
          case 'w':
            newX = pos.x;
            newW = w + (x - pos.x);
            break;
        }
        
        // Ensure minimum size
        if (newW < 10) newW = 10;
        if (newH < 10) newH = 10;
        
        const updatedAnnotations = annotations.map(a => 
          a.id === selectedAnnotation 
            ? { ...a, points: [newX, newY, newW, newH] }
            : a
        );
        
        onAnnotationsChange(updatedAnnotations);
      }
    } else if (isDrawing && currentDraw.length > 0) {
      if (selectedTool === 'box') {
        const [startX, startY] = currentDraw;
        const width = pos.x - startX;
        const height = pos.y - startY;
        setCurrentDraw([startX, startY, width, height]);
      } else if (selectedTool === 'circle') {
        const [cx, cy] = currentDraw;
        const radius = Math.sqrt((pos.x - cx) ** 2 + (pos.y - cy) ** 2);
        setCurrentDraw([cx, cy, radius]);
      } else if (selectedTool === 'pen' || selectedTool === 'lasso') {
        setCurrentDraw([...currentDraw, pos.x, pos.y]);
      }
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDrawing && selectedTool !== 'polygon') {
      if (currentDraw.length > 0) {
        const newAnnotation: Annotation = {
          id: Date.now().toString(),
          type: selectedTool as 'box' | 'circle' | 'pen' | 'lasso',
          classId: selectedClass,
          points: currentDraw,
          visible: true
        };
        
        // Only add if annotation has minimum size
        if (selectedTool === 'box' && (Math.abs(currentDraw[2]) > 10 && Math.abs(currentDraw[3]) > 10)) {
          onAnnotationsChange([...annotations, newAnnotation]);
        } else if (selectedTool === 'circle' && currentDraw[2] > 10) {
          onAnnotationsChange([...annotations, newAnnotation]);
        } else if (selectedTool === 'pen' || selectedTool === 'lasso') {
          onAnnotationsChange([...annotations, newAnnotation]);
        }
      }
      
      setIsDrawing(false);
      setCurrentDraw([]);
    }
    
    setIsDragging(false);
    setDragStart(null);
    setDragAnnotationId(null);
    setResizeHandle(null);
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (selectedTool === 'polygon' && isDrawing && currentDraw.length >= 6) {
      const newAnnotation: Annotation = {
        id: Date.now().toString(),
        type: 'polygon',
        classId: selectedClass,
        points: currentDraw,
        visible: true
      };
      onAnnotationsChange([...annotations, newAnnotation]);
      setIsDrawing(false);
      setCurrentDraw([]);
    }
  };

  return (
    <div ref={containerRef} className="inline-block">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onDoubleClick={handleDoubleClick}
        style={{
          cursor: selectedTool === 'move' ? 'move' : 'crosshair',
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'top left'
        }}
        className="rounded-lg"
      />
    </div>
  );
}
