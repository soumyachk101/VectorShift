// transformerNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Code2 } from 'lucide-react';
import { useStore } from '../store';

export const TransformerNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [language, setLanguage] = useState(data?.language || 'JavaScript');
  const [code, setCode] = useState(data?.code || 'return item.toUpperCase();');

  const handleLanguageChange = (e) => {
    const val = e.target.value;
    setLanguage(val);
    updateNodeField(id, 'language', val);
  };

  const handleCodeChange = (e) => {
    const val = e.target.value;
    setCode(val);
    updateNodeField(id, 'code', val);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transformer"
      subtitle="Code Execution"
      icon={Code2}
      category="transformer"
      selected={selected}
      handles={[
        {
          id: `${id}-input`,
          type: 'target',
          position: 'left',
          label: 'Input',
          style: { top: '50%' },
        },
        {
          id: `${id}-output`,
          type: 'source',
          position: 'right',
          label: 'Result',
          style: { top: '50%' },
        },
      ]}
    >
      <div className="node-field">
        <label className="node-label">Language</label>
        <select className="node-select" value={language} onChange={handleLanguageChange}>
          <option value="JavaScript">JavaScript</option>
          <option value="Python">Python</option>
          <option value="JQ">JQ expression</option>
        </select>
      </div>
      <div className="node-field">
        <label className="node-label">Script</label>
        <textarea
          className="node-textarea font-mono"
          value={code}
          onChange={handleCodeChange}
          rows={2}
        />
      </div>
    </BaseNode>
  );
};
