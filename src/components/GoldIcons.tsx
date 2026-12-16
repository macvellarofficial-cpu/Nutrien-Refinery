import { motion } from 'framer-motion';

function GoldDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FBF0BA" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#A57F15" />
      </linearGradient>
    </defs>
  );
}

export function ServiceGoldIcon({ serviceId, className = 'w-9 h-9' }: { serviceId: string; className?: string }) {
  const gradId = `gold-grad-${serviceId}`;

  switch (serviceId) {
    case 'gold-assaying':
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08, rotate: 3 }} transition={{ type: 'spring', stiffness: 280 }}>
          <GoldDefs id={gradId} />
          <motion.path d="M24 6L38 14V34L24 42L10 34V14L24 6Z" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinejoin="round" initial={{ pathLength: 0.4 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
          <motion.circle cx="24" cy="24" r="6.5" stroke={`url(#${gradId})`} strokeWidth="1.6" />
          <path d="M24 13V17.5M24 30.5V35M13 24H17.5M30.5 24H35" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeLinecap="round" />
        </motion.svg>
      );
    case 'gold-refining':
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08, y: -2 }} transition={{ type: 'spring', stiffness: 280 }}>
          <GoldDefs id={gradId} />
          <motion.path d="M12 16H36L32 38H16L12 16Z" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinejoin="round" initial={{ pathLength: 0.4 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
          <path d="M18 25C18 21.5 24 19 24 14C24 19 30 21.5 30 25C30 28.5 27.3 31 24 31C20.7 31 18 28.5 18 25Z" stroke={`url(#${gradId})`} strokeWidth="1.6" />
          <path d="M9 16H39" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinecap="round" />
        </motion.svg>
      );
    case 'gold-smelting':
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08 }} transition={{ type: 'spring', stiffness: 280 }}>
          <GoldDefs id={gradId} />
          <path d="M10 18H28L25 29H13L10 18Z" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M28 21H34C35.5 21 37 22.5 37 24V28" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinecap="round" />
          <motion.path d="M37 31C37 34 39 36 39 38C39 40 37.2 41.5 35.5 41.5C33.8 41.5 32 40 32 38C32 36 34 34 34 31" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinecap="round" animate={{ opacity: [0.65, 1, 0.65] }} transition={{ duration: 2.2, repeat: Infinity }} />
          <path d="M11 39H29" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinecap="round" />
        </motion.svg>
      );
    case 'purity-testing':
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08, rotate: -4 }}>
          <GoldDefs id={gradId} />
          <rect x="8" y="10" width="32" height="22" rx="3" stroke={`url(#${gradId})`} strokeWidth="1.6" />
          <motion.path d="M12 25L18 19L23 23L29 14L36 22" stroke={`url(#${gradId})`} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0.2 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} />
          <path d="M18 38H30M24 32V38" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinecap="round" />
        </motion.svg>
      );
    case 'laboratory-analysis':
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08 }}>
          <GoldDefs id={gradId} />
          <path d="M19 8H29M21 8V18L11 35C10 37 11.4 40 14 40H34C36.6 40 38 37 37 35L27 18V8" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M14 31H34" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeDasharray="3 3" />
        </motion.svg>
      );
    case 'bullion-manufacturing':
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08, y: -2 }}>
          <GoldDefs id={gradId} />
          <path d="M12 31L16 21H32L36 31H12Z" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8 38L12 31H36L40 38H8Z" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M18 15L21 10H27L30 15" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeLinejoin="round" />
        </motion.svg>
      );
    case 'export-documentation':
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08 }}>
          <GoldDefs id={gradId} />
          <path d="M12 8H30L36 14V40H12V8Z" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M29 8V15H36" stroke={`url(#${gradId})`} strokeWidth="1.5" />
          <circle cx="24" cy="28" r="5" stroke={`url(#${gradId})`} strokeWidth="1.5" />
          <path d="M22 28L23.5 29.5L26.5 26.5" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeLinecap="round" />
        </motion.svg>
      );
    case 'secure-vault-storage':
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08 }}>
          <GoldDefs id={gradId} />
          <rect x="8" y="9" width="32" height="30" rx="4" stroke={`url(#${gradId})`} strokeWidth="1.6" />
          <motion.circle cx="24" cy="24" r="8" stroke={`url(#${gradId})`} strokeWidth="1.6" whileHover={{ rotate: 90 }} transition={{ duration: 0.6 }} />
          <path d="M24 16V32M16 24H32" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeLinecap="round" />
        </motion.svg>
      );
    case 'gold-trading':
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08 }}>
          <GoldDefs id={gradId} />
          <circle cx="24" cy="24" r="15" stroke={`url(#${gradId})`} strokeWidth="1.6" />
          <path d="M16 28L21 22L26 25L33 17" stroke={`url(#${gradId})`} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M29 17H33V21" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      );
    default:
      return (
        <motion.svg viewBox="0 0 48 48" fill="none" className={className} whileHover={{ scale: 1.08 }}>
          <GoldDefs id={gradId} />
          <path d="M6 25L40 12L31 36L23 28L16 33L18 25L6 25Z" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeLinejoin="round" />
        </motion.svg>
      );
  }
}

