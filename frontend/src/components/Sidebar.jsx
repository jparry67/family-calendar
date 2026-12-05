import React from 'react';
import { ArrowLeftToLine } from 'lucide-react';
import { getMonthName } from '../utils/dateHelpers';

function Sidebar({ year, onMonthClick, collapsed, onToggle, sidebarWidth }) {
  const months = Array.from({ length: 12 }, (_, idx) => idx + 1);

  return (
    <aside
      style={{
        width: sidebarWidth,
        borderRight: '1px solid black',
        padding: collapsed ? '16px 8px' : '24px 16px',
        overflowY: 'auto',
        transition: 'width 0.2s ease',
        backgroundColor: '#f0f2f5',
        cursor: 'pointer',
      }}
      onClick={collapsed ? onToggle : undefined}
    >
      {collapsed ? (
        <h2
          style={{
            margin: '0 0 8px 0',
            textAlign: 'center',
            fontSize: '1.2rem',
          }}
        >
          {String(year).slice(-2)}
        </h2>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <h2 style={{ margin: 0 }}>{year}</h2>
            <ArrowLeftToLine style={{ marginLeft: 'auto' }} size={18} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {months.map((m) => (
              <button
                key={m}
                onClick={(e) => {
                  e.stopPropagation();
                  onMonthClick(m);
                }}
                style={{
                  textAlign: 'left',
                  padding: '6px 12px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  backgroundColor: 'transparent',
                }}
              >
                {getMonthName(m)}
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
