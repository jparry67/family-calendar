import React from 'react';

function Day({ day, isCurrentMonth }) {
  return (
    <div
      style={{
        border: '1px solid #555',
        textAlign: 'center',
        padding: '12px 0',
        minHeight: '80px',
        fontFamily: "'Nunito', sans-serif",
        fontSize: '0.95rem',
        color: isCurrentMonth ? '#1a1a2e' : '#aaa',
        fontWeight: isCurrentMonth ? 500 : 400,
      }}
    >
      {day}
    </div>
  );
}

export default Day;