export function GoldAtomLatticeSvg({ className = 'w-44 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
      <GoldDefs id="auLatticeGrad" />
      <motion.circle
        cx="100"
        cy="100"
        r="76"
        stroke="url(#auLatticeGrad)"
        strokeWidth="1"
        strokeDasharray="4 6"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '100px 100px' }}
      />
      <motion.ellipse
        cx="100"
        cy="100"
        rx="80"
        ry="28"
        stroke="url(#auLatticeGrad)"
        strokeWidth="1.25"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '100px 100px' }}
      />
      <motion.ellipse
        cx="100"
        cy="100"
        rx="80"
        ry="28"
        stroke="#10B981"
        strokeOpacity="0.6"
        strokeWidth="1.1"
        transform="rotate(60 100 100)"
        animate={{ rotate: [60, 420] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '100px 100px' }}
      />
      <motion.ellipse
        cx="100"
        cy="100"
        rx="80"
        ry="28"
        stroke="url(#auLatticeGrad)"
        strokeOpacity="0.7"
        strokeWidth="1.1"
        transform="rotate(120 100 100)"
        animate={{ rotate: [120, -240] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '100px 100px' }}
      />
      <circle cx="100" cy="100" r="22" fill="url(#auLatticeGrad)" fillOpacity="0.14" stroke="url(#auLatticeGrad)" strokeWidth="1.5" />
      <text x="100" y="98" textAnchor="middle" fill="#F3DF8D" fontSize="13" fontWeight="800" fontFamily="Montserrat, sans-serif">
        Au
      </text>
      <text x="100" y="112" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="JetBrains Mono, monospace">
        79 · 999.9‰
      </text>
    </svg>
  );
}

export function MicroscopePrecisionSvg({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <motion.svg viewBox="0 0 64 64" fill="none" className={className} whileHover={{ scale: 1.07 }}>
      <GoldDefs id="microscopeGrad" />
      <path d="M16 54H48" stroke="url(#microscopeGrad)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24 54V46H40V54" stroke="url(#microscopeGrad)" strokeWidth="1.6" />
      <motion.path
        d="M36 14L44 22L31 35L23 27L36 14Z"
        stroke="url(#microscopeGrad)"
        strokeWidth="1.7"
        strokeLinejoin="round"
        initial={{ pathLength: 0.3 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      />
      <path d="M25 29L20 34" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
      <path d="M39 27C45 31 46 40 40 46" stroke="url(#microscopeGrad)" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M18 40H32" stroke="url(#microscopeGrad)" strokeWidth="1.6" strokeLinecap="round" />
    </motion.svg>
  );
}

export function QuoteOrnamentSvg({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <motion.svg viewBox="0 0 40 32" fill="none" className={className} initial={{ opacity: 0.4, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
      <GoldDefs id="quoteGrad" />
      <path d="M14 6H4V18H12V26H4" stroke="url(#quoteGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 6H24V18H32V26H24" stroke="url(#quoteGrad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}
