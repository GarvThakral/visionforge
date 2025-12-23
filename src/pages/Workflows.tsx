import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import { 
  Plus, Upload, Database, Cpu, Rocket, Tag, Filter, 
  Image as ImageIcon, Play, Settings as SettingsIcon, Download, Save, Trash2
} from 'lucide-react';
import WorkflowCanvas, { WorkflowNode, WorkflowConnection } from '../components/WorkflowCanvas';

interface WorkflowsProps {
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

interface BlockDefinition {
  id: string;
  icon: string;
  name: string;
  category: string;
  inputs: number;
  outputs: number;
  defaultConfig: Record<string, any>;
}

export default function Workflows({ onNavigate, onLogout }: WorkflowsProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [nodes, setNodes] = useState<WorkflowNode[]>([]);
  const [connections, setConnections] = useState<WorkflowConnection[]>([]);
  const [nodeConfig, setNodeConfig] = useState<Record<string, any>>({});

  const workflowBlocks: BlockDefinition[] = [
    { id: 'upload', icon: '📤', name: 'Upload Data', category: 'Input', inputs: 0, outputs: 1, defaultConfig: {} },
    { id: 'dataset', icon: '🗄️', name: 'Dataset', category: 'Input', inputs: 0, outputs: 1, defaultConfig: { size: 1000 } },
    { id: 'webhook', icon: '🔗', name: 'Webhook Trigger', category: 'Input', inputs: 0, outputs: 1, defaultConfig: { secret: 'token' } },
    { id: 'schedule', icon: '🗓️', name: 'Schedule', category: 'Input', inputs: 0, outputs: 1, defaultConfig: { cron: '0 * * * *' } },
    { id: 'api-source', icon: '🔌', name: 'API Source', category: 'Input', inputs: 0, outputs: 1, defaultConfig: { endpoint: '/v1/data' } },
    { id: 'stream', icon: '📡', name: 'Stream Ingest', category: 'Input', inputs: 0, outputs: 1, defaultConfig: { topic: 'events' } },

    { id: 'preprocess', icon: '🧹', name: 'Preprocess', category: 'Processing', inputs: 1, outputs: 1, defaultConfig: { resize: true, normalize: true } },
    { id: 'validate', icon: '✅', name: 'Validate', category: 'Processing', inputs: 1, outputs: 1, defaultConfig: { schema: 'v1', strict: true } },
    { id: 'augment', icon: '✨', name: 'Augmentation', category: 'Processing', inputs: 1, outputs: 1, defaultConfig: { rotate: true, flip: true } },
    { id: 'annotate', icon: '🏷️', name: 'Annotate', category: 'Processing', inputs: 1, outputs: 1, defaultConfig: {} },
    { id: 'filter', icon: '🔍', name: 'Filter', category: 'Processing', inputs: 1, outputs: 1, defaultConfig: { threshold: 0.5 } },
    { id: 'split', icon: '✂️', name: 'Train/Test Split', category: 'Processing', inputs: 1, outputs: 2, defaultConfig: { ratio: 0.8 } },
    { id: 'enrich', icon: '➕', name: 'Enrich', category: 'Processing', inputs: 1, outputs: 1, defaultConfig: { source: 'metadata' } },
    { id: 'postprocess', icon: '🧾', name: 'Postprocess', category: 'Processing', inputs: 1, outputs: 1, defaultConfig: { threshold: 0.5, nms: true } },

    { id: 'train', icon: '🧠', name: 'Train Model', category: 'Model', inputs: 1, outputs: 1, defaultConfig: { epochs: 100, model: 'YOLOv8' } },
    { id: 'evaluate', icon: '📊', name: 'Evaluate', category: 'Model', inputs: 1, outputs: 1, defaultConfig: {} },
    { id: 'optimize', icon: '⚡', name: 'Optimize', category: 'Model', inputs: 1, outputs: 1, defaultConfig: { format: 'ONNX' } },
    { id: 'infer', icon: '⚙️', name: 'Inference', category: 'Model', inputs: 1, outputs: 1, defaultConfig: { batch: 8 } },
    { id: 'ab-test', icon: '🧪', name: 'A/B Test', category: 'Model', inputs: 1, outputs: 1, defaultConfig: { split: 0.5 } },
    { id: 'fallback-model', icon: '🛟', name: 'Fallback Model', category: 'Model', inputs: 1, outputs: 1, defaultConfig: { fallback: 'baseline' } },
    { id: 'model-registry', icon: '📚', name: 'Model Registry', category: 'Model', inputs: 1, outputs: 1, defaultConfig: { registry: 'main' } },

    { id: 'condition', icon: '🔀', name: 'Condition', category: 'Control', inputs: 1, outputs: 2, defaultConfig: { expression: 'score > 0.8' } },
    { id: 'retry', icon: '🔁', name: 'Retry', category: 'Control', inputs: 1, outputs: 1, defaultConfig: { retries: 3, backoff: 'exponential' } },
    { id: 'error-handler', icon: '🚨', name: 'Error Handler', category: 'Control', inputs: 1, outputs: 1, defaultConfig: { strategy: 'continue' } },
    { id: 'human-review', icon: '👤', name: 'Human Review', category: 'Control', inputs: 1, outputs: 1, defaultConfig: { slaHours: 24 } },
    { id: 'queue', icon: '📬', name: 'Queue', category: 'Control', inputs: 1, outputs: 1, defaultConfig: { name: 'jobs' } },
    { id: 'cache', icon: '🗃️', name: 'Cache', category: 'Control', inputs: 1, outputs: 1, defaultConfig: { ttlSeconds: 3600 } },
    { id: 'rate-limit', icon: '🚦', name: 'Rate Limit', category: 'Control', inputs: 1, outputs: 1, defaultConfig: { rps: 10 } },
    { id: 'auth', icon: '🔐', name: 'Auth', category: 'Control', inputs: 1, outputs: 1, defaultConfig: { strategy: 'oauth2' } },

    { id: 'logging', icon: '📝', name: 'Logging', category: 'Ops', inputs: 1, outputs: 1, defaultConfig: { level: 'info' } },
    { id: 'metrics', icon: '📈', name: 'Metrics', category: 'Ops', inputs: 1, outputs: 1, defaultConfig: { enabled: true } },
    { id: 'monitor', icon: '🛰️', name: 'Monitoring', category: 'Ops', inputs: 1, outputs: 1, defaultConfig: { alerts: true } },
    { id: 'alert', icon: '🔔', name: 'Alert', category: 'Ops', inputs: 1, outputs: 0, defaultConfig: { channel: 'slack' } },
    { id: 'audit', icon: '🧾', name: 'Audit Log', category: 'Ops', inputs: 1, outputs: 1, defaultConfig: { retentionDays: 30 } },

    { id: 'deploy', icon: '🚀', name: 'Deploy', category: 'Output', inputs: 1, outputs: 0, defaultConfig: { platform: 'cloud' } },
    { id: 'export', icon: '💾', name: 'Export', category: 'Output', inputs: 1, outputs: 0, defaultConfig: { format: 'COCO' } },
    { id: 'notify', icon: '📣', name: 'Notify', category: 'Output', inputs: 1, outputs: 0, defaultConfig: { channel: 'email' } },
    { id: 'storage', icon: '🪣', name: 'Storage', category: 'Output', inputs: 1, outputs: 0, defaultConfig: { bucket: 'artifacts' } },
    { id: 'webhook-out', icon: '📤', name: 'Webhook', category: 'Output', inputs: 1, outputs: 0, defaultConfig: { url: 'https://example.com' } },
    { id: 'report', icon: '📄', name: 'Report', category: 'Output', inputs: 1, outputs: 0, defaultConfig: { format: 'PDF' } }
  ];

  const workflowCategories = ['Input', 'Processing', 'Model', 'Control', 'Ops', 'Output'];

  const templates = [
    {
      id: 1,
      name: 'Object Detection Pipeline',
      description: 'Complete pipeline from data upload to model deployment',
      thumbnail: '🎯',
      nodes: [
        { type: 'dataset', position: { x: 100, y: 100 } },
        { type: 'augment', position: { x: 400, y: 100 } },
        { type: 'split', position: { x: 700, y: 100 } },
        { type: 'train', position: { x: 1000, y: 80 } },
        { type: 'evaluate', position: { x: 1000, y: 220 } },
        { type: 'deploy', position: { x: 1300, y: 150 } }
      ]
    },
    {
      id: 2,
      name: 'Image Classification',
      description: 'Train and deploy image classification models',
      thumbnail: '🖼️',
      nodes: [
        { type: 'dataset', position: { x: 100, y: 150 } },
        { type: 'train', position: { x: 400, y: 150 } },
        { type: 'deploy', position: { x: 700, y: 150 } }
      ]
    },
    {
      id: 3,
      name: 'Data Augmentation',
      description: 'Enhance dataset with augmentation techniques',
      thumbnail: '✨',
      nodes: [
        { type: 'dataset', position: { x: 100, y: 150 } },
        { type: 'augment', position: { x: 400, y: 150 } },
        { type: 'export', position: { x: 700, y: 150 } }
      ]
    }
  ];

  const handleAddNode = (blockType: string, position: { x: number; y: number }) => {
    const blockDef = workflowBlocks.find(b => b.id === blockType);
    if (!blockDef) return;

    const newNode: WorkflowNode = {
      id: `${blockType}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: blockType,
      name: blockDef.name,
      icon: blockDef.icon,
      position,
      config: { ...blockDef.defaultConfig },
      inputs: blockDef.inputs,
      outputs: blockDef.outputs
    };

    setNodes([...nodes, newNode]);
    setSelectedNode(newNode.id);
  };

  const handleLoadTemplate = (templateId: number) => {
    const template = templates.find(t => t.id === templateId);
    if (!template) return;

    const newNodes: WorkflowNode[] = [];
    const newConnections: WorkflowConnection[] = [];

    template.nodes.forEach((nodeTemplate, index) => {
      const blockDef = workflowBlocks.find(b => b.id === nodeTemplate.type);
      if (!blockDef) return;

      const node: WorkflowNode = {
        id: `${nodeTemplate.type}-${Date.now()}-${index}`,
        type: nodeTemplate.type,
        name: blockDef.name,
        icon: blockDef.icon,
        position: nodeTemplate.position,
        config: { ...blockDef.defaultConfig },
        inputs: blockDef.inputs,
        outputs: blockDef.outputs
      };

      newNodes.push(node);

      // Auto-connect sequential nodes
      if (index > 0 && newNodes[index - 1].outputs > 0 && node.inputs > 0) {
        newConnections.push({
          id: `${newNodes[index - 1].id}-${node.id}`,
          fromNode: newNodes[index - 1].id,
          fromOutput: 0,
          toNode: node.id,
          toInput: 0
        });
      }
    });

    setNodes(newNodes);
    setConnections(newConnections);
    setSelectedNode(null);
  };

  const handleClearWorkflow = () => {
    if (confirm('Are you sure you want to clear the entire workflow?')) {
      setNodes([]);
      setConnections([]);
      setSelectedNode(null);
    }
  };

  const handleSaveWorkflow = () => {
    const workflow = {
      nodes,
      connections,
      created: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workflow-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRunWorkflow = () => {
    console.log('Running workflow with nodes:', nodes);
    console.log('Connections:', connections);
    
    // Simulate workflow execution
    alert(`Running workflow with ${nodes.length} nodes and ${connections.length} connections!`);
  };

  const handleUpdateNodeConfig = (key: string, value: any) => {
    if (!selectedNode) return;

    const updatedNodes = nodes.map(node =>
      node.id === selectedNode
        ? { ...node, config: { ...node.config, [key]: value } }
        : node
    );
    setNodes(updatedNodes);
  };

  const selectedNodeData = selectedNode ? nodes.find(n => n.id === selectedNode) : null;

  const handleDragStart = (e: React.DragEvent, blockType: string) => {
    e.dataTransfer.setData('blockType', blockType);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar 
        currentPage="workflows" 
        onNavigate={onNavigate} 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onLogout={onLogout} />
        
        <main className="flex-1 overflow-hidden bg-gray-950 flex">
          {/* Left Sidebar - Blocks */}
          <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-white">Workflow Blocks</h3>
              <p className="text-gray-400 text-xs mt-1">Drag to canvas</p>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {workflowCategories.map((category) => (
                  <div key={category}>
                    <div className="text-gray-400 text-sm mb-2">{category}</div>
                    <div className="space-y-2">
                      {workflowBlocks
                        .filter((block) => block.category === category)
                        .map((block) => (
                          <div
                            key={block.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, block.id)}
                            className="flex items-center gap-3 p-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg cursor-move transition-colors"
                          >
                            <div className="w-8 h-8 bg-violet-600/20 rounded flex items-center justify-center text-xl">
                              {block.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="text-white text-sm block truncate">{block.name}</span>
                              <span className="text-gray-500 text-xs">
                                {block.inputs > 0 && `${block.inputs} in`}
                                {block.inputs > 0 && block.outputs > 0 && ' • '}
                                {block.outputs > 0 && `${block.outputs} out`}
                              </span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-gray-800">
              <button
                onClick={handleClearWorkflow}
                className="w-full px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 size={16} />
                Clear Canvas
              </button>
            </div>
          </div>

          {/* Center Canvas */}
          <div className="flex-1 flex flex-col">
            {/* Toolbar */}
            <div className="bg-gray-900 border-b border-gray-800 p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-white">
                  {nodes.length} nodes, {connections.length} connections
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleSaveWorkflow}
                  disabled={nodes.length === 0}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 text-sm transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  <Download size={16} />
                  Export
                </button>
                <button 
                  onClick={handleRunWorkflow}
                  disabled={nodes.length === 0}
                  className="px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  <Play size={18} />
                  Run Workflow
                </button>
              </div>
            </div>

            {/* Canvas Area */}
            <WorkflowCanvas
              nodes={nodes}
              connections={connections}
              onNodesChange={setNodes}
              onConnectionsChange={setConnections}
              onNodeSelect={setSelectedNode}
              selectedNode={selectedNode}
              onAddNode={handleAddNode}
            />
          </div>

          {/* Right Sidebar - Properties */}
          <div className="w-80 bg-gray-900 border-l border-gray-800 flex flex-col">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-white">
                {selectedNodeData ? 'Node Properties' : 'Templates'}
              </h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {selectedNodeData ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-300 text-sm mb-2">Node Name</label>
                    <input
                      type="text"
                      value={selectedNodeData.name}
                      onChange={(e) => {
                        const updatedNodes = nodes.map(n =>
                          n.id === selectedNode ? { ...n, name: e.target.value } : n
                        );
                        setNodes(updatedNodes);
                      }}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 focus:outline-none focus:border-violet-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm mb-2">Type</label>
                    <div className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-400 text-sm">
                      {selectedNodeData.type}
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm mb-2">Configuration</label>
                    <div className="space-y-3">
                      {Object.entries(selectedNodeData.config).map(([key, value]) => (
                        <div key={key}>
                          <label className="block text-gray-400 text-xs mb-1 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </label>
                          {typeof value === 'boolean' ? (
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={value}
                                onChange={(e) => handleUpdateNodeConfig(key, e.target.checked)}
                                className="w-4 h-4 bg-gray-800 border-gray-700 rounded"
                              />
                              <span className="text-gray-300 text-sm">Enabled</span>
                            </label>
                          ) : typeof value === 'number' ? (
                            <input
                              type="number"
                              value={value}
                              onChange={(e) => handleUpdateNodeConfig(key, parseFloat(e.target.value))}
                              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 focus:outline-none focus:border-violet-500"
                            />
                          ) : (
                            <input
                              type="text"
                              value={value}
                              onChange={(e) => handleUpdateNodeConfig(key, e.target.value)}
                              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 focus:outline-none focus:border-violet-500"
                            />
                          )}
                        </div>
                      ))}

                      <button
                        onClick={() => {
                          const key = prompt('Enter config key:');
                          if (key) {
                            handleUpdateNodeConfig(key, '');
                          }
                        }}
                        className="w-full px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-300 text-sm transition-colors flex items-center justify-center gap-2"
                      >
                        <Plus size={16} />
                        Add Config
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-800">
                    <div className="text-gray-400 text-xs space-y-1">
                      <div>Inputs: {selectedNodeData.inputs}</div>
                      <div>Outputs: {selectedNodeData.outputs}</div>
                      <div className="pt-2">
                        Position: ({Math.round(selectedNodeData.position.x)}, {Math.round(selectedNodeData.position.y)})
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <h4 className="text-white mb-3">Quick Start Templates</h4>
                  <div className="space-y-3">
                    {templates.map((template) => (
                      <div
                        key={template.id}
                        onClick={() => handleLoadTemplate(template.id)}
                        className="p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="text-3xl mb-2">{template.thumbnail}</div>
                        <div className="text-white mb-1">{template.name}</div>
                        <div className="text-gray-400 text-sm mb-2">{template.description}</div>
                        <div className="text-gray-500 text-xs">{template.nodes.length} blocks</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-800">
                    <h4 className="text-white mb-3 text-sm">Instructions</h4>
                    <div className="space-y-2 text-xs text-gray-400">
                      <div>• Drag blocks from left panel to canvas</div>
                      <div>• Click output port, then input port to connect</div>
                      <div>• Click connection to delete it</div>
                      <div>• Drag nodes to reposition</div>
                      <div>• Hold and drag canvas to pan</div>
                      <div>• Arrow keys / WASD to pan (Shift = faster)</div>
                      <div>• Esc to deselect, Del/Backspace to delete</div>
                      <div>• Click node to edit properties</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
