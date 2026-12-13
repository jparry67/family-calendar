import React from 'react';
import { ArrowLeftToLine } from 'lucide-react';
import { getMonthName } from '../utils/dateHelpers';

function Sidebar({ year, activeMonth, onMonthClick, collapsed, onToggle, sidebarWidth }) {
  const months = Array.from({ length: 12 }, (_, idx) => idx);

  return (
    <aside
      style={{
        width: sidebarWidth,
        borderRight: '1px solid #e0e0e8',
        boxShadow: '2px 0 8px rgba(0,0,0,0.04)',
        position: 'fixed',
        top: 0,
        height: '100vh',
        transition: 'width 0.2s ease',
        backgroundColor: '#f0f2f5',
        fontFamily: "'Nunito', sans-serif",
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
              fontWeight: 600,
              color: '#1a1a2e',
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
            <h2 style={{ margin: 0, fontWeight: 700, fontSize: '1.4rem', color: '#1a1a2e' }}>
              {year}
            </h2>
            <ArrowLeftToLine style={{ marginLeft: 'auto', color: '#6c63ff' }} size={18} />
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
                  padding: '10px 14px',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundColor: m === activeMonth ? '#6c63ff' : '#f0f0f8',
                  color: m === activeMonth ? '#ffffff' : '#3a3a4a',
                  fontWeight: m === activeMonth ? 600 : 500,
                  fontSize: '0.9rem',
                  transition: 'all 0.15s ease',
                }}
                onMouseOver={(e) => {
                  if (m !== activeMonth) e.currentTarget.style.backgroundColor = '#e8e8f0';
                }}
                onMouseOut={(e) => {
                  if (m !== activeMonth) e.currentTarget.style.backgroundColor = '#f0f0f8';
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
