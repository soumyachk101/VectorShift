// textNode.js

import { useState, useRef, useEffect, useMemo } from 'react';
import { BaseNode } from './BaseNode';
import { FileText } from 'lucide-react';
import { useStore } from '../store';

export const TextNode = ({ id, data, selected }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 240, height: 100 });

  // Extract valid JavaScript variable names inside double curly brackets {{ variable }}
  const variables = useMemo(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = new Set();
    let match;
    while ((match = regex.exec(currText)) !== null) {
      matches.add(match[1]);
    }
    return Array.from(matches);
  }, [currText]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';

      const scrollHeight = textareaRef.current.scrollHeight;
      const lines = currText.split('\n');
      const maxLineLength = Math.max(...lines.map((line) => line.length), 10);

      const calculatedWidth = Math.min(Math.max(240, maxLineLength * 9 + 40), 460);
      const calculatedHeight = Math.max(100, scrollHeight + 70);

      setDimensions((prev) => {
        if (prev.width === calculatedWidth && prev.height === calculatedHeight) {
          return prev;
        }
        return { width: calculatedWidth, height: calculatedHeight };
      });
      
      textareaRef.current.style.height = `${Math.max(50, scrollHeight)}px`;
    }
  }, [currText]);

  const handleTextChange = (e) => {
    const val = e.target.value;
    setCurrText(val);
    updateNodeField(id, 'text', val);
  };

  const handles = [
    ...variables.map((varName, idx) => {
      const topPercentage = ((idx + 1) / (variables.length + 1)) * 100;
      return {
        id: `${id}-${varName}`,
        type: 'target',
        position: 'left',
        label: varName,
        style: { top: `${topPercentage}%` },
      };
    }),
    {
      id: `${id}-output`,
      type: 'source',
      position: 'right',
      label: 'Output',
      style: { top: '50%' },
    },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      subtitle="Template & Variables"
      icon={FileText}
      category="text"
      selected={selected}
      handles={handles}
      style={{
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`,
        transition: 'width 0.15s ease, height 0.15s ease',
      }}
    >
      <div className="node-field" style={{ height: '100%' }}>
        <label className="node-label">Text Content</label>
        <textarea
          ref={textareaRef}
          className="node-textarea"
          value={currText}
          onChange={handleTextChange}
          placeholder="Type text or {{variable}}..."
          rows={2}
        />
      </div>
    </BaseNode>
  );
};
