import type { ArtworkId } from '../lib/artwork';

export type CharacterMood = 'neutral' | 'happy' | 'thinking' | 'cheering';

interface CharacterPreset {
  bg: string;
  hair: string;
  skin: string;
  shirt: string;
  glasses?: boolean;
  hairStyle: 'bob' | 'curly' | 'short' | 'bun' | 'bearded';
}

const CHARACTER_PRESETS: CharacterPreset[] = [
  { bg: '#2C8C5B', hair: '#2D2621', skin: '#F4C6A0', shirt: '#C4451E', hairStyle: 'short' },
  { bg: '#E38B29', hair: '#5A341C', skin: '#E9B288', shirt: '#1B5E43', glasses: true, hairStyle: 'bob' },
  { bg: '#3278B8', hair: '#1F1E22', skin: '#F2C19E', shirt: '#7C3AED', hairStyle: 'bearded' },
  { bg: '#C84B31', hair: '#F4B43A', skin: '#F7CEAE', shirt: '#1E3A5F', hairStyle: 'curly' },
  { bg: '#6E56CF', hair: '#3B2820', skin: '#D99B72', shirt: '#E57A5A', glasses: true, hairStyle: 'bun' },
  { bg: '#1D7874', hair: '#7D3C1D', skin: '#F3C5A2', shirt: '#D97706', hairStyle: 'bob' }
];

function hashSpeaker(name: string): number {
  let h = 0;
  for (let i = 0; i < name.length; i += 1) {
    h = (h * 31 + name.charCodeAt(i)) % 997;
  }
  return Math.abs(h);
}

