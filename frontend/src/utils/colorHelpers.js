export function lightenColor(hex, amount = 0.2) {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const nr = Math.round(r + (255 - r) * amount);
  const ng = Math.round(g + (255 - g) * amount);
  const nb = Math.round(b + (255 - b) * amount);
  return '#' + [nr, ng, nb].map(c => c.toString(16).padStart(2, '0')).join('');
}

function darkenHex(hex, amount = 0.2) {
  hex = hex.replace('#', '');
  const r = Math.max(0, Math.round(parseInt(hex.substring(0, 2), 16) * (1 - amount)));
  const g = Math.max(0, Math.round(parseInt(hex.substring(2, 4), 16) * (1 - amount)));
  const b = Math.max(0, Math.round(parseInt(hex.substring(4, 6), 16) * (1 - amount)));
  return '#' + [r, g, b].map(ch => ch.toString(16).padStart(2, '0')).join('');
}

const DEFAULT = 0.65;
const SELECTED = 0.75;
const LIGHT_HOVER = 0.8;
const FILTER = 0.85;
const DARK_HOVER = 0.5;

export function memberBgColor(color) {
  return lightenColor(color || '#ccc', DEFAULT);
}

export function memberSelectedBgColor(color) {
  return lightenColor(color || '#ccc', SELECTED);
}

export function lightHoverColor(color) {
  return lightenColor(color || '#ccc', LIGHT_HOVER);
}

export function memberFilterBgColor(color) {
  return lightenColor(color || '#ccc', FILTER);
}

export function darkHoverColor(color) {
  return lightenColor(color || '#ccc', DARK_HOVER);
}

export function darkenColor(color) {
  return darkenHex(color || '#ccc', 0.5);
}

export function memberGradientStyle(memberIds, familyMembers) {
  if (!memberIds || memberIds.length === 0) return {};
  const members = memberIds.map(id => familyMembers.find(m => m.id === id)).filter(Boolean);
  if (members.length === 0) return {};
  const n = members.length;
  const slices = [];
  for (let i = 0; i < n; i++) {
    const start = (i * 360) / n;
    const end = ((i + 1) * 360) / n;
    slices.push(`${memberBgColor(members[i].color)} ${start}deg ${end}deg`);
  }
  return {
    background: `conic-gradient(from 67.5deg, ${slices.join(', ')})`,
  };
}

export function memberGradientHoverStyle(memberIds, familyMembers) {
  if (!memberIds || memberIds.length === 0) return {};
  const members = memberIds.map(id => familyMembers.find(m => m.id === id)).filter(Boolean);
  if (members.length === 0) return {};
  const n = members.length;
  const slices = [];
  for (let i = 0; i < n; i++) {
    const start = (i * 360) / n;
    const end = ((i + 1) * 360) / n;
    slices.push(`${darkHoverColor(members[i].color)} ${start}deg ${end}deg`);
  }
  return {
    background: `conic-gradient(from 67.5deg, ${slices.join(', ')})`,
  };
}
