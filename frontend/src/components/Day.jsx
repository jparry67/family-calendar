import React, { useState, useCallback } from 'react';
import EventModal from './EventModal';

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

function Day({ day, isCurrentMonth, year, month, events, onChange }) {
  const [showModal, setShowModal] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);

  const openModal = useCallback((event) => {
    const idx = events.indexOf(event);
    setEditTitle(event ? event.title : '');
    setEditingIndex(idx >= 0 ? idx : -1);
    setShowModal(true);
  }, [events]);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setEditTitle('');
    setEditingIndex(-1);
  }, []);

  const handleSave = useCallback((newTitle) => {
    const newEvents = events.map((e) => ({ ...e }));
    if (editingIndex === -1) {
      // + chip: add a new event
      newEvents.push({ title: newTitle });
    } else {
      // existing chip: update this event
      newEvents[editingIndex] = { ...newEvents[editingIndex], title: newTitle };
    }
    onChange(year, month, day, newEvents);
    closeModal();
  }, [events, editingIndex, year, month, day, onChange, closeModal]);

  const handleDelete = useCallback(() => {
    const newEvents = editingIndex >= 0
      ? events.filter((_, i) => i !== editingIndex)
      : [];
    onChange(year, month, day, newEvents);
    closeModal();
  }, [events, editingIndex, year, month, day, onChange, closeModal]);

  const handleEdit = useCallback(() => {
    // No-op: edit mode is automatic
  }, []);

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
        isNew={editingIndex === -1}
        onClose={closeModal}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onSave={handleSave}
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
        // <textarea
        //   value={value || ''}
        //   onChange={(e) => onChange(year, month, day, e.target.value)}
        //   style={{
        //     width: '100%',
        //     height: '100%',
        //     padding: '20px 6px 6px 6px',
        //     border: 'none',
        //     outline: 'none',
        //     resize: 'none',
        //     backgroundColor: 'transparent',
        //     fontFamily: "'Nunito', sans-serif",
        //     fontSize: '0.7rem',
        //     color: '#1a1a2e',
        //     overflow: 'auto',
        //     boxSizing: 'border-box',
        //     lineHeight: '1.4',
        //   }}
        //   rows={5}
        // />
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
          {events.map((event, ei) => (
            <div
              key={ei}
              style={chipBase}
              onClick={() => openModal(event)}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#ccc'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#e8e8e8'; }}
            >
              {event.title}
            </div>
          ))}
          <div
            style={plusChip}
            onClick={() => openModal()}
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
