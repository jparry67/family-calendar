import React from 'react';
import { getMonthName, getMonthCalendarDates } from '../utils/dateHelpers';
import Day from './Day';

const DAY_HEADERS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

const Month = React.forwardRef(function Month({ year, month, sidebarWidth }, ref) {
  const dates = getMonthCalendarDates(year, month);

  return (
    <div ref={ref} style={{ padding: '24px 12px', minWidth: '540px', marginLeft: sidebarWidth, transition: 'margin 0.2s ease' }}>
      {/* Month name */}
      <h1 style={{ textAlign: 'center', fontSize: '1.5rem', margin: '0 0 12px 0' }}>
        {getMonthName(month)}
      </h1>

      {/* Day headers grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '1px',
        }}
      >
        {/* Day-of-week header */}
        {DAY_HEADERS.map((d) => (
          <div
            key={d}
            style={{
              backgroundColor: '#fafafa',
              textAlign: 'center',
              padding: '8px 0',
              fontWeight: 'bold',
              fontSize: '0.5rem',
              color: '#555',
            }}
          >
            {d}
          </div>
        ))}
    </div>

    {/* Calendar grid */}
    <div
      style={{
        display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
        border: '1px solid #555',
      }}
    >
      {/* Date cells */}
      {dates.map((cell, di) => (
        <Day key={di} day={cell.day} isCurrentMonth={cell.isCurrentMonth} />
      ))}
    </div>
    </div>
  );
});

export default Month;
