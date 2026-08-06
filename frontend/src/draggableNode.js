// draggableNode.js
import React from 'react';

const categoryAccents = {
  customInput: '#10B981',
  customOutput: '#EF4444',
  llm: '#8B5CF6',
  text: '#F59E0B',
  filter: '#EC4899',
  api: '#3B82F6',
  transformer: '#14B8A6',
  note: '#EAB308',
  condition: '#6366F1',
};

export const DraggableNode = ({ type, label, icon: Icon }) => {
  const accent = categoryAccents[type] || '#64748B';

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={`draggable-node ${type}`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      style={{
        borderLeft: `3px solid ${accent}`,
      }}
      draggable
    >
      {Icon && (
        <div style={{ color: accent, display: 'flex', alignItems: 'center' }}>
          <Icon size={16} />
        </div>
      )}
      <span style={{ color: '#E2E8F0', fontSize: '13px', fontWeight: 500 }}>{label}</span>
    </div>
  );
};