import React from 'react';
import { ArrowLeftToLine } from 'lucide-react';
import { getMonthName } from '../utils/dateHelpers';

function Sidebar({ year, activeMonth, onMonthClick, collapsed, onToggle, sidebarWidth }) {
  const months = Array.from({ length: 12 }, (_, idx) => idx);

  return (
    <aside
      style={{
        width: sidebarWidth,
        borderRight: '1px solid #e8ddd0',
        boxShadow: '2px 0 8px rgba(0,0,0,0.04)',
        position: 'fixed',
        zIndex: 1000,
        top: 0,
        height: '100vh',
        transition: 'width 0.2s ease',
        backgroundColor: '#fdfcf8',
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
              color: '#6c63ff',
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
            <h2 style={{ margin: 0, fontWeight: 700, fontSize: '1.4rem', color: '#6c63ff' }}>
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
                  backgroundColor: m === activeMonth ? '#6c63ff' : '#faf6ec',
                  color: m === activeMonth ? '#ffffff' : '#3a3a4a',
                  fontWeight: m === activeMonth ? 600 : 500,
                  fontSize: '0.9rem',
                  transition: 'all 0.15s ease',
                }}
                onMouseOver={(e) => {
                  if (m !== activeMonth) e.currentTarget.style.backgroundColor = '#f6f0de';
                }}
                onMouseOut={(e) => {
                  if (m !== activeMonth) e.currentTarget.style.backgroundColor = '#faf6ec';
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
