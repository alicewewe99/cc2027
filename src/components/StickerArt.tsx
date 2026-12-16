import React, { useId } from 'react';
import type { StickerDef, StickerThemeId } from '../types/calendar';

export const STICKER_THEMES: { id: StickerThemeId; label: string; badge: string }[] = [
  { id: 'daily', label: '日常生活主題', badge: '☀️' },
  { id: 'christmas', label: '聖誕主題', badge: '🎄' },
  { id: 'newyear', label: '新年主題', badge: '🧧' },
];

export const STICKER_LIST: StickerDef[] = [
  // 日常生活主題
  { id: 'daily_panda', theme: 'daily', label: '貓熊' },
  { id: 'daily_chipmunk', theme: 'daily', label: '花栗鼠' },
  { id: 'daily_sun', theme: 'daily', label: '太陽' },
  { id: 'daily_heart', theme: 'daily', label: '愛心' },
  { id: 'daily_clover', theme: 'daily', label: '四葉幸運草' },
  { id: 'daily_smile', theme: 'daily', label: '笑臉' },
  { id: 'daily_soda', theme: 'daily', label: '可樂汽水' },
  { id: 'daily_briefcase', theme: 'daily', label: '公事包' },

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
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const paperGradId = `fp_paper_${uid}`;
  const grainPatternId = `fp_grain_${uid}`;

  const renderArt = () => {
    switch (stickerId) {
      // === 日常生活主題（民俗圖案水粉童話） ===
      case 'daily_panda':
        return (
          <>
            {/* Folk floral collar accents */}
            <path d="M13 33 Q24 38 35 33" fill="none" stroke="#B83A2D" strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="24" cy="36.2" r="2" fill="#E8B243" />
            <circle cx="17.5" cy="34.8" r="1.2" fill="#FFF7E8" />
            <circle cx="30.5" cy="34.8" r="1.2" fill="#FFF7E8" />
            {/* Ears & Face */}
            <circle cx="14.5" cy="15.5" r="4.3" fill="#4A2511" />
            <circle cx="33.5" cy="15.5" r="4.3" fill="#4A2511" />
            <circle cx="24" cy="24.5" r="10.8" fill="#FFF8EB" stroke="#6E3B1E" strokeWidth="1.2" />
            <ellipse cx="19.3" cy="22.8" rx="3" ry="3.7" transform="rotate(-14 19.3 22.8)" fill="#4A2511" />
            <ellipse cx="28.7" cy="22.8" rx="3" ry="3.7" transform="rotate(14 28.7 22.8)" fill="#4A2511" />
            <circle cx="19.5" cy="22.2" r="1" fill="#FFF8EB" />
            <circle cx="28.5" cy="22.2" r="1" fill="#FFF8EB" />
            <ellipse cx="24" cy="26.8" rx="2" ry="1.4" fill="#4A2511" />
            <path d="M22.2 29 Q24 30.6 25.8 29" fill="none" stroke="#6E3B1E" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="15.8" cy="27.2" r="2.2" fill="#D14938" opacity="0.6" />
            <circle cx="32.2" cy="27.2" r="2.2" fill="#D14938" opacity="0.6" />
          </>
        );
      case 'daily_chipmunk':
        return (
          <>
            {/* Folk Scarf & Acorn Accent */}
            <ellipse cx="16.2" cy="15.2" rx="2.9" ry="4.4" transform="rotate(-16 16.2 15.2)" fill="#9E5626" stroke="#6E3B1E" strokeWidth="0.9" />
            <ellipse cx="31.8" cy="15.2" rx="2.9" ry="4.4" transform="rotate(16 31.8 15.2)" fill="#9E5626" stroke="#6E3B1E" strokeWidth="0.9" />
            <circle cx="24" cy="24.5" r="10.2" fill="#C97F3B" stroke="#6E3B1E" strokeWidth="1.1" />
            {/* Forehead stripes */}
            <path d="M22 14.8 V18.8 M24 14.4 V19.4 M26 14.8 V18.8" stroke="#5C3016" strokeWidth="1.3" strokeLinecap="round" />
            <ellipse cx="18.2" cy="26.5" rx="4.2" ry="3.3" fill="#F9EBD2" />
            <ellipse cx="29.8" cy="26.5" rx="4.2" ry="3.3" fill="#F9EBD2" />
            <circle cx="19.8" cy="22" r="1.4" fill="#3B1D0B" />
            <circle cx="28.2" cy="22" r="1.4" fill="#3B1D0B" />
            <ellipse cx="24" cy="25.2" rx="1.9" ry="1.3" fill="#B83A2D" />
            <circle cx="16" cy="27" r="1.7" fill="#D14938" opacity="0.55" />
            <circle cx="32" cy="27" r="1.7" fill="#D14938" opacity="0.55" />
            {/* Red-ochre folk scarf */}
            <path d="M14.5 32.8 Q24 36.8 33.5 32.8" fill="none" stroke="#B83A2D" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="24" cy="35" r="1.6" fill="#E8B243" />
          </>
        );
      case 'daily_sun':
        return (
          <>
            {/* Alternating folk petal rays in ochre & warm red */}
            <g strokeLinecap="round">
              <path d="M24 8 V12 M24 36 V40 M8 24 H12 M36 24 H40" stroke="#B83A2D" strokeWidth="2.6" />
              <path d="M12.8 12.8 L15.6 15.6 M32.4 32.4 L35.2 35.2 M35.2 12.8 L32.4 15.6 M15.6 32.4 L12.8 35.2" stroke="#D99B26" strokeWidth="2.6" />
            </g>
            <circle cx="24" cy="24" r="9.2" fill="#E8B243" stroke="#9C5E12" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="6.8" fill="none" stroke="#FFF7E8" strokeWidth="0.9" strokeDasharray="1.8 2.2" />
            <circle cx="21.4" cy="22.8" r="1.1" fill="#4A2511" />
            <circle cx="26.6" cy="22.8" r="1.1" fill="#4A2511" />
            <circle cx="19" cy="25" r="1.4" fill="#B83A2D" opacity="0.55" />
            <circle cx="29" cy="25" r="1.4" fill="#B83A2D" opacity="0.55" />
            <path d="M21.5 25.8 Q24 28 26.5 25.8" fill="none" stroke="#4A2511" strokeWidth="1.3" strokeLinecap="round" />
          </>
        );
      case 'daily_heart':
        return (
          <>
            <path
              d="M24 37.5 C24 37.5 10.5 29 10.5 19 C10.5 14 14.3 10.5 18.7 10.5 C21.4 10.5 23.2 11.9 24 13.7 C24.8 11.9 26.6 10.5 29.3 10.5 C33.7 10.5 37.5 14 37.5 19 C37.5 29 24 37.5 24 37.5 Z"
              fill="#B83A2D"
              stroke="#6E1E15"
              strokeWidth="1.2"
            />
            {/* Folk floral motif painted inside heart */}
            <circle cx="24" cy="22.5" r="2.2" fill="#E8B243" />
            <ellipse cx="24" cy="18.2" rx="1.6" ry="2.4" fill="#FFF7E8" opacity="0.9" />
            <ellipse cx="20.4" cy="21" rx="2.3" ry="1.5" transform="rotate(-25 20.4 21)" fill="#FFF7E8" opacity="0.9" />
            <ellipse cx="27.6" cy="21" rx="2.3" ry="1.5" transform="rotate(25 27.6 21)" fill="#FFF7E8" opacity="0.9" />
            <path d="M24 25.2 V31" stroke="#E8B243" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="20.5" cy="28.5" r="1.1" fill="#E8B243" />
            <circle cx="27.5" cy="28.5" r="1.1" fill="#E8B243" />
          </>
        );
      case 'daily_clover':
        return (
          <>
            <path d="M24 25 Q24 34 27 38.5" fill="none" stroke="#2D573F" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="17.8" cy="17.8" r="5.1" fill="#3D6B52" stroke="#244734" strokeWidth="1" />
            <circle cx="30.2" cy="17.8" r="5.1" fill="#3D6B52" stroke="#244734" strokeWidth="1" />
            <circle cx="17.8" cy="28.2" r="5.1" fill="#2E5942" stroke="#244734" strokeWidth="1" />
            <circle cx="30.2" cy="28.2" r="5.1" fill="#2E5942" stroke="#244734" strokeWidth="1" />
            {/* Ochre folk vein dots */}
            <circle cx="17.8" cy="17.8" r="1.6" fill="#E8B243" opacity="0.88" />
            <circle cx="30.2" cy="17.8" r="1.6" fill="#E8B243" opacity="0.88" />
            <circle cx="17.8" cy="28.2" r="1.6" fill="#E8B243" opacity="0.88" />
            <circle cx="30.2" cy="28.2" r="1.6" fill="#E8B243" opacity="0.88" />
            <circle cx="24" cy="23" r="2.6" fill="#B83A2D" stroke="#FFF7E8" strokeWidth="0.8" />
          </>
        );
      case 'daily_smile':
        return (
          <>
            <circle cx="24" cy="24" r="12.2" fill="#E8B243" stroke="#8C5214" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="9.8" fill="none" stroke="#FFF7E8" strokeWidth="0.9" strokeDasharray="1.8 2.4" />
            <circle cx="19.3" cy="21" r="1.7" fill="#3B1D0B" />
            <circle cx="28.7" cy="21" r="1.7" fill="#3B1D0B" />
            <circle cx="15.8" cy="25.2" r="2.1" fill="#B83A2D" opacity="0.65" />
            <circle cx="32.2" cy="25.2" r="2.1" fill="#B83A2D" opacity="0.65" />
            <path d="M18 26.2 Q24 32.2 30 26.2" fill="none" stroke="#3B1D0B" strokeWidth="2.1" strokeLinecap="round" />
          </>
        );
      case 'daily_soda':
        return (
          <>
            {/* Folk Gouache Cola Cup */}
            <path d="M27.2 17.5 L30.2 9.2 L34.8 8.2" fill="none" stroke="#D99B26" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.8 17.5 L18 36.5 C18.2 38, 29.8 38, 30 36.5 L32.2 17.5 Z" fill="#B83A2D" stroke="#6E1E15" strokeWidth="1.2" />
            <ellipse cx="24" cy="17.5" rx="8.2" ry="2.2" fill="#4A2511" />
            {/* Cream folk floral band */}
            <path d="M16.8 24 H31.2 L30.6 30 H17.4 Z" fill="#FFF7E8" />
            <circle cx="24" cy="27" r="2" fill="#D99B26" />
            <circle cx="19.8" cy="27" r="1.2" fill="#B83A2D" />
            <circle cx="28.2" cy="27" r="1.2" fill="#B83A2D" />
            {/* Bubbles */}
            <circle cx="20.8" cy="12" r="1.5" fill="#E8B243" />
            <circle cx="25.4" cy="10.2" r="1.2" fill="#B83A2D" />
            <circle cx="22.8" cy="15.4" r="1.1" fill="#FFF7E8" />
          </>
        );
      case 'daily_briefcase':
        return (
          <>
            {/* Folk Artisan Briefcase */}
            <path d="M19 16.5 V13.2 C19 11.4, 29 11.4, 29 13.2 V16.5" fill="none" stroke="#4A2511" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="10.5" y="16.5" width="27" height="19.5" rx="3.4" fill="#9C5428" stroke="#4A2511" strokeWidth="1.2" />
            <path d="M10.5 19.6 C10.5 17.8, 12 16.5, 13.8 16.5 H34.2 C36 16.5, 37.5 17.8, 37.5 19.6 V24.5 Q24 27 10.5 24.5 Z" fill="#C97F3B" />
            <path d="M12.5 23.6 Q24 25.8 35.5 23.6" fill="none" stroke="#FFF7E8" strokeWidth="0.9" strokeDasharray="1.8 2" opacity="0.8" />
            <rect x="15.5" y="23" width="3.5" height="4.4" rx="0.9" fill="#E8B243" stroke="#5C3016" strokeWidth="0.8" />
            <rect x="29" y="23" width="3.5" height="4.4" rx="0.9" fill="#E8B243" stroke="#5C3016" strokeWidth="0.8" />
            {/* Folk floral crest */}
            <circle cx="24" cy="21" r="1.7" fill="#B83A2D" />
            <circle cx="24" cy="31" r="1.5" fill="#E8B243" />
          </>
        );

      // === 聖誕主題（民俗圖案水粉童話） ===
      case 'xmas_tree':
        return (
          <>
            <rect x="20.5" y="34" width="7" height="6" rx="1.2" fill="#6E3B1E" />
            <polygon points="24,9 13,21.5 35,21.5" fill="#3D6B52" stroke="#244734" strokeWidth="0.9" />
            <polygon points="24,15.5 10.5,29 37.5,29" fill="#2E5942" stroke="#244734" strokeWidth="0.9" />
            <polygon points="24,22 8.5,35 39.5,35" fill="#3D6B52" stroke="#244734" strokeWidth="0.9" />
            <polygon points="24,5 25.6,8.8 29.6,9.1 26.5,11.6 27.5,15.5 24,13.4 20.5,15.5 21.5,11.6 18.4,9.1 22.4,8.8" fill="#E8B243" />
            <circle cx="20.5" cy="23.8" r="1.8" fill="#B83A2D" />
            <circle cx="28.5" cy="27.2" r="1.8" fill="#E8B243" />
            <circle cx="17.5" cy="32.2" r="1.8" fill="#E8B243" />
            <circle cx="29.5" cy="32.8" r="1.8" fill="#B83A2D" />
          </>
        );
      case 'xmas_santa':
        return (
          <>
            <path d="M11 29.5 C13 14, 24 8.5, 35.5 16 L31.5 29.5 Z" fill="#B83A2D" stroke="#6E1E15" strokeWidth="1.1" />
            <path d="M15 24 Q23 20 31 24" fill="none" stroke="#E8B243" strokeWidth="1.4" strokeDasharray="2 2.2" />
            <circle cx="36" cy="17.5" r="4.2" fill="#FFF7E8" stroke="#D9C3A3" strokeWidth="0.9" />
            <rect x="9.5" y="27.5" width="26" height="7.5" rx="3.7" fill="#FFF7E8" stroke="#D9C3A3" strokeWidth="0.9" />
            <ellipse cx="16.5" cy="28" rx="3" ry="1.6" transform="rotate(-25 16.5 28)" fill="#3D6B52" />
            <circle cx="19" cy="29.5" r="1.5" fill="#B83A2D" />
          </>
        );
      case 'xmas_gift':
        return (
          <>
            <rect x="11" y="18.5" width="26" height="19.5" rx="2.8" fill="#B83A2D" stroke="#6E1E15" strokeWidth="1.1" />
            <rect x="9" y="14.5" width="30" height="6.5" rx="2" fill="#CF4536" stroke="#6E1E15" strokeWidth="1" />
            <rect x="21.5" y="14.5" width="5" height="23.5" fill="#E8B243" />
            <rect x="11" y="26" width="26" height="3.8" fill="#E8B243" />
            <path d="M24 14.5 C18 8, 12.5 11, 16.5 14.5 Z" fill="#E8B243" stroke="#9C5E12" strokeWidth="0.8" />
            <path d="M24 14.5 C30 8, 35.5 11, 31.5 14.5 Z" fill="#E8B243" stroke="#9C5E12" strokeWidth="0.8" />
            <circle cx="16" cy="23.5" r="1.2" fill="#FFF7E8" opacity="0.85" />
            <circle cx="32" cy="33" r="1.2" fill="#FFF7E8" opacity="0.85" />
          </>
        );
      case 'xmas_snowman':
        return (
          <>
            <circle cx="24" cy="30.5" r="9.5" fill="#FFF8EB" stroke="#B89B78" strokeWidth="1.1" />
            <circle cx="24" cy="17.8" r="6.8" fill="#FFF8EB" stroke="#B89B78" strokeWidth="1.1" />
            <rect x="17.5" y="8" width="13" height="4.2" rx="1.4" fill="#3D6B52" />
            <rect x="14.8" y="11.2" width="18.4" height="2.2" rx="1" fill="#E8B243" />
            <path d="M16.5 23 Q24 25.8 31.5 23 L30 25.8 Q24 28.4 18 25.8 Z" fill="#B83A2D" />
            <circle cx="21.6" cy="16.8" r="1.2" fill="#4A2511" />
            <circle cx="26.4" cy="16.8" r="1.2" fill="#4A2511" />
            <polygon points="24,18 29.5,19.4 24,20.4" fill="#D97228" />
            <circle cx="24" cy="29.5" r="1.3" fill="#B83A2D" />
            <circle cx="24" cy="34" r="1.3" fill="#3D6B52" />
          </>
        );
      case 'xmas_bell':
        return (
          <>
            <path d="M24 11.5 C17.5 11.5, 14.5 18, 13.5 27.5 L10.5 32.5 H37.5 L34.5 27.5 C33.5 18, 30.5 11.5, 24 11.5 Z" fill="#E8B243" stroke="#8C5214" strokeWidth="1.1" />
            <path d="M15 28.5 H33" stroke="#FFF7E8" strokeWidth="1.1" strokeDasharray="2 2" />
            <circle cx="24" cy="34.5" r="3.2" fill="#9C5E12" />
            <ellipse cx="19" cy="12" rx="4.8" ry="2.6" transform="rotate(-25 19 12)" fill="#3D6B52" />
            <ellipse cx="29" cy="12" rx="4.8" ry="2.6" transform="rotate(25 29 12)" fill="#3D6B52" />
            <circle cx="24" cy="12.2" r="2.5" fill="#B83A2D" />
          </>
        );
      case 'xmas_sock':
        return (
          <>
            <path d="M17.5 10.5 H28.5 V24.5 L34.5 29.5 C37.2 32.2, 34.5 38.5, 28.8 37.8 L19.2 35 C15.5 34, 16.5 29.5, 17.5 25.5 Z" fill="#B83A2D" stroke="#6E1E15" strokeWidth="1.1" />
            <rect x="15.5" y="9.5" width="15" height="5.8" rx="2.4" fill="#FFF7E8" stroke="#D9C3A3" strokeWidth="0.9" />
            <circle cx="22.5" cy="23.5" r="2.1" fill="#E8B243" />
            <circle cx="27" cy="31.5" r="1.8" fill="#FFF7E8" />
          </>
        );
      case 'xmas_deer':
        return (
          <>
            <path d="M16.5 14.5 L12.5 8 M14.5 10.5 L10.5 11.5" stroke="#6E3B1E" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M31.5 14.5 L35.5 8 M33.5 10.5 L37.5 11.5" stroke="#6E3B1E" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="14.5" cy="17.2" rx="3.8" ry="2.3" transform="rotate(-20 14.5 17.2)" fill="#9C5428" />
            <ellipse cx="33.5" cy="17.2" rx="3.8" ry="2.3" transform="rotate(20 33.5 17.2)" fill="#9C5428" />
            <circle cx="24" cy="24.5" r="10.2" fill="#B86B35" stroke="#6E3B1E" strokeWidth="1.1" />
            <ellipse cx="24" cy="28.2" rx="6.6" ry="4.6" fill="#F9EBD2" />
            <circle cx="20.2" cy="22" r="1.4" fill="#3B1D0B" />
            <circle cx="27.8" cy="22" r="1.4" fill="#3B1D0B" />
            <circle cx="24" cy="26.8" r="2.6" fill="#B83A2D" />
            <path d="M16.5 33.2 Q24 36.2 31.5 33.2" fill="none" stroke="#3D6B52" strokeWidth="2.6" strokeLinecap="round" />
          </>
        );
      case 'xmas_cookie':
        return (
          <>
            <circle cx="24" cy="14.2" r="6" fill="#B86B35" stroke="#6E3B1E" strokeWidth="1" />
            <path d="M12.5 22.8 H35.5" stroke="#B86B35" strokeWidth="5" strokeLinecap="round" />
            <rect x="18.2" y="19.8" width="11.6" height="11.5" rx="2.8" fill="#B86B35" />
            <path d="M20.2 30.8 L18.4 38 M27.8 30.8 L29.6 38" stroke="#B86B35" strokeWidth="4.6" strokeLinecap="round" />
            <circle cx="22" cy="13.2" r="1.1" fill="#FFF7E8" />
            <circle cx="26" cy="13.2" r="1.1" fill="#FFF7E8" />
            <path d="M21.8 16.2 Q24 18 26.2 16.2" fill="none" stroke="#FFF7E8" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="24" cy="23.5" r="1.4" fill="#B83A2D" />
            <circle cx="24" cy="28.2" r="1.4" fill="#E8B243" />
          </>
        );

      // === 新年主題（民俗圖案水粉童話） ===
      case 'ny_red_env':
        return (
          <>
            <rect x="13.5" y="9.5" width="21" height="29" rx="2.8" fill="#B83A2D" stroke="#6E1E15" strokeWidth="1.1" />
            <path d="M13.5 15 Q24 23.5 34.5 15" fill="#94261B" />
            <circle cx="24" cy="21.5" r="5.5" fill="#E8B243" stroke="#8C5214" strokeWidth="0.9" />
            <rect x="22.2" y="19.7" width="3.6" height="3.6" fill="#B83A2D" />
            <circle cx="17" cy="34" r="1.2" fill="#E8B243" />
            <circle cx="31" cy="34" r="1.2" fill="#E8B243" />
          </>
        );
      case 'ny_lantern':
        return (
          <>
            <line x1="24" y1="6.5" x2="24" y2="11" stroke="#B6741E" strokeWidth="2" />
            <ellipse cx="24" cy="23" rx="11.2" ry="10.2" fill="#B83A2D" stroke="#6E1E15" strokeWidth="1" />
            <ellipse cx="24" cy="23" rx="6.5" ry="10.2" fill="none" stroke="#E8B243" strokeWidth="1.2" />
            <rect x="18.2" y="10.5" width="11.6" height="3.2" rx="1" fill="#E8B243" />
            <rect x="18.2" y="32" width="11.6" height="3.2" rx="1" fill="#E8B243" />
            <line x1="21.2" y1="35.2" x2="21.2" y2="39.5" stroke="#D99B26" strokeWidth="1.5" />
            <line x1="24" y1="35.2" x2="24" y2="40.5" stroke="#B83A2D" strokeWidth="1.5" />
            <line x1="26.8" y1="35.2" x2="26.8" y2="39.5" stroke="#D99B26" strokeWidth="1.5" />
          </>
        );
      case 'ny_firework':
        return (
          <>
            <circle cx="24" cy="24" r="4" fill="#E8B243" stroke="#9C5E12" strokeWidth="0.9" />
            <path d="M24 9 V15 M24 33 V39 M9 24 H15 M33 24 H39" stroke="#B83A2D" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M13.2 13.2 L17.8 17.8 M30.2 30.2 L34.8 34.8 M34.8 13.2 L30.2 17.8 M17.8 30.2 L13.2 34.8" stroke="#D99B26" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="24" cy="8" r="1.6" fill="#E8B243" />
            <circle cx="40" cy="24" r="1.6" fill="#E8B243" />
            <circle cx="8" cy="24" r="1.6" fill="#E8B243" />
            <circle cx="24" cy="40" r="1.6" fill="#E8B243" />
          </>
        );
      case 'ny_orange':
        return (
          <>
            <ellipse cx="27.2" cy="12.5" rx="5.2" ry="2.6" transform="rotate(-20 27.2 12.5)" fill="#3D6B52" />
            <circle cx="24" cy="26.5" r="11" fill="#D97228" stroke="#8C3F10" strokeWidth="1.1" />
            <circle cx="20.2" cy="21.8" r="2.2" fill="#F4C95D" opacity="0.78" />
            <circle cx="27.5" cy="29.5" r="1.2" fill="#FFF7E8" opacity="0.65" />
            <path d="M24 15.5 V11.5" stroke="#5C3016" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'ny_ingot':
        return (
          <>
            <path d="M9.5 22.5 C12.5 33.5, 35.5 33.5, 38.5 22.5 C32.5 25.2, 15.5 25.2, 9.5 22.5 Z" fill="#D99B26" stroke="#8C5214" strokeWidth="1" />
            <ellipse cx="24" cy="21" rx="8" ry="5.2" fill="#F4C95D" stroke="#9C5E12" strokeWidth="0.9" />
            <ellipse cx="24" cy="22.2" rx="13.2" ry="3" fill="none" stroke="#8C5214" strokeWidth="1.1" />
          </>
        );
      case 'ny_couplet':
        return (
          <>
            <rect
              x="13.5"
              y="13.5"
              width="21"
              height="21"
              rx="2"
              transform="rotate(45 24 24)"
              fill="#B83A2D"
              stroke="#E8B243"
              strokeWidth="1.7"
            />
            <text
              x="24"
              y="28.5"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="bold"
              fill="#FFF7E8"
            >
              春
            </text>
          </>
        );
      case 'ny_lion':
        return (
          <>
            <circle cx="24" cy="24.5" r="11.2" fill="#B83A2D" stroke="#6E1E15" strokeWidth="1.1" />
            <circle cx="15.5" cy="15" r="3.8" fill="#E8B243" stroke="#8C5214" strokeWidth="0.8" />
            <circle cx="32.5" cy="15" r="3.8" fill="#E8B243" stroke="#8C5214" strokeWidth="0.8" />
            <ellipse cx="24" cy="28.2" rx="8" ry="5.2" fill="#FFF7E8" />
            <circle cx="19.8" cy="21.5" r="2.4" fill="#FFF7E8" />
            <circle cx="28.2" cy="21.5" r="2.4" fill="#FFF7E8" />
            <circle cx="19.8" cy="21.5" r="1.2" fill="#3B1D0B" />
            <circle cx="28.2" cy="21.5" r="1.2" fill="#3B1D0B" />
            <circle cx="24" cy="25.2" r="2.3" fill="#E8B243" />
          </>
        );
      case 'ny_tea':
      default:
        return (
          <>
            <path d="M13.5 22 C13.5 32.5, 32.5 32.5, 32.5 22 Z" fill="#B83A2D" stroke="#6E1E15" strokeWidth="1.1" />
            <ellipse cx="23" cy="22" rx="9.5" ry="2.8" fill="#D99B26" />
            <path d="M32.5 24 C37 24, 37 29.5, 31.5 29.5" fill="none" stroke="#B83A2D" strokeWidth="2.4" />
            <circle cx="23" cy="27.2" r="1.8" fill="#E8B243" />
            <circle cx="19.2" cy="26.5" r="1" fill="#FFF7E8" />
            <circle cx="26.8" cy="26.5" r="1" fill="#FFF7E8" />
            <path d="M19 14.5 Q21 10.5 19 8.5 M25 14.5 Q27 10.5 25 8.5" fill="none" stroke="#D99B26" strokeWidth="1.5" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label={label}
      className={`select-none drop-shadow-[0_1.5px_2px_rgba(74,37,17,0.28)] ${className}`}
    >
      <defs>
        {/* Warm textured paper radial wash */}
        <radialGradient id={paperGradId} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="68%" stopColor="#FAF0DC" />
          <stop offset="100%" stopColor="#EED9B7" />
        </radialGradient>
        {/* Subtle watercolor paper grain pattern */}
        <pattern id={grainPatternId} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.45" fill="#9C6B3B" opacity="0.14" />
          <circle cx="4.5" cy="4.2" r="0.4" fill="#B83A2D" opacity="0.09" />
        </pattern>
      </defs>

      {/* Folk Pattern Gouache Textured Paper Medallion */}
      <circle cx="24" cy="24" r="21.5" fill={`url(#${paperGradId})`} />
      <circle cx="24" cy="24" r="21.5" fill={`url(#${grainPatternId})`} />
      {/* Warm ochre painted rim + dashed folk stitch inner border */}
      <circle cx="24" cy="24" r="21" fill="none" stroke="#C98A3A" strokeWidth="1.5" opacity="0.88" />
      <circle
        cx="24"
        cy="24"
        r="19"
        fill="none"
        stroke="#B83A2D"
        strokeWidth="0.85"
        strokeDasharray="1.5 2.4"
        opacity="0.55"
      />

      {/* Delicate corner folk floral dot accents (top-left & bottom-right) */}
      <circle cx="10.2" cy="10.5" r="1.15" fill="#B83A2D" opacity="0.72" />
      <circle cx="8.5" cy="12.8" r="0.85" fill="#3D6B52" opacity="0.72" />
      <circle cx="12.5" cy="8.8" r="0.85" fill="#D99B26" opacity="0.85" />
      <circle cx="37.8" cy="37.5" r="1.15" fill="#B83A2D" opacity="0.72" />
      <circle cx="39.5" cy="35.2" r="0.85" fill="#3D6B52" opacity="0.72" />
      <circle cx="35.5" cy="39.2" r="0.85" fill="#D99B26" opacity="0.85" />

      {renderArt()}
    </svg>
  );
};
