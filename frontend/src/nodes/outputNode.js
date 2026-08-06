// outputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { LogOut } from 'lucide-react';
import { useStore } from '../store';

export const OutputNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  const handleNameChange = (e) => {
    const val = e.target.value;
    setCurrName(val);
    updateNodeField(id, 'outputName', val);
  };

  const handleTypeChange = (e) => {
    const val = e.target.value;
    setOutputType(val);
    updateNodeField(id, 'outputType', val);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      subtitle="Destination target"
      icon={LogOut}
      category="output"
      selected={selected}
      handles={[
        {
          id: `${id}-value`,
          type: 'target',
          position: 'left',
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
        <select className="node-select" value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