/** Geometric flat-vector speaker portrait inspired by expressive illustrated learning apps */
export function CharacterAvatar({
  speaker,
  mood = 'neutral',
  size = 48
}: {
  speaker: string;
  mood?: CharacterMood;
  size?: number;
}) {
  const preset = CHARACTER_PRESETS[hashSpeaker(speaker) % CHARACTER_PRESETS.length];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, borderRadius: '14px' }}
    >
      <rect width="64" height="64" rx="14" fill={preset.bg} />

      {/* Shoulders */}
      <path d="M12 64C12 52 21 47 32 47C43 47 52 52 52 64H12Z" fill={preset.shirt} />
      <rect x="27" y="42" width="10" height="8" rx="4" fill={preset.skin} />

      {/* Back hair for bob/bun/curly */}
      {preset.hairStyle === 'bob' && (
        <rect x="14" y="13" width="36" height="33" rx="14" fill={preset.hair} />
      )}
      {preset.hairStyle === 'bun' && (
        <>
          <circle cx="32" cy="11" r="8" fill={preset.hair} />
          <rect x="16" y="14" width="32" height="28" rx="14" fill={preset.hair} />
        </>
      )}
      {preset.hairStyle === 'curly' && (
        <>
          <circle cx="18" cy="20" r="8" fill={preset.hair} />
          <circle cx="46" cy="20" r="8" fill={preset.hair} />
          <circle cx="25" cy="14" r="8" fill={preset.hair} />
          <circle cx="39" cy="14" r="8" fill={preset.hair} />
        </>
      )}

      {/* Ears */}
      <circle cx="17" cy="31" r="4.5" fill={preset.skin} />
      <circle cx="47" cy="31" r="4.5" fill={preset.skin} />

      {/* Head */}
      <rect x="18" y="16" width="28" height="29" rx="12" fill={preset.skin} />

      {/* Top hair / bangs */}
      {preset.hairStyle === 'short' && (
        <path d="M17 24C17 15 24 11 33 11C42 11 47 16 47 24C42 20 35 19 29 21C24 22 20 22 17 24Z" fill={preset.hair} />
      )}
      {preset.hairStyle === 'bearded' && (
        <>
          <path d="M17 24C17 15 24 12 32 12C40 12 47 15 47 24C42 20 23 20 17 24Z" fill={preset.hair} />
          <path d="M18 33C18 42 24 46 32 46C40 46 46 42 46 33H41C40 37 36 39 32 39C28 39 24 37 23 33H18Z" fill={preset.hair} />
        </>
      )}
      {(preset.hairStyle === 'bob' || preset.hairStyle === 'bun') && (
        <path d="M18 24C18 16 24 13 32 13C40 13 46 16 46 24C40 20 28 19 18 24Z" fill={preset.hair} />
      )}

      {/* Eyes */}
      <ellipse cx="26.5" cy="29.5" rx="3.4" ry="3.8" fill="#FFFFFF" />
      <ellipse cx="37.5" cy="29.5" rx="3.4" ry="3.8" fill="#FFFFFF" />
      <circle cx="27.2" cy="29.7" r="1.9" fill="#1E1B18" />
      <circle cx="38.2" cy="29.7" r="1.9" fill="#1E1B18" />

      {/* Optional glasses */}
      {preset.glasses && (
        <g stroke="#1E1B18" strokeWidth="1.8">
          <circle cx="26.5" cy="29.5" r="5" />
          <circle cx="37.5" cy="29.5" r="5" />
          <path d="M31.5 29.5H32.5" />
        </g>
      )}

      {/* Cheeks */}
      <circle cx="22.5" cy="34.5" r="2.2" fill="#E57A5A" fillOpacity="0.45" />
      <circle cx="41.5" cy="34.5" r="2.2" fill="#E57A5A" fillOpacity="0.45" />

      {/* Expression */}
      {mood === 'cheering' || mood === 'happy' ? (
        <path d="M27.5 36.5C29 39.5 35 39.5 36.5 36.5" stroke="#1E1B18" strokeWidth="2.2" strokeLinecap="round" />
      ) : mood === 'thinking' ? (
        <path d="M29 37.5H35" stroke="#1E1B18" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <path d="M28.5 36.8C30.2 38.4 33.8 38.4 35.5 36.8" stroke="#1E1B18" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}

/** Original Vólaris mascot: a friendly geometric swallow/swift companion wearing a traveler scarf */
export function VolarisCompanion({
  mood = 'neutral',
  size = 76
}: {
  mood?: CharacterMood;
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      {/* Soft ground shadow */}
      <ellipse cx="48" cy="87" rx="26" ry="5" fill="#1E1B18" fillOpacity="0.14" />

      {/* Tail & wing accents */}
      <path d="M18 54C11 49 11 39 20 38L28 50L18 54Z" fill="#0C3FA3" />
      <path
        d={mood === 'cheering' ? 'M76 42C86 30 90 36 82 48L70 54L76 42Z' : 'M74 54C83 49 83 40 74 39L68 50L74 54Z'}
        fill="#0C3FA3"
      />

      {/* Round geometric body */}
      <rect x="22" y="20" width="52" height="58" rx="26" fill="#1459D9" />
      {/* Bright ice-white belly */}
      <path d="M30 56C30 47 38 43 48 43C58 43 66 47 66 56V62C66 71 58 78 48 78C38 78 30 71 30 62V56Z" fill="#F4F8FF" />

      {/* Sun-gold crest feather (nod to the acute accent in Vólaris) */}
      <path d="M44 21L53 9L57 18L44 21Z" fill="#FBBF24" />

      {/* Fresh teal traveler scarf */}
      <rect x="24" y="49" width="48" height="9" rx="4.5" fill="#0D7A5F" />
      <path d="M56 56L65 71L57 73L50 58H56Z" fill="#085A45" />

      {/* Eyes */}
      <circle cx="38" cy="36" r="6.5" fill="#FFFFFF" />
      <circle cx="58" cy="36" r="6.5" fill="#FFFFFF" />
      {mood === 'cheering' ? (
        <>
          <path d="M35 36.5C36.5 33.5 39.5 33.5 41 36.5" stroke="#1E1B18" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M55 36.5C56.5 33.5 59.5 33.5 61 36.5" stroke="#1E1B18" strokeWidth="2.6" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="39" cy="36" r="3.2" fill="#1E1B18" />
          <circle cx="57" cy="36" r="3.2" fill="#1E1B18" />
          <circle cx="40.2" cy="34.8" r="1.1" fill="#FFFFFF" />
          <circle cx="58.2" cy="34.8" r="1.1" fill="#FFFFFF" />
        </>
      )}

      {/* Beak */}
      <path d="M48 39L53.5 45H42.5L48 39Z" fill="#F6B73C" />
      {mood === 'happy' || mood === 'cheering' ? (
        <path d="M44 45L48 49.5L52 45H44Z" fill="#D97706" />
      ) : null}

      {/* Feet */}
      <rect x="36" y="77" width="6" height="8" rx="3" fill="#D97706" />
      <rect x="54" y="77" width="6" height="8" rx="3" fill="#D97706" />
    </svg>
  );
}

/** Flat-vector topic illustrations for roadmap nodes and 2x2 visual choice cards */
export function TopicArtwork({ id, size = 54 }: { id: ArtworkId; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      {id === 'coffee' && (
        <>
          <rect x="14" y="24" width="28" height="24" rx="6" fill="#C4451E" />
          <path d="M42 28H47C50 28 52 30.5 52 33.5C52 36.5 50 39 47 39H42" stroke="#C4451E" strokeWidth="4.5" />
          <rect x="10" y="48" width="38" height="5" rx="2.5" fill="#16794B" />
          <path d="M23 19C23 15 26 15 26 11M31 19C31 15 34 15 34 11" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {id === 'takeaway' && (
        <>
          <path d="M18 22H46L49 52H15L18 22Z" fill="#D97706" />
          <path d="M24 22V17C24 13 27.5 10 32 10C36.5 10 40 13 40 17V22" stroke="#16794B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="37" r="7" fill="#FFFBF2" />
          <path d="M29 37L31.5 39.5L36 34.5" stroke="#16794B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {id === 'handshake' && (
        <>
          <circle cx="22" cy="24" r="9" fill="#16794B" />
          <circle cx="42" cy="24" r="9" fill="#C4451E" />
          <rect x="11" y="36" width="22" height="16" rx="8" fill="#52D196" />
          <rect x="31" y="36" width="22" height="16" rx="8" fill="#F28765" />
        </>
      )}
      {id === 'compass' && (
        <>
          <circle cx="32" cy="32" r="22" fill="#FEF3D7" stroke="#16794B" strokeWidth="4" />
          <polygon points="32,15 38,32 32,29 26,32" fill="#C4451E" />
          <polygon points="32,49 26,32 32,35 38,32" fill="#16794B" />
          <circle cx="32" cy="32" r="3.5" fill="#1E1B18" />
        </>
      )}
      {id === 'calendar' && (
        <>
          <rect x="12" y="16" width="40" height="36" rx="8" fill="#FFF4DE" stroke="#16794B" strokeWidth="3.5" />
          <path d="M12 24C12 19.6 15.6 16 20 16H44C48.4 16 52 19.6 52 24V27H12V24Z" fill="#C4451E" />
          <rect x="20" y="10" width="4" height="10" rx="2" fill="#1E1B18" />
          <rect x="40" y="10" width="4" height="10" rx="2" fill="#1E1B18" />
          <rect x="20" y="33" width="8" height="8" rx="2" fill="#16794B" />
          <rect x="33" y="33" width="11" height="4" rx="2" fill="#D97706" />
          <rect x="33" y="40" width="8" height="4" rx="2" fill="#8B8174" />
        </>
      )}
      {id === 'mountain' && (
        <>
          <circle cx="46" cy="18" r="7" fill="#F6B73C" />
          <polygon points="8,52 28,18 48,52" fill="#16794B" />
          <polygon points="28,18 35,30 28,27 21,30" fill="#FFFBF2" />
          <polygon points="28,52 44,26 58,52" fill="#0F5936" />
        </>
      )}
      {id === 'receipt' && (
        <>
          <path d="M16 12H48V52L43 48L38 52L32 48L26 52L21 48L16 52V12Z" fill="#FFF4DE" stroke="#16794B" strokeWidth="3" />
          <rect x="23" y="21" width="18" height="4" rx="2" fill="#C4451E" />
          <rect x="23" y="29" width="12" height="3.5" rx="1.75" fill="#16794B" />
          <rect x="23" y="36" width="16" height="3.5" rx="1.75" fill="#8B8174" />
        </>
      )}
      {id === 'bakery' && (
        <>
          <path d="M12 38C12 24 22 18 32 18C42 18 52 24 52 38C52 44 46 47 32 47C18 47 12 44 12 38Z" fill="#E38B29" />
          <path d="M24 22L28 32M34 20L36 31M43 24L42 33" stroke="#FFF4DE" strokeWidth="3.2" strokeLinecap="round" />
        </>
      )}
      {id === 'train' && (
        <>
          <rect x="16" y="12" width="32" height="34" rx="8" fill="#16794B" />
          <rect x="21" y="18" width="22" height="12" rx="4" fill="#FFF4DE" />
          <circle cx="24" cy="38" r="3.5" fill="#F6B73C" />
          <circle cx="40" cy="38" r="3.5" fill="#F6B73C" />
          <path d="M20 46L14 54M44 46L50 54M17 51H47" stroke="#C4451E" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
      {id === 'market' && (
        <>
          <path d="M12 26H52L47 49H17L12 26Z" fill="#C4451E" />
          <path d="M22 26L28 14M42 26L36 14" stroke="#16794B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="26" cy="24" r="5" fill="#F6B73C" />
          <circle cx="38" cy="24" r="5" fill="#52D196" />
        </>
      )}
      {id === 'metro' && (
        <>
          <circle cx="32" cy="32" r="22" fill="#16794B" />
          <path d="M20 42V22L32 34L44 22V42" stroke="#FFFBF2" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {id === 'morning' && (
        <>
          <circle cx="32" cy="36" r="14" fill="#F6B73C" />
          <path d="M32 12V17M14 24L18 27M50 24L46 27M10 38H54" stroke="#C4451E" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="12" y="42" width="40" height="8" rx="4" fill="#16794B" />
        </>
      )}
      {id === 'chat' && (
        <>
          <rect x="10" y="14" width="34" height="24" rx="8" fill="#16794B" />
          <polygon points="18,38 26,38 18,45" fill="#16794B" />
          <rect x="24" y="28" width="30" height="22" rx="8" fill="#C4451E" />
          <circle cx="34" cy="39" r="2.2" fill="#FFFBF2" />
          <circle cx="40" cy="39" r="2.2" fill="#FFFBF2" />
          <circle cx="46" cy="39" r="2.2" fill="#FFFBF2" />
        </>
      )}
      {id === 'ticket' && (
        <>
          <rect x="10" y="20" width="44" height="24" rx="6" fill="#E38B29" />
          <circle cx="10" cy="32" r="5" fill="var(--bg-card)" />
          <circle cx="54" cy="32" r="5" fill="var(--bg-card)" />
          <path d="M32 22V42" stroke="#FFFBF2" strokeWidth="3" strokeDasharray="4 4" />
          <rect x="17" y="28" width="10" height="8" rx="2" fill="#16794B" />
        </>
      )}
      {id === 'clock' && (
        <>
          <circle cx="32" cy="32" r="21" fill="#FFF4DE" stroke="#C4451E" strokeWidth="4" />
          <path d="M32 20V32L41 37" stroke="#16794B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {id === 'book' && (
        <>
          <rect x="14" y="14" width="36" height="11" rx="4" fill="#16794B" />
          <rect x="16" y="27" width="34" height="11" rx="4" fill="#E38B29" />
          <rect x="12" y="40" width="38" height="11" rx="4" fill="#C4451E" />
          <rect x="22" y="27" width="5" height="14" fill="#FFFBF2" />
        </>
      )}
    </svg>
  );
}

/** Celebratory hexagonal badge for session completion (inspired by illustrated level unlock cards) */
export function HexMasteryBadge({ level }: { level: number }) {
  return (
    <svg width="112" height="112" viewBox="0 0 112 112" fill="none" aria-hidden="true">
      <polygon
        points="56,6 99,31 99,81 56,106 13,81 13,31"
        fill="#FEF3D7"
        stroke="#D97706"
        strokeWidth="5"
      />
      <polygon
        points="56,16 90,36 90,76 56,96 22,76 22,36"
        fill="#1459D9"
      />
      <path d="M40 45L56 72L72 45" stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="square" />
      <path d="M51 35L63 29" stroke="#FBBF24" strokeWidth="5.5" strokeLinecap="square" />
      <rect x="34" y="76" width="44" height="18" rx="9" fill="#0D7A5F" />
      <text
        x="56"
        y="89"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        LV. {level}
      </text>
    </svg>
  );
}
