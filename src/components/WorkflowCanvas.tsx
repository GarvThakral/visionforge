import React, { useRef, useState, useCallback, useEffect } from 'react';
import { X } from 'lucide-react';

export interface WorkflowNode {
  id: string;
  type: string;
  name: string;
  icon: string;
  position: { x: number; y: number };
  config: Record<string, any>;
  inputs: number;
  outputs: number;
}

export interface WorkflowConnection {
  id: string;
  fromNode: string;
  fromOutput: number;
  toNode: string;
  toInput: number;
}

const GRID_SIZE = 40;

const isEditableTarget = (target: EventTarget | null) => {
  const element = target as HTMLElement | null;
  if (!element) return false;
  const tagName = element.tagName;
  return tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT' || element.isContentEditable;
};

interface WorkflowCanvasProps {
  nodes: WorkflowNode[];
  connections: WorkflowConnection[];
  onNodesChange: (nodes: WorkflowNode[]) => void;
  onConnectionsChange: (connections: WorkflowConnection[]) => void;
  onNodeSelect: (nodeId: string | null) => void;
  selectedNode: string | null;
  onAddNode: (type: string, position: { x: number; y: number }) => void;
}

export default function WorkflowCanvas({
  nodes,
  connections,
  onNodesChange,
  onConnectionsChange,
  onNodeSelect,
  selectedNode,
  onAddNode
}: WorkflowCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [draggingNode, setDraggingNode] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [connectingFrom, setConnectingFrom] = useState<{ nodeId: string; output: number } | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [, forceUpdate] = useState({});
  const hasCenteredRef = useRef(false);

  // Force re-render after nodes change to update port positions
  useEffect(() => {
    setTimeout(() => forceUpdate({}), 50);
  }, [nodes]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || hasCenteredRef.current) return;

    setPanOffset({
      x: Math.round(container.clientWidth / 2),
      y: Math.round(container.clientHeight / 2)
    });
    hasCenteredRef.current = true;
  }, []);

  const getNodeElement = useCallback((nodeId: string): HTMLElement | null => {
    return document.getElementById(`node-${nodeId}`);
  }, []);

  const getPortPosition = useCallback((nodeId: string, type: 'input' | 'output', index: number): { x: number; y: number } | null => {
    const nodeEl = getNodeElement(nodeId);
    const container = containerRef.current;
    
    if (!nodeEl || !container) return null;

    const portEl = nodeEl.querySelector(`[data-port="${type}-${index}"]`);
    if (!portEl) return null;

    const containerRect = container.getBoundingClientRect();
    const portRect = portEl.getBoundingClientRect();
    
    return {
      x: portRect.left + portRect.width / 2 - containerRect.left,
      y: portRect.top + portRect.height / 2 - containerRect.top
    };
  }, [getNodeElement]);

  const getMousePosition = useCallback((e: React.MouseEvent): { x: number; y: number } => {
    const container = containerRef.current;
    if (!container) return { x: 0, y: 0 };
    
    const rect = container.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }, []);

  const handleNodeMouseDown = useCallback((e: React.MouseEvent, nodeId: string) => {
    // Prevent dragging when clicking on ports or delete button
    const target = e.target as HTMLElement;
    if (target.closest('[data-port]') || target.closest('button')) {
      return;
    }

    e.stopPropagation();
    const pos = getMousePosition(e);
    const node = nodes.find(n => n.id === nodeId);
    
    if (!node) return;

    setDraggingNode(nodeId);
    setDragOffset({
      x: pos.x - (node.position.x + panOffset.x),
      y: pos.y - (node.position.y + panOffset.y)
    });
    onNodeSelect(nodeId);
  }, [nodes, panOffset, onNodeSelect, getMousePosition]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const pos = getMousePosition(e);
    setMousePos(pos);

    if (draggingNode) {
      const newX = pos.x - dragOffset.x - panOffset.x;
      const newY = pos.y - dragOffset.y - panOffset.y;

      const updatedNodes = nodes.map(node =>
        node.id === draggingNode
          ? { ...node, position: { x: newX, y: newY } }
          : node
      );
      onNodesChange(updatedNodes);
    } else if (isPanning) {
      const dx = e.clientX - panStart.x;
      const dy = e.clientY - panStart.y;
      
      setPanOffset(prev => ({
        x: prev.x + dx,
        y: prev.y + dy
      }));
      
      setPanStart({ x: e.clientX, y: e.clientY });
    }
  }, [draggingNode, dragOffset, nodes, onNodesChange, isPanning, panStart, panOffset, getMousePosition]);

  const handleMouseUp = useCallback(() => {
    setDraggingNode(null);
    setIsPanning(false);
  }, []);

  const handleOutputClick = useCallback((e: React.MouseEvent, nodeId: string, outputIndex: number) => {
    e.stopPropagation();
    setConnectingFrom({ nodeId, output: outputIndex });
  }, []);

  const handleInputClick = useCallback((e: React.MouseEvent, nodeId: string, inputIndex: number) => {
    e.stopPropagation();
    
    if (connectingFrom && connectingFrom.nodeId !== nodeId) {
      const newConnection: WorkflowConnection = {
        id: `${connectingFrom.nodeId}-${connectingFrom.output}-${nodeId}-${inputIndex}-${Date.now()}`,
        fromNode: connectingFrom.nodeId,
        fromOutput: connectingFrom.output,
        toNode: nodeId,
        toInput: inputIndex
      };
      
      // Remove any existing connection to this input
      const filteredConnections = connections.filter(
        c => !(c.toNode === nodeId && c.toInput === inputIndex)
      );
      
      onConnectionsChange([...filteredConnections, newConnection]);
      setTimeout(() => forceUpdate({}), 10);
    }
    
    setConnectingFrom(null);
  }, [connectingFrom, connections, onConnectionsChange]);

  const handleCanvasMouseDown = useCallback((e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    
    // Support middle mouse button (button === 1) or left click on canvas/grid for panning
    const isMiddleClick = e.button === 1;
    const isLeftClickOnCanvas = e.button === 0 && (target === containerRef.current || target.classList.contains('workflow-grid'));
    
    if (isMiddleClick || isLeftClickOnCanvas) {
      e.preventDefault(); // Prevent default middle-click behavior
      setIsPanning(true);
      setPanStart({ x: e.clientX, y: e.clientY });
      onNodeSelect(null);
      setConnectingFrom(null);
    }
  }, [onNodeSelect]);

  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const isCanvasClick = target === containerRef.current || target.classList.contains('workflow-grid');

    if (isCanvasClick) {
      onNodeSelect(null);
      setConnectingFrom(null);
    }
  }, [onNodeSelect]);

  // Handle mouse wheel for zooming (not implemented visually but ready for future enhancement)
  const handleWheel = useCallback((e: WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      setZoom(prev => Math.max(0.5, Math.min(2, prev + delta)));
    }
  }, []);

  // Add wheel event listener
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('wheel', handleWheel, { passive: false });
    
    // Prevent default middle-click scrolling
    const preventMiddleClick = (e: MouseEvent) => {
      if (e.button === 1) {
        e.preventDefault();
      }
    };
    
    container.addEventListener('mousedown', preventMiddleClick);

    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('mousedown', preventMiddleClick);
    };
  }, [handleWheel]);

  const deleteNodeById = useCallback((nodeId: string) => {
    const updatedNodes = nodes.filter(n => n.id !== nodeId);
    const updatedConnections = connections.filter(
      c => c.fromNode !== nodeId && c.toNode !== nodeId
    );

    onNodesChange(updatedNodes);
    onConnectionsChange(updatedConnections);

    if (selectedNode === nodeId) {
      onNodeSelect(null);
    }
  }, [nodes, connections, selectedNode, onNodesChange, onConnectionsChange, onNodeSelect]);

  const handleDeleteNode = useCallback((e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    deleteNodeById(nodeId);
  }, [deleteNodeById]);

  const handleDeleteConnection = useCallback((e: React.MouseEvent, connectionId: string) => {
    e.stopPropagation();
    const updatedConnections = connections.filter(c => c.id !== connectionId);
    onConnectionsChange(updatedConnections);
  }, [connections, onConnectionsChange]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const blockType = e.dataTransfer.getData('blockType');
    
    if (blockType && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      onAddNode(blockType, {
        x: x - panOffset.x,
        y: y - panOffset.y
      });
    }
  }, [onAddNode, panOffset]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }, []);

  const panBy = useCallback((dx: number, dy: number) => {
    setPanOffset(prev => ({
      x: prev.x + dx,
      y: prev.y + dy
    }));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditableTarget(e.target)) return;

      if (e.key === 'Escape') {
        onNodeSelect(null);
        setConnectingFrom(null);
        return;
      }

      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNode) {
        e.preventDefault();
        deleteNodeById(selectedNode);
        return;
      }

      const key = e.key.toLowerCase();
      const panStep = e.shiftKey ? 160 : 60;

      if (key === 'arrowleft' || key === 'a') {
        e.preventDefault();
        panBy(-panStep, 0);
      } else if (key === 'arrowright' || key === 'd') {
        e.preventDefault();
        panBy(panStep, 0);
      } else if (key === 'arrowup' || key === 'w') {
        e.preventDefault();
        panBy(0, -panStep);
      } else if (key === 'arrowdown' || key === 's') {
        e.preventDefault();
        panBy(0, panStep);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNode, deleteNodeById, onNodeSelect, panBy]);

  const renderConnection = useCallback((connection: WorkflowConnection) => {
    const fromPos = getPortPosition(connection.fromNode, 'output', connection.fromOutput);
    const toPos = getPortPosition(connection.toNode, 'input', connection.toInput);
    
    if (!fromPos || !toPos) return null;
    
    const dx = toPos.x - fromPos.x;
    const controlPointOffset = Math.min(Math.abs(dx) / 2, 100);
    
    const path = `M ${fromPos.x} ${fromPos.y} C ${fromPos.x + controlPointOffset} ${fromPos.y}, ${toPos.x - controlPointOffset} ${toPos.y}, ${toPos.x} ${toPos.y}`;
    
    return (
      <g key={connection.id}>
        {/* Invisible thicker path for easier clicking */}
        <path
          d={path}
          fill="none"
          stroke="transparent"
          strokeWidth="20"
          style={{ cursor: 'pointer' }}
          onClick={(e) => handleDeleteConnection(e, connection.id)}
        />
        {/* Visible path */}
        <path
          d={path}
          fill="none"
          stroke="url(#gradient-violet-fuchsia)"
          strokeWidth="3"
          style={{ pointerEvents: 'none' }}
        />
      </g>
    );
  }, [getPortPosition, handleDeleteConnection]);

  const renderTempConnection = useCallback(() => {
    if (!connectingFrom || !mousePos) return null;
    
    const fromPos = getPortPosition(connectingFrom.nodeId, 'output', connectingFrom.output);
    if (!fromPos) return null;
    
    const dx = mousePos.x - fromPos.x;
    const controlPointOffset = Math.min(Math.abs(dx) / 2, 100);
    
    const path = `M ${fromPos.x} ${fromPos.y} C ${fromPos.x + controlPointOffset} ${fromPos.y}, ${mousePos.x - controlPointOffset} ${mousePos.y}, ${mousePos.x} ${mousePos.y}`;
    
    return (
      <path
        d={path}
        fill="none"
        stroke="url(#gradient-violet-fuchsia)"
        strokeWidth="3"
        strokeDasharray="8,4"
        style={{ pointerEvents: 'none' }}
      />
    );
  }, [connectingFrom, mousePos, getPortPosition]);

  const gridOffsetX = ((panOffset.x % GRID_SIZE) + GRID_SIZE) % GRID_SIZE;
  const gridOffsetY = ((panOffset.y % GRID_SIZE) + GRID_SIZE) % GRID_SIZE;

  return (
    <div 
      ref={containerRef}
      className="flex-1 overflow-hidden bg-gray-950 relative"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onMouseDown={handleCanvasMouseDown}
      onClick={handleCanvasClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      style={{ cursor: isPanning ? 'grabbing' : draggingNode ? 'grabbing' : 'default' }}
    >
      {/* Grid Background */}
      <div 
        className="workflow-grid absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.05) 1px, transparent 1px)',
          backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
          backgroundPosition: `${gridOffsetX}px ${gridOffsetY}px`,
          pointerEvents: 'none'
        }}
      />

      {/* SVG Layer for connections */}
      <svg 
        className="absolute top-0 left-0"
        style={{ 
          width: '100%', 
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      >
        <defs>
          <linearGradient id="gradient-violet-fuchsia" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#D946EF" />
          </linearGradient>
        </defs>
        
        <g style={{ pointerEvents: 'auto' }}>
          {connections.map(renderConnection)}
          {renderTempConnection()}
        </g>
      </svg>

      {/* Nodes Layer */}
      <div className="relative" style={{ width: '100%', height: '100%', zIndex: 2 }}>
        {nodes.map((node) => (
          <div
            key={node.id}
            id={`node-${node.id}`}
            className={`absolute bg-gray-900 rounded-xl shadow-2xl transition-all ${
              selectedNode === node.id
                ? 'border-2 border-violet-500 ring-4 ring-violet-500/20'
                : 'border-2 border-gray-700 hover:border-gray-600'
            }`}
            style={{
              left: `${node.position.x + panOffset.x}px`,
              top: `${node.position.y + panOffset.y}px`,
              width: '220px',
              cursor: draggingNode === node.id ? 'grabbing' : 'grab'
            }}
            onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
          >
            {/* Delete button */}
            {selectedNode === node.id && (
              <button
                className="absolute -top-3 -right-3 w-7 h-7 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center text-white shadow-lg z-10 transition-colors"
                onClick={(e) => handleDeleteNode(e, node.id)}
              >
                <X size={16} />
              </button>
            )}

            {/* Node Content */}
            <div className="p-4">
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                  {node.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white truncate">{node.name}</div>
                  <div className="text-gray-400 text-xs truncate">{node.type}</div>
                </div>
              </div>

              {/* Ports */}
              <div className="space-y-2">
                {/* Input ports */}
                {node.inputs > 0 && (
                  <div className="space-y-2">
                    {Array.from({ length: node.inputs }).map((_, i) => (
                      <div key={`input-${i}`} className="flex items-center gap-2">
                        <div
                          data-port={`input-${i}`}
                          onClick={(e) => handleInputClick(e, node.id, i)}
                          className={`w-3 h-3 rounded-full border-2 transition-all flex-shrink-0 ${
                            connectingFrom 
                              ? 'border-violet-500 bg-violet-500/50 hover:scale-150 cursor-pointer' 
                              : 'border-gray-600 bg-gray-900 hover:border-violet-400 cursor-pointer'
                          }`}
                        />
                        <span className="text-gray-400 text-xs">Input {i + 1}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Output ports */}
                {node.outputs > 0 && (
                  <div className="space-y-2">
                    {Array.from({ length: node.outputs }).map((_, i) => (
                      <div key={`output-${i}`} className="flex items-center justify-end gap-2">
                        <span className="text-gray-400 text-xs">Output {i + 1}</span>
                        <div
                          data-port={`output-${i}`}
                          onClick={(e) => handleOutputClick(e, node.id, i)}
                          className="w-3 h-3 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-full hover:scale-150 transition-transform cursor-pointer flex-shrink-0"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Config preview */}
              {Object.keys(node.config).length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-800">
                  <div className="text-gray-500 text-xs space-y-1">
                    {Object.entries(node.config).slice(0, 2).map(([key, value]) => (
                      <div key={key} className="truncate">
                        <span className="text-gray-600">{key}:</span> {String(value)}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {nodes.length === 0 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10">
          <div className="text-gray-600 text-xl mb-3">🎯 Drag blocks from the left to start</div>
          <div className="space-y-1 text-gray-700 text-sm">
            <div>• Click outputs and inputs to connect nodes</div>
            <div>• Click on a connection to delete it</div>
            <div>• Left-click canvas or middle-click to pan around</div>
            <div>• Hold Ctrl/Cmd + scroll to zoom</div>
          </div>
        </div>
      )}

      {/* Connection hint */}
      {connectingFrom && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-violet-600 text-white rounded-lg shadow-lg z-50 pointer-events-none">
          Click an input port to connect
        </div>
      )}

      <div className="absolute bottom-4 right-4 bg-gray-900/80 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-300 shadow-lg pointer-events-none">
        <div className="text-gray-100 font-semibold mb-1">Hotkeys</div>
        <div>Pan: WASD / Arrow keys (Shift = faster)</div>
        <div>Esc: deselect • Del/Backspace: delete node</div>
      </div>
    </div>
  );
}
