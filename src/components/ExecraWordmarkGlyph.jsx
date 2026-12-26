import React from 'react';

const LETTER_DEFS = [
  {
    id: 'execra-g0',
    viewBox: '0 0 94 100',
    c1: '#050208',
    c2: '#13071c',
    render: (fill) => (
      <g fill={fill}>
        <rect x="0" y="1" width="94" height="23" rx="1.5" />
        <rect x="0" y="38.5" width="80" height="23" rx="1.5" />
        <rect x="0" y="76" width="94" height="23" rx="1.5" />
      </g>
    ),
  },
  {
    id: 'execra-g1',
    viewBox: '0 0 98 100',
    c1: '#13071c',
    c2: '#231030',
    render: (fill) => (
      <g fill={fill}>
        {/* Top-left wedge (aligned along the \ diagonal, stroke thickness matched to CRA) */}
        <polygon points="2,2 30,2 41.5,18.73 27.5,39.09" />
        {/* Main diagonal slash */}
        <polygon points="68,2 96,2 30,98 2,98" />
        {/* Bottom-right wedge (180° mirror of top-left wedge) */}
        <polygon points="70.5,60.91 56.5,81.27 68,98 96,98" />
      </g>
    ),
  },
  {
    id: 'execra-g2',
    viewBox: '0 0 94 100',
    c1: '#231030',
    c2: '#351b47',
    render: (fill) => (
      <g fill={fill}>
        <rect x="0" y="1" width="94" height="23" rx="1.5" />
        <rect x="0" y="38.5" width="80" height="23" rx="1.5" />
        <rect x="0" y="76" width="94" height="23" rx="1.5" />
      </g>
    ),
  },
  {
    id: 'execra-g3',
    viewBox: '0 0 94 100',
    c1: '#351b47',
    c2: '#4f2b67',
    render: (fill) => (
      <path
        fill={fill}
        d="M89,26 C81,10 66,1 48,1 C21,1 2,22 2,50 C2,78 21,99 48,99 C67,99 82,89 90,73 L69,62 C64,72 57,77 48,77 C33,77 25,65 25,50 C25,35 33,23 48,23 C57,23 64,28 69,37 Z"
      />
    ),
  },
  {
    id: 'execra-g4',
    viewBox: '0 0 96 100',
    c1: '#4f2b67',
    c2: '#6f3e90',
    render: (fill) => (
      <g fill={fill}>
        {/* Detached lower-left stem */}
        <rect x="2" y="42" width="23" height="56" rx="1.5" />
        {/* Top bar, curved loop & right leg */}
        <path d="M2,2 L54,2 C76,2 91,15 91,34 C91,48 82,59 69,63 L94,98 L67,98 L45,64 L36,64 L36,44 L52,44 C62,44 68,40 68,33 C68,26 62,22 52,22 L16,22 Z" />
      </g>
    ),
  },
  {
    id: 'execra-g5',
    viewBox: '0 0 100 100',
    c1: '#6f3e90',
    c2: '#8f54ad',
    render: (fill) => (
      <g fill={fill}>
        {/* Outer A frame with detached left crossbar */}
        <polygon points="50,1 63,1 98,98 73,98 50,33 27,98 2,98 37,1" />
        <polygon points="36,56 68,56 75,76 29,76" />
      </g>
    ),
  },
];

export default function ExecraWordmarkGlyph({ index, turn }) {
  const def = LETTER_DEFS[index];
  if (!def) return null;
  const gradId = `${def.id}-${turn}`;
  return (
    <svg className="wordmark__glyph" viewBox={def.viewBox} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={def.c1} />
          <stop offset="100%" stopColor={def.c2} />
        </linearGradient>
      </defs>
      {def.render(`url(#${gradId})`)}
    </svg>
  );
}
