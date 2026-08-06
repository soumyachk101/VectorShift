// llmNode.js

import { BaseNode } from './BaseNode';
import { Bot } from 'lucide-react';

export const LLMNode = ({ id, data, selected }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      subtitle="Language Model"
      icon={Bot}
      category="llm"
      selected={selected}
      handles={[
        {
          id: `${id}-system`,
          type: 'target',
          position: 'left',
          label: 'System',
          style: { top: '35%' }
        },
        {
          id: `${id}-prompt`,
          type: 'target',
          position: 'left',
          label: 'Prompt',
          style: { top: '65%' }
        },
        {
          id: `${id}-response`,
          type: 'source',
          position: 'right',
          label: 'Response',
          style: { top: '50%' }
        }
      ]}
    >
      <div className="node-info-box">
        <span>This is a Language Model processing node. Pass system and user prompt inputs to generate response.</span>
      </div>
    </BaseNode>
  );
};
