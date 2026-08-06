// toolbar.js

import { DraggableNode } from './draggableNode';
import { 
  LogIn, 
  Bot, 
  LogOut, 
  FileText, 
  Filter, 
  Globe, 
  Code2, 
  StickyNote, 
  GitBranch,
  Layers
} from 'lucide-react';

export const PipelineToolbar = () => {
  const nodes = [
    { type: 'customInput', label: 'Input', icon: LogIn },
    { type: 'llm', label: 'LLM', icon: Bot },
    { type: 'customOutput', label: 'Output', icon: LogOut },
    { type: 'text', label: 'Text', icon: FileText },
    { type: 'filter', label: 'Filter', icon: Filter },
    { type: 'api', label: 'API Request', icon: Globe },
    { type: 'transformer', label: 'Transformer', icon: Code2 },
    { type: 'note', label: 'Note', icon: StickyNote },
    { type: 'condition', label: 'Condition', icon: GitBranch },
  ];

  return (
    <div className="pipeline-toolbar">
      <div className="toolbar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={18} color="#6366F1" />
          <span className="toolbar-title">Node Palette</span>
        </div>
        <span className="toolbar-hint">Drag nodes onto the canvas</span>
      </div>
      <div className="toolbar-nodes-grid">
        {nodes.map((n) => (
          <DraggableNode key={n.type} type={n.type} label={n.label} icon={n.icon} />
        ))}
      </div>
    </div>
  );
};
