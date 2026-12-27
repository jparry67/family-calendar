import React, { useState } from 'react';

const colors = [
  { name: 'Rose Pink', color: '#AD6681' },
  { name: 'Soft Red', color: '#BF5E5E' },
  { name: 'Burnt Orange', color: '#C87942' },
  { name: 'Terracotta', color: '#B1725C' },
  { name: 'Amber', color: '#A77B38' },
  { name: 'Mustard', color: '#A98232' },
  { name: 'Olive', color: '#7D864B' },
  { name: 'Fern', color: '#668B55' },
  { name: 'Teal', color: '#4B9891' },
  { name: 'Denim', color: '#58769E' },
  { name: 'Soft Violet', color: '#7959A6' },
  { name: 'Soft Berry', color: '#A2677D' },
];

const overlayStyle = {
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
};

const popupStyle = {
  backgroundColor: 'white',
  padding: 20,
  borderRadius: 8,
  minWidth: 250,
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  fontFamily: "'Nunito', sans-serif",
};

const inputStyle = {
  width: '100%',
  padding: '8px 10px',
  fontSize: '0.8rem',
  fontFamily: "'Nunito', sans-serif",
  border: '1px solid #ccc',
  borderRadius: 12,
  boxSizing: 'border-box',
};

const btnBase = {
  padding: '8px 20px',
  color: 'white',
  border: 'none',
  borderRadius: 12,
  cursor: 'pointer',
  fontSize: '0.85rem',
  fontFamily: "'Nunito', sans-serif",
};

const cancelBtn = { ...btnBase, backgroundColor: '#999' };
const saveBtn = { ...btnBase, backgroundColor: '#6c63ff' };

function MemberEditPopup({ member, onSave, onCancel }) {
  const [name, setName] = useState(member?.name || '');
  const [selectedColor, setSelectedColor] = useState(member?.color || colors[0]?.color || '#AD6681');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;
    setSaving(true);
    try {
      const updatedMember = { ...member, name: trimmedName, color: selectedColor };
      await onSave(updatedMember);
    } catch (e) {
      console.error('Failed to save member:', e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={overlayStyle} onClick={onCancel}>
      <div style={popupStyle} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ margin: 0, fontWeight: 600, color: '#6c63ff', fontSize: '1rem' }}>
          Edit Member
        </h3>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Member name"
          style={inputStyle}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSave();
            if (e.key === 'Escape') onCancel();
          }}
          autoFocus
        />
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {colors.map((c) => (
            <div
              key={c.color}
              onClick={() => setSelectedColor(c.color)}
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                backgroundColor: c.color,
                border: selectedColor === c.color ? '3px solid #6c63ff' : '2px solid #ccc',
                cursor: 'pointer',
                boxSizing: 'border-box',
              }}
              title={c.name}
            />
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button
            onClick={onCancel}
            style={cancelBtn}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#888'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#999'; }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{ ...saveBtn, opacity: saving ? 0.6 : 1, cursor: saving ? 'wait' : 'pointer' }}
            onMouseEnter={(e) => { if (!saving) e.currentTarget.style.backgroundColor = '#5a50d0'; }}
            onMouseLeave={(e) => { if (!saving) e.currentTarget.style.backgroundColor = '#6c63ff'; }}
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MemberEditPopup;
