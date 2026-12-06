import React from 'react';
import { ArrowLeftToLine } from 'lucide-react';
import { getMonthName } from '../utils/dateHelpers';

function Sidebar({ year, onMonthClick, collapsed, onToggle, sidebarWidth }) {
  const months = Array.from({ length: 12 }, (_, idx) => idx);

  return (
    <aside
      style={{
        width: sidebarWidth,
        borderRight: '1px solid black',
        position: 'fixed',
        top: 0,
        height: '100vh',
        transition: 'width 0.2s ease',
        backgroundColor: '#f0f2f5',
      }}
      onClick={collapsed ? onToggle : undefined}
    >
      {collapsed ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '12px',
            cursor: 'pointer',
          }}
        >
          <h2
            style={{
              transform: 'rotate(-90deg)',
              fontSize: '1.2rem',
              whiteSpace: 'nowrap',
            }}
          >
            {year}
          </h2>
        </div>
      ) : (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            padding: '24px 16px',
            height: '100%',
            overflowY: 'auto',
          }}
        >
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
