// inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { LogIn } from 'lucide-react';
import { useStore } from '../store';

export const InputNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  const handleNameChange = (e) => {
    const val = e.target.value;
    setCurrName(val);
    updateNodeField(id, 'inputName', val);
  };

  const handleTypeChange = (e) => {
    const val = e.target.value;
    setInputType(val);
    updateNodeField(id, 'inputType', val);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      subtitle="Source field"
      icon={LogIn}
      category="input"
      selected={selected}
      handles={[
        {
          id: `${id}-value`,
          type: 'source',
          position: 'right',
          label: 'Value',
          style: { top: '50%' }
        }
      ]}
    >
      <div className="node-field">
        <label className="node-label">Name</label>
        <input 
          type="text" 
          className="node-input"
          value={currName} 
          onChange={handleNameChange} 
        />
      </div>
      <div className="node-field">
        <label className="node-label">Type</label>
        <select className="node-select" value={inputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
