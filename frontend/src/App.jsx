import React, { useState, useRef, useEffect } from 'react';
import Month from './components/Month';
import Sidebar from './components/Sidebar';
import FamilyView from './components/FamilyView';
import { useCalendarSocket } from './hooks/useCalendarSocket';

async function saveFamilyMembers(members) {
  const res = await fetch('/api/family-members', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(members),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Failed to save');
  }
  return res.json();
}

function App({ year }) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeMonth, setActiveMonth] = useState(null);
  const [familyView, setFamilyView] = useState(false);
  const [dayContents, updateDay] = useCalendarSocket(year);
  const [familyMembers, setFamilyMembers] = useState([]);
  const [filteredMemberIds, setFilteredMemberIds] = useState([]);
  const monthRefs = useRef({});

  useEffect(() => {
    fetch("/api/family-members")
      .then((r) => r.json())
      .then((members) => setFamilyMembers(members))
      .catch((e) => console.error("Failed to load family members:", e));
  }, []);

  const sidebarWidth = collapsed ? 32 : 160;

  const handleDayChange = (y, m, d, value) => {
    updateDay(y, m, d, value);
  };

  const handleUpdateMembers = async (updatedList) => {
    setFamilyMembers(updatedList);
    await saveFamilyMembers(updatedList);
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
      scrollToMonth(today.getMonth());
    }
  }, [year]);

  const months = Array.from({ length: 12 }, (_, idx) => idx);

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      fontFamily: 'sans-serif',
      overflow: 'hidden',
    }}>
      <Sidebar
        year={year}
        activeMonth={activeMonth}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        onMonthClick={(m) => scrollToMonth(m)}
        sidebarWidth={sidebarWidth}
        onEditFamily={() => setFamilyView(true)}
        familyView={familyView}
        familyMembers={familyMembers}
        filteredMemberIds={filteredMemberIds}
        onFilteredChange={setFilteredMemberIds}
      />
      <main style={{ flex: 1, overflowY: 'auto', marginLeft: sidebarWidth, transition: 'margin-left 0.2s ease' }}>
        {familyView ? (
          <FamilyView
            onBack={() => setFamilyView(false)}
            familyMembers={familyMembers}
            onUpdateMembers={handleUpdateMembers}
          />
        ) : (
          months.map((m) => (
            <Month
              key={m}
              year={year}
              month={m}
              activeMonth={activeMonth}
              dayContents={dayContents}
              onDayChange={handleDayChange}
              ref={(el) => (monthRefs.current[`month-${m}`] = el)}
              familyMembers={familyMembers}
              filteredMemberIds={filteredMemberIds}
            />
          ))
        )}
      </main>
    </div>
  );
}

export default App;
