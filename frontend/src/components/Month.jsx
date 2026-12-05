import React from 'react';
import { getMonthName } from '../utils/dateHelpers';

const Month = React.forwardRef(function Month({ year, month }, ref) {
  return (
    <div
      ref={ref}
      style={{
        width: '100%',
        height: '500px',
        border: '1px solid black',
      }}
    >
      <h2 style={{ margin: '16px 0 0 16px' }}>
        {getMonthName(month)}
      </h2>
    </div>
  );
});

export default Month;
