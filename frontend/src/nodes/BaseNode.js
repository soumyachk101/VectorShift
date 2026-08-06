// BaseNode.js
import React from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

const positionMap = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

const categoryColors = {
  input: { accent: '#10B981', border: '#059669', bg: 'rgba(16, 185, 129, 0.1)' },
  output: { accent: '#EF4444', border: '#DC2626', bg: 'rgba(239, 68, 68, 0.1)' },
  llm: { accent: '#8B5CF6', border: '#7C3AED', bg: 'rgba(139, 92, 246, 0.1)' },
  text: { accent: '#F59E0B', border: '#D97706', bg: 'rgba(245, 158, 11, 0.1)' },
  filter: { accent: '#EC4899', border: '#DB2777', bg: 'rgba(236, 72, 153, 0.1)' },
  api: { accent: '#3B82F6', border: '#2563EB', bg: 'rgba(59, 130, 246, 0.1)' },
  transformer: { accent: '#14B8A6', border: '#0D9488', bg: 'rgba(20, 184, 166, 0.1)' },
  note: { accent: '#EAB308', border: '#CA8A04', bg: 'rgba(234, 179, 8, 0.1)' },
  condition: { accent: '#6366F1', border: '#4F46E5', bg: 'rgba(99, 102, 241, 0.1)' },
  default: { accent: '#64748B', border: '#475569', bg: 'rgba(100, 116, 139, 0.1)' }
};

export const BaseNode = ({
  id,
  data,
  title = 'Node',
  subtitle = '',
  icon: Icon,
  category = 'default',
  handles = [],
  children,
  style = {},
  minWidth = 220,
  minHeight = 80,
  selected = false,
}) => {
  const deleteNode = useStore((state) => state.deleteNode);
  const colors = categoryColors[category] || categoryColors.default;

  const handleDelete = (e) => {
    e.stopPropagation();
    if (deleteNode) {
      deleteNode(id);
    }
  };

  return (
    <div
      className={`base-node ${selected ? 'selected' : ''}`}
      style={{
        minWidth: `${minWidth}px`,
        minHeight: `${minHeight}px`,
        borderColor: selected ? colors.accent : '#334155',
        boxShadow: selected ? `0 0 14px ${colors.accent}50` : '0 4px 18px rgba(0, 0, 0, 0.4)',
        ...style,
      }}
    >
      {/* Node Header */}
      <div 
        className="base-node-header"
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          background: `linear-gradient(90deg, ${colors.bg} 0%, rgba(15, 23, 42, 0.7) 100%)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {Icon && (
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                backgroundColor: colors.bg,
                color: colors.accent,
              }}
            >
              <Icon size={14} />
            </div>
          )}
          <div>
            <div style={{ fontWeight: 600, fontSize: '13px', color: '#F8FAFC', letterSpacing: '0.2px' }}>
              {title}
            </div>
            {subtitle && (
              <div style={{ fontSize: '10px', color: '#94A3B8' }}>
                {subtitle}
              </div>
            )}
          </div>
        </div>

        {/* Action / Delete Button */}
        <button
          onClick={handleDelete}
          className="node-delete-btn"
          title="Delete Node"
        >
          &times;
        </button>
      </div>

      {/* Node Content */}
      <div className="base-node-body">
        {children}
      </div>

      {/* Handles */}
      {handles.map((h, idx) => {
        const handlePos = typeof h.position === 'string' ? (positionMap[h.position.toLowerCase()] || Position.Left) : h.position;
        return (
          <div key={h.id || idx}>
            <Handle
              type={h.type || 'source'}
              position={handlePos}
              id={h.id}
              style={{
                width: '10px',
                height: '10px',
                background: colors.accent,
                border: '2px solid #0F172A',
                zIndex: 10,
                ...h.style,
              }}
            />
            {h.label && (
              <span
                className={`handle-label handle-label-${h.position || 'left'}`}
                style={{
                  top: h.style?.top || '50%',
                  ...h.labelStyle
                }}
              >
                {h.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
