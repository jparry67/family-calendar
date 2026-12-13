import React, { useState, useRef, useEffect } from 'react';
import Month from './components/Month';
import Sidebar from './components/Sidebar';

function App({ year }) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeMonth, setActiveMonth] = useState(null);
  const [dayContents, setDayContents] = useState({});
  const monthRefs = useRef({});

  const sidebarWidth = collapsed ? 32 : 160;

  const handleDayChange = (y, m, d, value) => {
    setDayContents((prev) => ({
      ...prev,
      [y]: {
        ...(prev[y] || {}),
        [m]: {
          ...(prev[y]?.[m] || {}),
          [d]: value,
        },
      },
    }));
  };

  const scrollToMonth = (m) => {
    setActiveMonth(m);
    const key = `month-${m}`;
    const el = monthRefs.current[key];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const today = new Date();
    if (today.getFullYear() === year) {
      setActiveMonth(today.getMonth());
    }
  }, [year]);

  const months = Array.from({ length: 12 }, (_, idx) => idx);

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
        activeMonth={activeMonth}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        onMonthClick={(m) => scrollToMonth(m)}
        sidebarWidth={sidebarWidth}
      />
      <main style={{ flex: 1, overflowY: 'auto' }}>
        {months.map((m) => (
          <Month
            key={m}
            year={year}
            month={m}
            activeMonth={activeMonth}
            sidebarWidth={sidebarWidth}
            dayContents={dayContents}
            onDayChange={handleDayChange}
            ref={(el) => (monthRefs.current[`month-${m}`] = el)}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
