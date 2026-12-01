import React from 'react';

// Ilustración juvenil principal para la sección Hero
export const HeroYouthIllustration = () => (
  <svg viewBox="0 0 460 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }} aria-hidden="true">
    {/* Fondo suave orgánico */}
    <ellipse cx="230" cy="185" rx="185" ry="145" fill="#ECFDF5" />
    <circle cx="370" cy="70" r="34" fill="#FEF3C7" />
    <circle cx="75" cy="285" r="24" fill="#EDE9FE" />

    {/* Hoja amazónica decorativa */}
    <path d="M365 280C395 250 420 265 415 295C395 305 375 298 365 280Z" fill="#A7F3D0" />
    <path d="M55 95C80 70 105 80 100 108C80 115 65 110 55 95Z" fill="#BAE6FD" />

    {/* Tarjeta central de laptop / estudio */}
    <rect x="115" y="95" width="230" height="150" rx="18" fill="#FFFFFF" stroke="#CBD8D0" strokeWidth="3" />
    <rect x="133" y="113" width="194" height="96" rx="10" fill="#064E3B" />

    {/* Contenido dentro de pantalla */}
    <circle cx="172" cy="150" r="18" fill="#10B981" />
    <path d="M164 150L170 156L181 144" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="205" y="137" width="96" height="10" rx="5" fill="#A7F3D0" />
    <rect x="205" y="156" width="70" height="8" rx="4" fill="#34D399" opacity="0.7" />
    <rect x="150" y="182" width="160" height="12" rx="6" fill="#047857" />

    {/* Base laptop */}
    <path d="M90 250H370C370 262 358 270 344 270H116C102 270 90 262 90 250Z" fill="#047857" />
    <rect x="202" y="253" width="56" height="5" rx="2.5" fill="#A7F3D0" />

    {/* Birrete educativo flotante */}
    <g transform="translate(310, 48)">
      <path d="M40 16L80 32L40 48L0 32L40 16Z" fill="#064E3B" />
      <path d="M16 39V56C16 62 27 67 40 67C53 67 64 62 64 56V39" fill="#047857" />
      <path d="M74 34V58" stroke="#F5B731" strokeWidth="3" strokeLinecap="round" />
      <circle cx="74" cy="61" r="4" fill="#F5B731" />
    </g>

    {/* Cohete de innovación */}
    <g transform="translate(52, 130) rotate(-15)">
      <path d="M24 6C34 16 38 34 32 48H16C10 34 14 16 24 6Z" fill="#F5B731" />
      <circle cx="24" cy="26" r="5" fill="#FFFFFF" />
      <path d="M16 40L8 48H16V40Z" fill="#064E3B" />
      <path d="M32 40L40 48H32V40Z" fill="#064E3B" />
    </g>

    {/* Estrellas doradas */}
    <path d="M115 62L118 70L126 73L118 76L115 84L112 76L104 73L112 70L115 62Z" fill="#F5B731" />
    <path d="M395 168L397 174L403 176L397 178L395 184L393 178L387 176L393 174L395 168Z" fill="#10B981" />
  </svg>
);

// Ilustraciones compactas por tipo de oportunidad para las tarjetas
export const OpportunityIllustration = ({ type, title, imageUrl }) => {
  if (imageUrl && imageUrl.trim() !== '') {
    return (
      <img
        src={imageUrl}
        alt={title}
        className="opp-card-img"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
    );
  }

  switch (type) {
    case 'science':
      return (
        <svg viewBox="0 0 140 140" fill="none" style={{ width: '110px', height: '110px' }} aria-hidden="true">
          <rect x="52" y="22" width="18" height="48" rx="6" transform="rotate(20 52 22)" fill="#064E3B" />
          <rect x="44" y="66" width="38" height="8" rx="4" fill="#10B981" />
          <path d="M78 36C96 48 96 84 74 96" stroke="#047857" strokeWidth="7" strokeLinecap="round" />
          <rect x="34" y="96" width="66" height="12" rx="6" fill="#064E3B" />
          <circle cx="96" cy="28" r="6" fill="#F5B731" />
          <circle cx="32" cy="48" r="4" fill="#8B5CF6" />
        </svg>
      );
    case 'vocational':
      return (
        <svg viewBox="0 0 140 140" fill="none" style={{ width: '110px', height: '110px' }} aria-hidden="true">
          <circle cx="70" cy="48" r="20" fill="#064E3B" />
          <path d="M38 106C38 86 52 74 70 74C88 74 102 86 102 106" fill="#047857" />
          <rect x="54" y="76" width="32" height="30" rx="5" fill="#FFFFFF" stroke="#064E3B" strokeWidth="2.5" />
          <path d="M62 86H78M62 94H74" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <circle cx="106" cy="36" r="7" fill="#F5B731" />
        </svg>
      );
    case 'startup':
      return (
        <svg viewBox="0 0 140 140" fill="none" style={{ width: '110px', height: '110px' }} aria-hidden="true">
          <rect x="26" y="34" width="88" height="58" rx="10" fill="#064E3B" />
          <rect x="34" y="42" width="72" height="42" rx="6" fill="#FFFFFF" />
          <circle cx="70" cy="61" r="12" fill="#FEF3C7" stroke="#F5B731" strokeWidth="2.5" />
          <path d="M70 55V63M66 67H74" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 96H122C122 102 116 106 110 106H30C24 106 18 102 18 96Z" fill="#047857" />
        </svg>
      );
    case 'scholarship':
      return (
        <svg viewBox="0 0 140 140" fill="none" style={{ width: '110px', height: '110px' }} aria-hidden="true">
          <path d="M70 28L116 46L70 64L24 46L70 28Z" fill="#064E3B" />
          <path d="M42 54V74C42 82 54 88 70 88C86 88 98 82 98 74V54" fill="#047857" />
          <path d="M108 49V76" stroke="#F5B731" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="108" cy="80" r="5" fill="#F5B731" />
          <rect x="44" y="96" width="52" height="14" rx="7" fill="#FEF3C7" stroke="#F5B731" strokeWidth="2" />
          <rect x="64" y="96" width="12" height="14" fill="#BE185D" />
        </svg>
      );
    case 'writing':
      return (
        <svg viewBox="0 0 140 140" fill="none" style={{ width: '110px', height: '110px' }} aria-hidden="true">
          <rect x="34" y="24" width="66" height="88" rx="10" fill="#FFFFFF" stroke="#064E3B" strokeWidth="3" />
          <path d="M48 44H86M48 58H86M48 72H76M48 86H68" stroke="#CBD8D0" strokeWidth="4" strokeLinecap="round" />
          <path d="M84 96L110 48L118 53L92 101L80 105L84 96Z" fill="#F5B731" stroke="#064E3B" strokeWidth="2" />
        </svg>
      );
    case 'contest':
    default:
      return (
        <svg viewBox="0 0 140 140" fill="none" style={{ width: '110px', height: '110px' }} aria-hidden="true">
          <path d="M46 30H94V58C94 73 83 84 70 84C57 84 46 73 46 58V30Z" fill="#F5B731" />
          <path d="M46 38H32C32 52 38 60 46 60" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <path d="M94 38H108C108 52 102 60 94 60" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
          <rect x="65" y="84" width="10" height="16" fill="#D97706" />
          <rect x="48" y="100" width="44" height="10" rx="5" fill="#064E3B" />
          <path d="M70 42L73 49L80 50L75 55L76 62L70 58L64 62L65 55L60 50L67 49L70 42Z" fill="#FFFFFF" />
        </svg>
      );
  }
};

