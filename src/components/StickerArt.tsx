import React from 'react';
import type { StickerDef, StickerThemeId } from '../types/calendar';

export const STICKER_THEMES: { id: StickerThemeId; label: string; badge: string }[] = [
  { id: 'christmas', label: '聖誕主題', badge: '🎄' },
  { id: 'newyear', label: '新年主題', badge: '🧧' },
  { id: 'daily', label: '日常生活主題', badge: '☀️' },
];

export const STICKER_LIST: StickerDef[] = [
  // 聖誕主題
  { id: 'xmas_tree', theme: 'christmas', label: '聖誕樹' },
  { id: 'xmas_santa', theme: 'christmas', label: '聖誕帽' },
  { id: 'xmas_gift', theme: 'christmas', label: '聖誕禮盒' },
  { id: 'xmas_snowman', theme: 'christmas', label: '雪人' },
  { id: 'xmas_bell', theme: 'christmas', label: '金色鈴鐺' },
  { id: 'xmas_sock', theme: 'christmas', label: '聖誕襪' },
  { id: 'xmas_deer', theme: 'christmas', label: '小馴鹿' },
  { id: 'xmas_cookie', theme: 'christmas', label: '薑餅人' },

  // 新年主題
  { id: 'ny_red_env', theme: 'newyear', label: '福氣紅包' },
  { id: 'ny_lantern', theme: 'newyear', label: '喜慶燈籠' },
  { id: 'ny_firework', theme: 'newyear', label: '璀璨煙火' },
  { id: 'ny_orange', theme: 'newyear', label: '大吉大利' },
  { id: 'ny_ingot', theme: 'newyear', label: '金元寶' },
  { id: 'ny_couplet', theme: 'newyear', label: '春字斗方' },
  { id: 'ny_lion', theme: 'newyear', label: '祥獅獻瑞' },
  { id: 'ny_tea', theme: 'newyear', label: '團圓好茶' },

  // 日常生活主題
  { id: 'daily_panda', theme: 'daily', label: '貓熊' },
  { id: 'daily_chipmunk', theme: 'daily', label: '花栗鼠' },
  { id: 'daily_sun', theme: 'daily', label: '太陽' },
  { id: 'daily_heart', theme: 'daily', label: '愛心' },
  { id: 'daily_clover', theme: 'daily', label: '四葉幸運草' },
  { id: 'daily_smile', theme: 'daily', label: '笑臉' },
];

export const STICKER_MAP: Record<string, StickerDef> = Object.fromEntries(
  STICKER_LIST.map((s) => [s.id, s])
);

