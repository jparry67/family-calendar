import React, { useState, useRef } from 'react';
import Month from './components/Month';
import Sidebar from './components/Sidebar';

function App({ year }) {
  const [collapsed, setCollapsed] = useState(false);
  const monthRefs = useRef({});

  const sidebarWidth = collapsed ? 48 : 220;

  const scrollToMonth = (idx) => {
    const key = `month-${idx}`;
    const el = monthRefs.current[key];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const months = Array.from({ length: 12 }, (_, idx) => idx + 1);

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        fontFamily: 'sans-serif',
        overflow: 'hidden',
      }}
    >
      <Sidebar
        year={year}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        onMonthClick={scrollToMonth}
        sidebarWidth={sidebarWidth}
      />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {months.map((m) => (
          <Month
            key={m}
            year={year}
            month={m}
            ref={(el) => (monthRefs.current[`month-${m}`] = el)}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
