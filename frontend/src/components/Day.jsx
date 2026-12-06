import React from 'react';

function Day({ day, isCurrentMonth }) {
  return (
    <div
      style={{
        border: '1px solid #555',
        textAlign: 'center',
        padding: '12px 0',
        minHeight: '80px',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          fontSize: '0.9rem',
          color: isCurrentMonth ? '#000' : '#aaa',
        }}
      >
        {day}
      </span>
    </div>
  );
}

export default Day;
