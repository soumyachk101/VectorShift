// conditionNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { GitBranch } from 'lucide-react';
import { useStore } from '../store';

export const ConditionNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [expression, setExpression] = useState(data?.expression || 'input.value > 100');

  const handleExpressionChange = (e) => {
    const val = e.target.value;
    setExpression(val);
    updateNodeField(id, 'expression', val);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      subtitle="Boolean Branching"
      icon={GitBranch}
      category="condition"
      selected={selected}
      handles={[
        {
          id: `${id}-in`,
          type: 'target',
          position: 'left',
          label: 'Input',
          style: { top: '50%' },
        },
        {
          id: `${id}-true`,
          type: 'source',
          position: 'right',
          label: 'True',
          style: { top: '35%' },
        },
        {
          id: `${id}-false`,
          type: 'source',
          position: 'right',
          label: 'False',
          style: { top: '65%' },
        },
      ]}
    >
      <div className="node-field">
        <label className="node-label">Expression</label>
        <input
          type="text"
          className="node-input font-mono"
          value={expression}
          onChange={handleExpressionChange}
          placeholder="e.g. x === y"
        />
      </div>
    </BaseNode>
  );
};
