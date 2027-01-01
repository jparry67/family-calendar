import React, { useState, useCallback, useRef, useMemo } from 'react';
import EventModal from './EventModal';
import { memberGradientStyle, memberGradientHoverStyle } from '../utils/colorHelpers';

const chipBase = {
  backgroundColor: '#e8e8e8',
  borderRadius: '8px',
  padding: '2px 8px',
  marginBottom: '4px',
  fontSize: '0.7rem',
  color: '#333',
  cursor: 'pointer',
  transition: 'background-color 0.15s ease',
  whiteSpace: 'pre-line',
};

const plusChip = {
  ...chipBase,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '1px 4px',
  fontSize: '0.65rem',
  backgroundColor: '#f5f5f5',
};

function Day({ day, isCurrentMonth, year, month, events, onChange, familyMembers = [], filteredMemberIds = [] }) {
  const editingIndexRef = useRef(-1);
  const [showModal, setShowModal] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const openModal = useCallback((event, index) => {
    editingIndexRef.current = index;
    setEditTitle(event ? event.title : '');
    setShowModal(true);
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setEditTitle('');
    editingIndexRef.current = -1;
  }, []);

  const handleSave = useCallback((newTitle, members) => {
    const idx = editingIndexRef.current;
    const currentEvents = events;
    const newEvents = currentEvents.map((e) => ({ ...e }));
    if (idx === -1) {
      newEvents.push({ title: newTitle, members: members ?? undefined });
    } else {
      newEvents[idx] = { ...newEvents[idx], title: newTitle, members: members ?? undefined };
    }
    onChange(year, month, day, newEvents);
    closeModal();
  }, [year, month, day, onChange, closeModal, events]);

  const handleDelete = useCallback(() => {
    const idx = editingIndexRef.current;
    const currentEvents = events;
    const newEvents = idx >= 0
      ? currentEvents.filter((_, i) => i !== idx)
      : [];
    onChange(year, month, day, newEvents);
    closeModal();
  }, [year, month, day, onChange, closeModal, events]);

  const visibleEvents = useMemo(() => {
    if (filteredMemberIds.length === 0) return events;
    return events.filter(event => {
      const eventMembers = event.members;
      if (!eventMembers) return true;
      return eventMembers.some(mid => !filteredMemberIds.includes(mid));
    });
  }, [events, filteredMemberIds]);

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
      <EventModal
        isOpen={showModal}
        initialTitle={editTitle}
        isNew={editingIndexRef.current === -1}
        onClose={closeModal}
        onDelete={handleDelete}
        onSave={handleSave}
        familyMembers={familyMembers}
        existingMembers={editingIndexRef.current >= 0 ? events[editingIndexRef.current]?.members ?? [] : []}
      />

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
        <div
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
        >
          {visibleEvents.map((event, vi) => {
            const idx = events.indexOf(event);
            if (idx === -1) return null;
            const hasMembers = event.members && event.members.length > 0;
            const gradientStyle = hasMembers ? memberGradientStyle(event.members, familyMembers) : { background: '#e8e8e8' };
            const hoverGradientStyle = hasMembers ? memberGradientHoverStyle(event.members, familyMembers) : { background: '#ccc' };
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={idx}
                style={{
                  ...chipBase,
                  ...(isHovered ? hoverGradientStyle : gradientStyle),
                }}
                onClick={() => openModal(event, idx)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {event.title}
              </div>
            );
          })}
          <div
            style={plusChip}
            onClick={() => openModal(null, -1)}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e0e0e0'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f5f5f5'; }}
          >
            +
          </div>
        </div>
      )}
    </div>
  );
}

export default Day;
