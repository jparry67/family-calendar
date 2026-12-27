import React, { useState, useEffect } from 'react';
import { ChevronLeft, Pencil } from 'lucide-react';
import MemberEditPopup from './MemberEditPopup';

function randomId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function lightenColor(hex, amount = 0.3) {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const nr = Math.round(r + (255 - r) * amount);
  const ng = Math.round(g + (255 - g) * amount);
  const nb = Math.round(b + (255 - b) * amount);
  return '#' + [nr, ng, nb].map(c => c.toString(16).padStart(2, '0')).join('');
}

function FamilyView({ onBack, familyMembers = [], onUpdateMembers }) {
  const [editingMember, setEditingMember] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('FamilyView familyMembers:', familyMembers);
  }, [familyMembers]);

  const handleSave = async (updatedMember) => {
    try {
      setError(null);
      const isEditing = familyMembers.some(m => m.id === updatedMember.id);
      let newList;
      if (isEditing) {
        newList = familyMembers.map(m =>
          m.id === updatedMember.id ? updatedMember : m
        );
      } else {
        const newWithId = { ...updatedMember, id: randomId() };
        newList = [...familyMembers, newWithId];
      }
      await onUpdateMembers(newList);
      setEditingMember(null);
    } catch (e) {
      console.error('Failed to save member:', e);
      setError('Failed to save. Please try again.');
    }
  };

  const handleCancel = () => {
    setEditingMember(null);
    setError(null);
  };

  return (
    <div style={{
      padding: '24px 12px',
      fontFamily: "'Nunito', sans-serif",
      minHeight: '100vh',
    }}>
      {/* Back button and header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
        <ChevronLeft
          onClick={onBack}
          style={{ cursor: 'pointer', color: '#6c63ff' }}
          size={20}
        />
        <h1 style={{
          margin: 0,
          fontWeight: 700,
          fontSize: '1.4rem',
          color: '#6c63ff',
        }}>
          Family Members
        </h1>
      </div>

      {error && (
        <div style={{
          color: '#c44',
          fontSize: '0.85rem',
          padding: '8px 12px',
          backgroundColor: '#fee',
          borderRadius: 8,
          marginBottom: 16,
        }}>
          {error}
        </div>
      )}

      {/* Responsive grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '16px',
      }}>
        {familyMembers.map((member) => (
          <div
            key={member.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px',
              borderRadius: '12px',
              backgroundColor: lightenColor(member.color || '#ccc', 0.65),
              border: '1.5px solid ' + (member.color || '#ccc'),
            }}
          >
            {/* Name */}
            <span style={{
              fontSize: '1.1rem',
              fontWeight: 600,
              color: member.color || '#3a3a4a',
            }}>
              {member.name}
            </span>

            {/* Edit button */}
            <button
              onClick={() => setEditingMember(member)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#6c63ff',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Pencil size={18} />
            </button>
          </div>
        ))}

        {/* Add Member card */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            borderRadius: '12px',
            backgroundColor: '#f5f5f5',
            border: '1.5px solid #ccc',
            cursor: 'pointer',
            minHeight: '68px',
            color: '#6c63ff',
          }}
          onClick={() => setEditingMember({ name: '', color: '#AD6681' })}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e8e8e8'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f5f5f5'; }}
        >
          <span style={{ fontSize: '1.8rem', fontWeight: 300 }}>+</span>
        </div>
      </div>

      {/* Edit popup */}
      {editingMember && (
        <MemberEditPopup
          member={editingMember}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default FamilyView;
