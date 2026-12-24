import React, { useEffect } from 'react';
import { ChevronLeft, Pencil } from 'lucide-react';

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

function FamilyView({ onBack, familyMembers = [] }) {
  useEffect(() => {
    console.log('FamilyView familyMembers:', familyMembers);
  }, [familyMembers]);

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
          Family Profiles
        </h1>
      </div>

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
            <button style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#6c63ff',
              display: 'flex',
              alignItems: 'center',
            }}>
              <Pencil size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FamilyView;
