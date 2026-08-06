// noteNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { StickyNote } from 'lucide-react';
import { useStore } from '../store';

export const NoteNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [noteText, setNoteText] = useState(data?.noteText || 'Add workflow documentation or team notes here...');

  const handleNoteChange = (e) => {
    const val = e.target.value;
    setNoteText(val);
    updateNodeField(id, 'noteText', val);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Note"
      subtitle="Annotation"
      icon={StickyNote}
      category="note"
      selected={selected}
      minWidth={200}
      handles={[]} // Notes don't need input/output handles
    >
      <div className="node-field">
        <textarea
          className="node-textarea"
          style={{ fontStyle: 'italic', background: 'rgba(234, 179, 8, 0.05)', color: '#FEF08A' }}
          value={noteText}
          onChange={handleNoteChange}
          rows={3}
        />
      </div>
    </BaseNode>
  );
};
