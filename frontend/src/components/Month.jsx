import React from 'react';
import { getMonthName, getMonthCalendarDates } from '../utils/dateHelpers';
import Day from './Day';

const DAY_HEADERS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

const Month = React.forwardRef(function Month({ year, month, activeMonth, dayContents, onDayChange, familyMembers = [], filteredMemberIds = [] }, ref) {
  const dates = getMonthCalendarDates(year, month);
  const isActive = month === activeMonth;
  const monthContents = dayContents[year]?.[month] || {};

  const headerColor = isActive ? '#6c63ff' : '#000';
  const monthNameColor = isActive ? '#6c63ff' : '#1a1a2e';

  return (
    <div ref={ref} style={{
      padding: '24px 12px',
      minWidth: '720px',
      fontFamily: "'Nunito', sans-serif",
      backgroundColor: isActive ? '#fdf8e8' : 'transparent',
      borderTop: isActive ? '3px solid #6c63ff' : '3px solid transparent',
    }}>
      {/* Month name */}
      <h1 style={{
        textAlign: 'center',
        fontSize: '1.6rem',
        margin: '0 0 16px 0',
        fontWeight: 700,
        color: monthNameColor,
        letterSpacing: '0.02em',
      }}>
        {getMonthName(month)}
      </h1>

      {/* Day headers grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
        {DAY_HEADERS.map((d) => (
          <div key={d} style={{
            textAlign: 'center',
            padding: '8px 0',
            fontWeight: 600,
            fontSize: '0.7rem',
            color: headerColor,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}>
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        border: '1px solid #e8ddd0',
      }}>
        {dates.map((cell, di) => (
          <Day
            key={di}
            day={cell.day}
            isCurrentMonth={cell.isCurrentMonth}
            year={year}
            month={month}
            events={monthContents[cell.day] || []}
            onChange={(y, m, d, value) => onDayChange(y, m, d, value)}
            familyMembers={familyMembers}
            filteredMemberIds={filteredMemberIds}
          />
        ))}
      </div>
    </div>
  );
});

export default Month;
