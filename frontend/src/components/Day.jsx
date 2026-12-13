import React from 'react';

function Day({ day, isCurrentMonth, year, month, value, onChange }) {
  return (
    <div
      style={{
        border: '1px solid #e8ddd0',
        position: 'relative',
        minHeight: '106px',
        fontFamily: "'Nunito', sans-serif",
        backgroundColor: isCurrentMonth ? '#fdfcf8' : '#fdf8ed',
        color: isCurrentMonth ? '#1a1a2e' : '#aaa',
        fontWeight: isCurrentMonth ? 500 : 400,
        fontSize: '0.7rem',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '4px',
          left: '6px',
          fontWeight: 600,
          fontSize: '0.75rem',
          color: isCurrentMonth ? '#1a1a2e' : '#bbb',
          pointerEvents: 'none',
        }}
      >
        {day}
      </span>
      {isCurrentMonth && (
        <textarea
          value={value || ''}
          onChange={(e) => onChange(year, month, day, e.target.value)}
          style={{
            width: '100%',
            height: '100%',
            padding: '20px 6px 6px 6px',
            border: 'none',
            outline: 'none',
            resize: 'none',
            backgroundColor: 'transparent',
            fontFamily: "'Nunito', sans-serif",
            fontSize: '0.7rem',
            color: '#1a1a2e',
            overflow: 'auto',
            boxSizing: 'border-box',
            lineHeight: '1.4',
          }}
          rows={5}
        />
      )}
    </div>
  );
}

export default Day;
