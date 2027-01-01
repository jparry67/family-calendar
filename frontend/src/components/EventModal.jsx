import React, { useState, useEffect } from 'react';
import { memberBgColor, memberSelectedBgColor, lightHoverColor } from '../utils/colorHelpers';

const modalBtn = {
  padding: '8px 20px',
  color: 'white',
  border: 'none',
  borderRadius: 12,
  cursor: 'pointer',
  fontSize: '0.85rem',
  fontFamily: "'Nunito', sans-serif",
};

const disabledBtn = {
  ...modalBtn,
  backgroundColor: '#b0aadf',
  cursor: 'default',
  opacity: 0.7,
};

const cancelBtn = { ...modalBtn, backgroundColor: '#999' };
const deleteBtn = { ...modalBtn, backgroundColor: '#c44' };
const editBtn = { ...modalBtn, backgroundColor: '#6c63ff' };
const saveActiveBtn = { ...modalBtn, backgroundColor: '#6c63ff' };
const saveDisabledBtn = { ...modalBtn, backgroundColor: '#b0aadf', opacity: 0.7, cursor: 'default' };

function EventModal({ isOpen, initialTitle, isNew, onClose, onEdit, onDelete, onSave, familyMembers = [], existingMembers = [] }) {
  const [title, setTitle] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [saveHovered, setSaveHovered] = useState(false);
  const [selectedMembers, setSelectedMembers] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setTitle(initialTitle);
      setEditMode(isNew);
      setSelectedMembers(isNew ? [] : (existingMembers || []));
    }
  }, [isOpen, initialTitle, isNew, existingMembers]);

  if (!isOpen) return null;

  const isValid = title.trim().length > 0;

  const toggleMember = (memberId) => {
    setSelectedMembers(prev =>
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  const handleSave = () => {
    if (!isValid) return;
    const members = selectedMembers.length > 0 ? selectedMembers : null;
    onSave(title.trim(), members);
  };

  const handleEdit = () => {
    setEditMode(true);
  };

  const handleDelete = () => {
    onDelete?.();
    onClose();
  };

  const saveStyle = isValid
    ? { ...saveActiveBtn, backgroundColor: saveHovered ? '#5a50d0' : '#6c63ff' }
    : saveDisabledBtn;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: 20,
          borderRadius: 8,
          minWidth: 250,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          fontFamily: "'Nunito', sans-serif",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {editMode ? (
          <>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Event title"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter' && isValid) handleSave();
                if (e.key === 'Escape') onClose();
              }}
              style={{
                width: '100%',
                padding: '8px 10px',
                fontSize: '0.8rem',
                fontFamily: "'Nunito', sans-serif",
                border: '1px solid #ccc',
                borderRadius: 12,
                boxSizing: 'border-box',
              }}
            />

            {/* Family member checkboxes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {familyMembers.map((member) => {
                const isChecked = selectedMembers.includes(member.id);
                const chipBg = isChecked ? memberSelectedBgColor(member.color) : memberBgColor(member.color);
                return (
                  <div
                    key={member.id}
                    onClick={() => toggleMember(member.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '6px 10px',
                      borderRadius: 8,
                      backgroundColor: isChecked ? memberBgColor(member.color) : '#f9f9f9',
                      cursor: 'pointer',
                      border: isChecked ? `1.5px solid ${member.color}` : '1.5px solid #e8ddd0',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = lightHoverColor(member.color); }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = isChecked ? memberBgColor(member.color) : '#f9f9f9'; }}
                  >
                    {/* Checkbox */}
                    <div style={{
                      width: 18,
                      height: 18,
                      borderRadius: 4,
                      backgroundColor: isChecked ? (member.color || '#6c63ff') : 'transparent',
                      border: isChecked ? 'none' : `1.5px solid #ccc`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.15s ease',
                    }}>
                      {isChecked && (
                        <span style={{ color: 'white', fontSize: '0.7rem', fontWeight: 700 }}>✓</span>
                      )}
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 500, color: member.color || '#3a3a4a' }}>
                      {member.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button
                onClick={onClose}
                style={cancelBtn}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#888'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#999'; }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                style={saveStyle}
                onMouseEnter={() => { if (isValid) setSaveHovered(true); }}
                onMouseLeave={() => { setSaveHovered(false); }}
              >
                Save
              </button>
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize: '0.9rem', color: '#333', whiteSpace: 'pre-line' }}>
              {title}
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              {!isNew && (
                <button
                  onClick={handleDelete}
                  style={deleteBtn}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#b33'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#c44'; }}
                >
                  Delete
                </button>
              )}
              <button
                onClick={handleEdit}
                style={editBtn}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#5a50d0'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#6c63ff'; }}
              >
                Edit
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default EventModal;
