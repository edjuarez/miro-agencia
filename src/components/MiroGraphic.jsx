import React from 'react';

export const MiroGraphic = ({ className }) => (
  <svg viewBox="0 0 400 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Estructura de bloque con esquinas redondeadas invertidas */}
    <path 
      d="M400 0H140C62.6801 0 0 62.6801 0 140V400H260C337.32 400 400 337.32 400 260V0Z" 
      fill="currentColor" 
    />
    {/* El círculo central naranja */}
    <circle cx="180" cy="220" r="80" fill="#F04C14" />
  </svg>
);