export const StickerSvg: React.FC<{
  stickerId: string;
  className?: string;
}> = ({ stickerId, className = 'w-6 h-6' }) => {
  const def = STICKER_MAP[stickerId];
  const label = def?.label || '貼紙';

  const renderArt = () => {
    switch (stickerId) {
      // === 聖誕主題 ===
      case 'xmas_tree':
        return (
          <>
            <rect x="20" y="34" width="8" height="7" rx="1.5" fill="#7A3E22" />
            <polygon points="24,8 12,22 36,22" fill="#2E6B47" />
            <polygon points="24,15 9,30 39,30" fill="#3A8257" />
            <polygon points="24,22 7,36 41,36" fill="#265B3C" />
            <polygon points="24,4 25.8,8.2 30.2,8.5 26.8,11.3 27.9,15.6 24,13.2 20.1,15.6 21.2,11.3 17.8,8.5 22.2,8.2" fill="#F4C95D" />
            <circle cx="20" cy="24" r="2" fill="#C93B2B" />
            <circle cx="29" cy="28" r="2" fill="#F4C95D" />
            <circle cx="17" cy="33" r="2" fill="#F4C95D" />
            <circle cx="30" cy="34" r="2" fill="#C93B2B" />
          </>
        );
      case 'xmas_santa':
        return (
          <>
            <path d="M10 30 C12 14, 24 8, 36 16 L32 30 Z" fill="#C93B2B" />
            <circle cx="37" cy="18" r="4.5" fill="#FFFDF8" />
            <rect x="8" y="28" width="28" height="8" rx="4" fill="#FFFDF8" />
            <circle cx="22" cy="37" r="3" fill="#F29B7E" opacity="0.4" />
          </>
        );
      case 'xmas_gift':
        return (
          <>
            <rect x="10" y="18" width="28" height="22" rx="3" fill="#C93B2B" />
            <rect x="8" y="14" width="32" height="7" rx="2" fill="#DF4C3B" />
            <rect x="21" y="14" width="6" height="26" fill="#F4C95D" />
            <rect x="10" y="26" width="28" height="4" fill="#F4C95D" />
            <path d="M24 14 C18 7, 12 10, 16 14 Z" fill="#F4C95D" />
            <path d="M24 14 C30 7, 36 10, 32 14 Z" fill="#F4C95D" />
          </>
        );
      case 'xmas_snowman':
        return (
          <>
            <circle cx="24" cy="31" r="10.5" fill="#FFFDF8" stroke="#D8CFC2" strokeWidth="1" />
            <circle cx="24" cy="17.5" r="7.5" fill="#FFFDF8" stroke="#D8CFC2" strokeWidth="1" />
            <rect x="17" y="7" width="14" height="4.5" rx="1.5" fill="#2B1810" />
            <rect x="14" y="10.5" width="20" height="2.2" rx="1" fill="#2B1810" />
            <path d="M16 23 Q24 26 32 23 L30 26 Q24 29 18 26 Z" fill="#C93B2B" />
            <circle cx="21.5" cy="16.5" r="1.2" fill="#2B1810" />
            <circle cx="26.5" cy="16.5" r="1.2" fill="#2B1810" />
            <polygon points="24,18 30,19.5 24,20.5" fill="#E06D53" />
            <circle cx="24" cy="30" r="1.3" fill="#2B1810" />
            <circle cx="24" cy="35" r="1.3" fill="#2B1810" />
          </>
        );
      case 'xmas_bell':
        return (
          <>
            <path d="M24 11 C17 11, 14 18, 13 28 L10 33 L38 33 L35 28 C34 18, 31 11, 24 11 Z" fill="#E6A82E" />
            <circle cx="24" cy="35" r="3.5" fill="#B87D14" />
            <ellipse cx="19" cy="12" rx="5" ry="2.8" transform="rotate(-25 19 12)" fill="#3D6B52" />
            <ellipse cx="29" cy="12" rx="5" ry="2.8" transform="rotate(25 29 12)" fill="#3D6B52" />
            <circle cx="24" cy="12" r="2.6" fill="#C93B2B" />
          </>
        );
      case 'xmas_sock':
        return (
          <>
            <path d="M17 10 H29 V25 L35 30 C38 33, 35 40, 29 39 L19 36 C15 35, 16 30, 17 26 Z" fill="#C93B2B" />
            <rect x="15" y="9" width="16" height="6" rx="2.5" fill="#FFFDF8" />
            <circle cx="22" cy="24" r="2" fill="#F4C95D" />
            <circle cx="27" cy="32" r="2" fill="#FFFDF8" />
          </>
        );
      case 'xmas_deer':
        return (
          <>
            <path d="M16 14 L12 7 M14 10 L10 11" stroke="#7A3E22" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M32 14 L36 7 M34 10 L38 11" stroke="#7A3E22" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="14" cy="17" rx="4" ry="2.5" transform="rotate(-20 14 17)" fill="#A4663F" />
            <ellipse cx="34" cy="17" rx="4" ry="2.5" transform="rotate(20 34 17)" fill="#A4663F" />
            <circle cx="24" cy="25" r="11" fill="#B5754A" />
            <ellipse cx="24" cy="29" rx="7" ry="5" fill="#EED3B8" />
            <circle cx="20" cy="22" r="1.5" fill="#2B1810" />
            <circle cx="28" cy="22" r="1.5" fill="#2B1810" />
            <circle cx="24" cy="27.5" r="2.8" fill="#C93B2B" />
          </>
        );
      case 'xmas_cookie':
        return (
          <>
            <circle cx="24" cy="14" r="6.5" fill="#B87339" />
            <path d="M12 23 H36" stroke="#B87339" strokeWidth="5.5" strokeLinecap="round" />
            <rect x="18" y="20" width="12" height="12" rx="3" fill="#B87339" />
            <path d="M20 31 L18 39 M28 31 L30 39" stroke="#B87339" strokeWidth="5" strokeLinecap="round" />
            <circle cx="22" cy="13" r="1.1" fill="#FFFDF8" />
            <circle cx="26" cy="13" r="1.1" fill="#FFFDF8" />
            <path d="M21.5 16.5 Q24 18.5 26.5 16.5" fill="none" stroke="#FFFDF8" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="24" cy="24" r="1.4" fill="#C93B2B" />
            <circle cx="24" cy="29" r="1.4" fill="#3D6B52" />
          </>
        );

      // === 新年主題 ===
      case 'ny_red_env':
        return (
          <>
            <rect x="13" y="9" width="22" height="30" rx="3" fill="#C93B2B" />
            <path d="M13 15 Q24 24 35 15" fill="#B22D1F" />
            <circle cx="24" cy="22" r="6" fill="#F4C95D" />
            <rect x="22" y="20" width="4" height="4" fill="#C93B2B" />
          </>
        );
      case 'ny_lantern':
        return (
          <>
            <line x1="24" y1="6" x2="24" y2="11" stroke="#D99B26" strokeWidth="2" />
            <ellipse cx="24" cy="23" rx="12" ry="11" fill="#C93B2B" />
            <ellipse cx="24" cy="23" rx="7" ry="11" fill="none" stroke="#F4C95D" strokeWidth="1.2" />
            <rect x="18" y="10" width="12" height="3.5" rx="1" fill="#F4C95D" />
            <rect x="18" y="32.5" width="12" height="3.5" rx="1" fill="#F4C95D" />
            <line x1="21" y1="36" x2="21" y2="41" stroke="#D99B26" strokeWidth="1.6" />
            <line x1="24" y1="36" x2="24" y2="42" stroke="#C93B2B" strokeWidth="1.6" />
            <line x1="27" y1="36" x2="27" y2="41" stroke="#D99B26" strokeWidth="1.6" />
          </>
        );
      case 'ny_firework':
        return (
          <>
            <circle cx="24" cy="24" r="4" fill="#F4C95D" />
            <path d="M24 8 V15 M24 33 V40 M8 24 H15 M33 24 H40" stroke="#C93B2B" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M12.5 12.5 L17.5 17.5 M30.5 30.5 L35.5 35.5 M35.5 12.5 L30.5 17.5 M17.5 30.5 L12.5 35.5" stroke="#E6A82E" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="24" cy="7" r="1.8" fill="#F4C95D" />
            <circle cx="40" cy="24" r="1.8" fill="#F4C95D" />
            <circle cx="8" cy="24" r="1.8" fill="#F4C95D" />
            <circle cx="24" cy="40" r="1.8" fill="#F4C95D" />
          </>
        );
      case 'ny_orange':
        return (
          <>
            <ellipse cx="27" cy="12" rx="5.5" ry="2.8" transform="rotate(-20 27 12)" fill="#3D6B52" />
            <circle cx="24" cy="27" r="12" fill="#E87A24" />
            <circle cx="20" cy="22" r="2.2" fill="#F9B872" opacity="0.7" />
            <path d="M24 15 V11" stroke="#5C3A1E" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'ny_ingot':
        return (
          <>
            <path d="M9 22 C12 34, 36 34, 39 22 C33 25, 15 25, 9 22 Z" fill="#E6A82E" />
            <ellipse cx="24" cy="21" rx="8.5" ry="5.5" fill="#F4C95D" />
            <ellipse cx="24" cy="22" rx="14" ry="3.2" fill="none" stroke="#B87D14" strokeWidth="1.2" />
          </>
        );
      case 'ny_couplet':
        return (
          <>
            <rect x="13" y="13" width="22" height="22" rx="2" transform="rotate(45 24 24)" fill="#C93B2B" stroke="#F4C95D" strokeWidth="1.6" />
            <text
              x="24"
              y="28.5"
              textAnchor="middle"
              fontSize="14"
              fontWeight="bold"
              fill="#F4C95D"
            >
              春
            </text>
          </>
        );
      case 'ny_lion':
        return (
          <>
            <circle cx="24" cy="25" r="12" fill="#C93B2B" />
            <circle cx="15" cy="15" r="4" fill="#F4C95D" />
            <circle cx="33" cy="15" r="4" fill="#F4C95D" />
            <ellipse cx="24" cy="29" rx="8.5" ry="5.5" fill="#FFFDF8" />
            <circle cx="19.5" cy="22" r="2.5" fill="#FFFDF8" />
            <circle cx="28.5" cy="22" r="2.5" fill="#FFFDF8" />
            <circle cx="19.5" cy="22" r="1.3" fill="#2B1810" />
            <circle cx="28.5" cy="22" r="1.3" fill="#2B1810" />
            <circle cx="24" cy="26" r="2.5" fill="#F4C95D" />
          </>
        );
      case 'ny_tea':
        return (
          <>
            <path d="M13 22 C13 33, 33 33, 33 22 Z" fill="#C93B2B" />
            <ellipse cx="23" cy="22" rx="10" ry="3" fill="#E8A85A" />
            <path d="M33 24 C38 24, 38 30, 32 30" fill="none" stroke="#C93B2B" strokeWidth="2.5" />
            <rect x="19" y="17" width="8" height="3" rx="1.5" fill="#F4C95D" />
            <path d="M19 14 Q21 10 19 8 M25 14 Q27 10 25 8" fill="none" stroke="#D99B26" strokeWidth="1.5" strokeLinecap="round" />
          </>
        );

      // === 日常生活主題 ===
      case 'daily_coffee':
        return (
          <>
            <path d="M14 21 H32 V31 C32 35, 28 38, 23 38 C18 38, 14 35, 14 31 Z" fill="#FFFDF8" stroke="#7A3E22" strokeWidth="1.5" />
            <path d="M32 23 C37 23, 37 31, 32 31" fill="none" stroke="#7A3E22" strokeWidth="2.2" />
            <ellipse cx="23" cy="21" rx="8.5" ry="2.6" fill="#7A3E22" />
            <path d="M19 15 Q20.5 11 19 8 M25 15 Q26.5 11 25 8" fill="none" stroke="#D99B26" strokeWidth="1.6" strokeLinecap="round" />
          </>
        );
      case 'daily_panda':
        return (
          <>
            <circle cx="14" cy="15" r="4.5" fill="#2B1810" />
            <circle cx="34" cy="15" r="4.5" fill="#2B1810" />
            <circle cx="24" cy="25" r="12" fill="#FFFDF8" stroke="#2B1810" strokeWidth="1.3" />
            <ellipse cx="19" cy="23" rx="3.2" ry="4" transform="rotate(-15 19 23)" fill="#2B1810" />
            <ellipse cx="29" cy="23" rx="3.2" ry="4" transform="rotate(15 29 23)" fill="#2B1810" />
            <circle cx="19.3" cy="22.5" r="1" fill="#FFFDF8" />
            <circle cx="28.7" cy="22.5" r="1" fill="#FFFDF8" />
            <ellipse cx="24" cy="27.5" rx="2.2" ry="1.5" fill="#2B1810" />
            <circle cx="16" cy="28" r="2" fill="#F28C7D" opacity="0.65" />
            <circle cx="32" cy="28" r="2" fill="#F28C7D" opacity="0.65" />
          </>
        );
      case 'daily_chipmunk':
        return (
          <>
            <ellipse cx="16" cy="15" rx="3" ry="4.5" transform="rotate(-15 16 15)" fill="#B87339" />
            <ellipse cx="32" cy="15" rx="3" ry="4.5" transform="rotate(15 32 15)" fill="#B87339" />
            <circle cx="24" cy="26" r="11" fill="#C98A4B" />
            <ellipse cx="18" cy="28" rx="4.5" ry="3.5" fill="#F5EBD9" />
            <ellipse cx="30" cy="28" rx="4.5" ry="3.5" fill="#F5EBD9" />
            <circle cx="20" cy="23" r="1.4" fill="#2B1810" />
            <circle cx="28" cy="23" r="1.4" fill="#2B1810" />
            <ellipse cx="24" cy="26.5" rx="2" ry="1.4" fill="#7A3E22" />
          </>
        );
      case 'daily_sun':
        return (
          <>
            <circle cx="24" cy="24" r="8.5" fill="#F4C95D" />
            <path d="M24 8 V12 M24 36 V40 M8 24 H12 M36 24 H40 M12.5 12.5 L15.5 15.5 M32.5 32.5 L35.5 35.5 M35.5 12.5 L32.5 15.5 M15.5 32.5 L12.5 35.5" stroke="#D99B26" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="21.5" cy="23" r="1" fill="#7A3E22" />
            <circle cx="26.5" cy="23" r="1" fill="#7A3E22" />
            <path d="M21.5 26 Q24 28 26.5 26" fill="none" stroke="#7A3E22" strokeWidth="1.2" strokeLinecap="round" />
          </>
        );
      case 'daily_heart':
        return (
          <>
            <path
              d="M24 37 C24 37 10 28.5 10 18.5 C10 13.5 14 10 18.5 10 C21.3 10 23.2 11.4 24 13.2 C24.8 11.4 26.7 10 29.5 10 C34 10 38 13.5 38 18.5 C38 28.5 24 37 24 37 Z"
              fill="#C93B2B"
            />
            <path
              d="M15 15.5 C16.2 13.8 18 13 19.8 13.2"
              fill="none"
              stroke="#FFFDF8"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
          </>
        );
      case 'daily_clover':
        return (
          <>
            <path
              d="M24 25 Q24 34 27 39"
              fill="none"
              stroke="#2E6B47"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path d="M24 22 C18 14, 15 19, 17 22 C19 24, 22 23, 24 22 Z" fill="#3A8257" />
            <circle cx="17.5" cy="17.5" r="5" fill="#3A8257" />
            <circle cx="30.5" cy="17.5" r="5" fill="#3A8257" />
            <circle cx="17.5" cy="28.5" r="5" fill="#2E6B47" />
            <circle cx="30.5" cy="28.5" r="5" fill="#2E6B47" />
            <circle cx="24" cy="23" r="2.2" fill="#86DFB2" />
          </>
        );
      case 'daily_smile':
        return (
          <>
            <circle cx="24" cy="24" r="13" fill="#F4C95D" stroke="#D99B26" strokeWidth="1.2" />
            <circle cx="19" cy="21" r="1.7" fill="#2B1810" />
            <circle cx="29" cy="21" r="1.7" fill="#2B1810" />
            <circle cx="15.5" cy="25.5" r="2.2" fill="#E06D53" opacity="0.55" />
            <circle cx="32.5" cy="25.5" r="2.2" fill="#E06D53" opacity="0.55" />
            <path
              d="M17.5 26.5 Q24 33 30.5 26.5"
              fill="none"
              stroke="#2B1810"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        );
      case 'daily_bento':
        return (
          <>
            <path d="M10 28 C12 18, 36 18, 38 28 C34 34, 14 34, 10 28 Z" fill="#D99B26" />
            <path d="M18 20 L16 31 M24 19 V32 M30 20 L32 31" stroke="#9C650C" strokeWidth="1.6" strokeLinecap="round" />
          </>
        );
      case 'daily_book':
        return (
          <>
            <rect x="12" y="11" width="24" height="26" rx="3" fill="#3D6B52" />
            <rect x="15" y="13" width="18" height="22" rx="1.5" fill="#FFFDF8" />
            <line x1="18" y1="19" x2="30" y2="19" stroke="#D99B26" strokeWidth="2" strokeLinecap="round" />
            <line x1="18" y1="24" x2="30" y2="24" stroke="#7A3E22" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <line x1="18" y1="29" x2="26" y2="29" stroke="#7A3E22" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          </>
        );
      case 'daily_bag':
        return (
          <>
            <path d="M18 17 V13 C18 10, 30 10, 30 13 V17" fill="none" stroke="#7A3E22" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="12" y="17" width="24" height="20" rx="4" fill="#E06D53" />
            <rect x="16" y="23" width="16" height="8" rx="2" fill="#F4C95D" opacity="0.85" />
          </>
        );
      case 'daily_moon':
      default:
        return (
          <>
            <path d="M27 11 C18 12, 13 20, 15 28 C17 35, 25 38, 33 34 C25 34, 21 28, 22 21 C22.5 16, 25 13, 27 11 Z" fill="#F4C95D" />
            <polygon points="34,14 35,16.5 37.5,17 35.5,18.8 36,21.5 34,20 32,21.5 32.5,18.8 30.5,17 33,16.5" fill="#F4C95D" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label={label}
      className={`select-none drop-shadow-[0_1px_1.5px_rgba(43,24,16,0.28)] ${className}`}
    >
      {/* Cream die-cut sticker backing */}
      <circle cx="24" cy="24" r="21" fill="#FFFDF8" opacity="0.96" />
      <circle cx="24" cy="24" r="20.5" fill="none" stroke="#E5D5BE" strokeWidth="1" />
      {renderArt()}
    </svg>
  );
};
