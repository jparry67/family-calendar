import React, { useState, useEffect } from 'react';
import { ArrowLeftToLine, Edit3, Check } from 'lucide-react';
import { getMonthName } from '../utils/dateHelpers';

function lightenColor(hex, amount = 0.2) {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const nr = Math.round(r + (255 - r) * amount);
  const ng = Math.round(g + (255 - g) * amount);
  const nb = Math.round(b + (255 - b) * amount);
  return '#' + [nr, ng, nb].map(c => c.toString(16).padStart(2, '0')).join('');
}

const dividerStyle = { height: '1px', backgroundColor: '#e8ddd0' };

function Sidebar({ year, activeMonth, onMonthClick, collapsed, onToggle, sidebarWidth, onEditFamily, familyView = false, familyMembers = [], onFilteredChange }) {
  const [filteredMemberIds, setFilteredMemberIds] = useState([]);
  useEffect(() => {
    console.log("Sidebar familyMembers:", familyMembers, "filtered:", filteredMemberIds);
    if (onFilteredChange) onFilteredChange(filteredMemberIds);
  }, [familyMembers, filteredMemberIds]);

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
            gap: '4px',
            cursor: 'pointer',
            justifyContent: 'space-between',
            height: '100%',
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
          {familyMembers.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center', marginTop: 'auto', paddingBottom: '24px' }}>
              {familyMembers.map((member) => {
                const isFiltered = filteredMemberIds.includes(member.id);
                const defaultBg = lightenColor(member.color || '#ccc', 0.65);
                const filterBg = lightenColor(member.color || '#ccc', 0.85);
                const hoverBg = lightenColor(member.color || '#ccc', 0.85);
                return (
                  <div
                    key={member.id}
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: isFiltered ? filterBg : defaultBg,
                      color: isFiltered ? '#555' : (member.color || '#3a3a4a'),
                      border: '1.5px solid ' + (isFiltered ? '#1a1a2e' : (member.color || '#3a3a4a')),
                      fontSize: '0.6rem',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      userSelect: 'none',
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setFilteredMemberIds(prev =>
                        prev.includes(member.id)
                          ? prev.filter(id => id !== member.id)
                          : [...prev, member.id]
                      );
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = hoverBg; }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = isFiltered ? filterBg : defaultBg;
                    }}
                  >
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                );
              })}
            </div>
          )}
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
          <div style={dividerStyle} />
          {!familyView && (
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
          )}
          <div style={{ marginTop: 'auto' }}>
            <div style={dividerStyle} />
            <div
              onClick={(e) => {
                e.stopPropagation();
                if (onEditFamily) onEditFamily();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 0',
              }}
            >
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6c63ff' }}>Family</span>
              <Edit3
                style={{ marginLeft: 'auto', color: '#6c63ff', cursor: 'pointer' }}
                size={15}
              />
            </div>
            {familyMembers.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {familyMembers.map((member) => {
                  const isFiltered = filteredMemberIds.includes(member.id);
                  const defaultBg = lightenColor(member.color || '#ccc', 0.65);
                  const filterBg = lightenColor(member.color || '#ccc', 0.85);
                  const hoverBg = lightenColor(member.color || '#ccc', 0.85);
                  return (
                    <div
                      key={member.id}
                      style={{
                        padding: '2px 8px',
                        borderRadius: '8px',
                        backgroundColor: isFiltered ? filterBg : defaultBg,
                        color: isFiltered ? '#555' : (member.color || '#3a3a4a'),
                        border: 'none',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setFilteredMemberIds(prev =>
                          prev.includes(member.id)
                            ? prev.filter(id => id !== member.id)
                            : [...prev, member.id]
                        );
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = hoverBg; }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = isFiltered ? filterBg : defaultBg;
                      }}
                    >
                      {member.name}
                      {!isFiltered && <Check style={{ marginLeft: '4px' }} size={14} />}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
