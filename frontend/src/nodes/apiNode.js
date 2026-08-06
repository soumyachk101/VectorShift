// apiNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Globe } from 'lucide-react';
import { useStore } from '../store';

export const APINode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [method, setMethod] = useState(data?.method || 'POST');
  const [endpoint, setEndpoint] = useState(data?.endpoint || 'https://api.example.com/v1/process');

  const handleMethodChange = (e) => {
    const val = e.target.value;
    setMethod(val);
    updateNodeField(id, 'method', val);
  };

  const handleEndpointChange = (e) => {
    const val = e.target.value;
    setEndpoint(val);
    updateNodeField(id, 'endpoint', val);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="API Request"
      subtitle="External Service Call"
      icon={Globe}
      category="api"
      selected={selected}
      handles={[
        {
          id: `${id}-payload`,
          type: 'target',
          position: 'left',
          label: 'Payload',
          style: { top: '50%' },
        },
        {
          id: `${id}-response`,
          type: 'source',
          position: 'right',
          label: 'Response',
          style: { top: '50%' },
        },
      ]}
    >
      <div className="node-field">
        <label className="node-label">Method</label>
        <select className="node-select" value={method} onChange={handleMethodChange}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </div>
      <div className="node-field">
        <label className="node-label">URL Endpoint</label>
        <input
          type="text"
          className="node-input"
          value={endpoint}
          onChange={handleEndpointChange}
        />
      </div>
    </BaseNode>
  );
};
