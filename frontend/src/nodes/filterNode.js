// filterNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Filter } from 'lucide-react';
import { useStore } from '../store';

export const FilterNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [filterKey, setFilterKey] = useState(data?.filterKey || 'status');
  const [operator, setOperator] = useState(data?.operator || 'equals');

  const handleKeyChange = (e) => {
    const val = e.target.value;
    setFilterKey(val);
    updateNodeField(id, 'filterKey', val);
  };

  const handleOperatorChange = (e) => {
    const val = e.target.value;
    setOperator(val);
    updateNodeField(id, 'operator', val);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      subtitle="Conditional Filter"
      icon={Filter}
      category="filter"
      selected={selected}
      handles={[
        {
          id: `${id}-in`,
          type: 'target',
          position: 'left',
          label: 'Data',
          style: { top: '50%' },
        },
        {
          id: `${id}-match`,
          type: 'source',
          position: 'right',
          label: 'Passed',
          style: { top: '35%' },
        },
        {
          id: `${id}-unmatch`,
          type: 'source',
          position: 'right',
          label: 'Failed',
          style: { top: '65%' },
        },
      ]}
    >
      <div className="node-field">
        <label className="node-label">Filter Field</label>
        <input
          type="text"
          className="node-input"
          value={filterKey}
          onChange={handleKeyChange}
          placeholder="e.g. category"
        />
      </div>
      <div className="node-field">
        <label className="node-label">Condition</label>
        <select className="node-select" value={operator} onChange={handleOperatorChange}>
          <option value="equals">Equals (==)</option>
          <option value="contains">Contains</option>
          <option value="greater">Greater Than (&gt;)</option>
          <option value="regex">Matches Regex</option>
        </select>
      </div>
    </BaseNode>
  );
};
