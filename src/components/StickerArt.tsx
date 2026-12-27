import React, { useId } from 'react';
import type { StickerDef, StickerThemeId } from '../types/calendar';

export const STICKER_THEMES: { id: StickerThemeId; label: string; badge: string }[] = [
  { id: 'daily', label: '日常生活主題', badge: '☀️' },
  { id: 'valentine', label: '情人節主題', badge: '💝' },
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

  // 情人節主題（巧克力、愛心、煙花、桃花、玫瑰、嘴唇）
  { id: 'val_chocolate', theme: 'valentine', label: '巧克力' },
  { id: 'val_heart', theme: 'valentine', label: '愛心' },
  { id: 'val_firework', theme: 'valentine', label: '煙花' },
  { id: 'val_peach_blossom', theme: 'valentine', label: '桃花' },
  { id: 'val_rose', theme: 'valentine', label: '玫瑰' },
  { id: 'val_lips', theme: 'valentine', label: '嘴唇' },
  { id: 'val_gift', theme: 'valentine', label: '情人禮物' },
  { id: 'val_double_heart', theme: 'valentine', label: '雙愛心' },

  // 聖誕主題
  { id: 'xmas_tree', theme: 'christmas', label: '聖誕樹' },
  { id: 'xmas_santa', theme: 'christmas', label: '聖誕帽' },
  { id: 'xmas_gift', theme: 'christmas', label: '聖誕禮盒' },
  { id: 'xmas_snowman', theme: 'christmas', label: '雪人' },
  { id: 'xmas_bell', theme: 'christmas', label: '金色鈴鐺' },
  { id: 'xmas_sock', theme: 'christmas', label: '聖誕襪' },
  { id: 'xmas_deer', theme: 'christmas', label: '小馴鹿' },
  { id: 'xmas_cookie', theme: 'christmas', label: '薑餅人' },

  // 新年主題（紅包、春聯、金元寶、鞭炮、橘子、燈籠、魚、年糕）
  { id: 'ny_red_env', theme: 'newyear', label: '紅包' },
  { id: 'ny_couplet', theme: 'newyear', label: '春聯' },
  { id: 'ny_ingot', theme: 'newyear', label: '金元寶' },
  { id: 'ny_firecracker', theme: 'newyear', label: '鞭炮' },
  { id: 'ny_orange', theme: 'newyear', label: '橘子' },
  { id: 'ny_lantern', theme: 'newyear', label: '燈籠' },
  { id: 'ny_fish', theme: 'newyear', label: '魚' },
  { id: 'ny_niangao', theme: 'newyear', label: '年糕' },
];

export const STICKER_MAP: Record<string, StickerDef> = Object.fromEntries(
  STICKER_LIST.map((s) => [s.id, s])
);

const INK = '#4A2511';

export const StickerSvg: React.FC<{
  stickerId: string;
  className?: string;
}> = ({ stickerId, className = 'w-6 h-6' }) => {
  const def = STICKER_MAP[stickerId];
  const label = def?.label || '貼紙';
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const paperGradId = `vk_paper_${uid}`;
  const glowGradId = `vk_glow_${uid}`;
  const grainPatternId = `vk_grain_${uid}`;

  const renderArt = () => {
    switch (stickerId) {
      // === 日常生活主題（溫暖復古水粉童話 · 粗咖啡色描邊 Q 版） ===
      case 'daily_panda':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Chibi plaid scarf */}
            <path d="M13 33 Q24 38 35 33" fill="none" stroke="#B83A2D" strokeWidth="4.4" />
            <path d="M13 33 Q24 38 35 33" fill="none" stroke="#FFF9EE" strokeWidth="1" strokeDasharray="1.5 3" opacity="0.65" />
            <path d="M13 33 Q24 38 35 33" fill="none" stroke={INK} strokeWidth="1.2" strokeDasharray="0.4 3.6" />
            <circle cx="24" cy="36.2" r="2.3" fill="#F4C95D" strokeWidth="1.3" />
            {/* Chibi Ears & Big Round Head */}
            <circle cx="14.2" cy="15.2" r="4.5" fill="#5C3A1E" strokeWidth="1.7" />
            <circle cx="33.8" cy="15.2" r="4.5" fill="#5C3A1E" strokeWidth="1.7" />
            <circle cx="24" cy="24.5" r="11.2" fill="#FFF9EE" strokeWidth="1.9" />
            {/* Soft watercolor head highlight */}
            <ellipse cx="20.5" cy="17.6" rx="4.2" ry="2" fill="#FFFFFF" stroke="none" opacity="0.65" />
            {/* Happy closed/kawaii eyes & rosy cheeks */}
            <ellipse cx="19.2" cy="22.8" rx="3.1" ry="3.7" transform="rotate(-14 19.2 22.8)" fill="#5C3A1E" strokeWidth="1.2" />
            <ellipse cx="28.8" cy="22.8" rx="3.1" ry="3.7" transform="rotate(14 28.8 22.8)" fill="#5C3A1E" strokeWidth="1.2" />
            <path d="M17.8 22.5 Q19.2 20.9 20.6 22.5" fill="none" stroke="#FFF9EE" strokeWidth="1.5" />
            <path d="M27.4 22.5 Q28.8 20.9 30.2 22.5" fill="none" stroke="#FFF9EE" strokeWidth="1.5" />
            <ellipse cx="24" cy="26.2" rx="1.9" ry="1.3" fill={INK} stroke="none" />
            <path d="M22.2 28.5 Q24 31 25.8 28.5 Z" fill="#D95B43" strokeWidth="1.2" />
            <circle cx="15.6" cy="27.4" r="2.6" fill="#F29B8E" stroke="none" opacity="0.88" />
            <circle cx="32.4" cy="27.4" r="2.6" fill="#F29B8E" stroke="none" opacity="0.88" />
          </g>
        );
      case 'daily_chipmunk':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="16" cy="14.8" rx="3" ry="4.5" transform="rotate(-16 16 14.8)" fill="#A86434" strokeWidth="1.7" />
            <ellipse cx="32" cy="14.8" rx="3" ry="4.5" transform="rotate(16 32 14.8)" fill="#A86434" strokeWidth="1.7" />
            <circle cx="24" cy="24.5" r="10.6" fill="#D69252" strokeWidth="1.9" />
            <path d="M21.8 14.5 V18.6 M24 14.1 V19.2 M26.2 14.5 V18.6" stroke="#6E3B1E" strokeWidth="1.6" />
            <ellipse cx="18.2" cy="26.6" rx="4.3" ry="3.3" fill="#FFF7E8" stroke="none" />
            <ellipse cx="29.8" cy="26.6" rx="4.3" ry="3.3" fill="#FFF7E8" stroke="none" />
            <path d="M18.3 22 Q19.8 20.5 21.3 22" fill="none" stroke={INK} strokeWidth="1.7" />
            <path d="M26.7 22 Q28.2 20.5 29.7 22" fill="none" stroke={INK} strokeWidth="1.7" />
            <ellipse cx="24" cy="24.8" rx="1.8" ry="1.2" fill={INK} stroke="none" />
            <path d="M22.2 27.2 Q24 29.8 25.8 27.2 Z" fill="#D95B43" strokeWidth="1.2" />
            <circle cx="15.8" cy="27.2" r="2.4" fill="#F29B8E" stroke="none" opacity="0.88" />
            <circle cx="32.2" cy="27.2" r="2.4" fill="#F29B8E" stroke="none" opacity="0.88" />
            <path d="M14.5 33 Q24 37 33.5 33" fill="none" stroke="#B83A2D" strokeWidth="3.8" />
            <circle cx="24" cy="35" r="1.8" fill="#F4C95D" strokeWidth="1.2" />
          </g>
        );
      case 'daily_sun':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 8 V11.8 M24 36.2 V40 M8 24 H11.8 M36.2 24 H40" stroke="#B83A2D" strokeWidth="3" />
            <path d="M12.8 12.8 L15.6 15.6 M32.4 32.4 L35.2 35.2 M35.2 12.8 L32.4 15.6 M15.6 32.4 L12.8 35.2" stroke="#F4C95D" strokeWidth="3" />
            <circle cx="24" cy="24" r="9.4" fill="#F4C95D" strokeWidth="1.9" />
            <ellipse cx="20.6" cy="18.6" rx="3.4" ry="1.6" transform="rotate(-20 20.6 18.6)" fill="#FFF9EE" stroke="none" opacity="0.7" />
            <circle cx="21.4" cy="22.8" r="1.3" fill={INK} stroke="none" />
            <circle cx="26.6" cy="22.8" r="1.3" fill={INK} stroke="none" />
            <circle cx="18.6" cy="25.2" r="1.9" fill="#F29B8E" stroke="none" opacity="0.88" />
            <circle cx="29.4" cy="25.2" r="1.9" fill="#F29B8E" stroke="none" opacity="0.88" />
            <path d="M21.4 25.8 Q24 28.2 26.6 25.8" fill="none" strokeWidth="1.6" />
          </g>
        );
      case 'daily_heart':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M24 37.5 C24 37.5 10.5 29 10.5 19 C10.5 14 14.3 10.5 18.7 10.5 C21.4 10.5 23.2 11.9 24 13.7 C24.8 11.9 26.6 10.5 29.3 10.5 C33.7 10.5 37.5 14 37.5 19 C37.5 29 24 37.5 24 37.5 Z"
              fill="#B83A2D"
              strokeWidth="1.9"
            />
            <ellipse cx="17.2" cy="15.8" rx="2.6" ry="1.3" transform="rotate(-35 17.2 15.8)" fill="#FFF9EE" stroke="none" opacity="0.65" />
            <circle cx="24" cy="22.8" r="2.2" fill="#F4C95D" strokeWidth="1.2" />
            <ellipse cx="24" cy="18.4" rx="1.6" ry="2.4" fill="#FFF9EE" stroke="none" />
            <ellipse cx="20.4" cy="21.2" rx="2.3" ry="1.5" transform="rotate(-25 20.4 21.2)" fill="#FFF9EE" stroke="none" />
            <ellipse cx="27.6" cy="21.2" rx="2.3" ry="1.5" transform="rotate(25 27.6 21.2)" fill="#FFF9EE" stroke="none" />
          </g>
        );
      case 'daily_clover':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 25 Q24 34 27 38.5" fill="none" strokeWidth="2.9" />
            <circle cx="17.8" cy="17.8" r="5.2" fill="#2E5E44" strokeWidth="1.7" />
            <circle cx="30.2" cy="17.8" r="5.2" fill="#2E5E44" strokeWidth="1.7" />
            <circle cx="17.8" cy="28.2" r="5.2" fill="#3D6B52" strokeWidth="1.7" />
            <circle cx="30.2" cy="28.2" r="5.2" fill="#3D6B52" strokeWidth="1.7" />
            <circle cx="17.8" cy="17.8" r="1.5" fill="#F4C95D" stroke="none" />
            <circle cx="30.2" cy="17.8" r="1.5" fill="#F4C95D" stroke="none" />
            <circle cx="17.8" cy="28.2" r="1.5" fill="#F4C95D" stroke="none" />
            <circle cx="30.2" cy="28.2" r="1.5" fill="#F4C95D" stroke="none" />
            <circle cx="24" cy="23" r="2.9" fill="#B83A2D" strokeWidth="1.4" />
          </g>
        );
      case 'daily_smile':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="12.2" fill="#F4C95D" strokeWidth="1.9" />
            <ellipse cx="19.8" cy="16.8" rx="4" ry="1.8" transform="rotate(-18 19.8 16.8)" fill="#FFF9EE" stroke="none" opacity="0.65" />
            <path d="M18.2 21.2 Q19.6 19.6 21 21.2" fill="none" strokeWidth="1.7" />
            <path d="M27 21.2 Q28.4 19.6 29.8 21.2" fill="none" strokeWidth="1.7" />
            <circle cx="16" cy="25.4" r="2.5" fill="#F29B8E" stroke="none" opacity="0.9" />
            <circle cx="32" cy="25.4" r="2.5" fill="#F29B8E" stroke="none" opacity="0.9" />
            <path d="M18.5 26.2 Q24 31.8 29.5 26.2" fill="none" strokeWidth="2.1" />
          </g>
        );
      case 'daily_soda':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path d="M27.2 17.5 L30.2 9.2 L34.8 8.2" fill="none" stroke="#F4C95D" strokeWidth="2.9" />
            <path d="M27.2 17.5 L30.2 9.2 L34.8 8.2" fill="none" stroke={INK} strokeWidth="1.2" />
            <path d="M15.8 17.5 L18 36.5 C18.2 38, 29.8 38, 30 36.5 L32.2 17.5 Z" fill="#B83A2D" strokeWidth="1.9" />
            <ellipse cx="24" cy="17.5" rx="8.2" ry="2.2" fill="#5C3A1E" strokeWidth="1.6" />
            <path d="M16.9 24.2 H31.1 L30.5 30 H17.5 Z" fill="#FFF9EE" strokeWidth="1.4" />
            <circle cx="24" cy="27.1" r="1.9" fill="#F4C95D" strokeWidth="1.1" />
            <circle cx="20.6" cy="12" r="1.7" fill="#F4C95D" strokeWidth="1.1" />
            <circle cx="25.4" cy="10.2" r="1.4" fill="#FFF9EE" strokeWidth="1" />
          </g>
        );
      case 'daily_briefcase':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 16.5 V13.2 C19 11.4, 29 11.4, 29 13.2 V16.5" fill="none" strokeWidth="2.7" />
            <rect x="10.5" y="16.5" width="27" height="19.5" rx="3.4" fill="#9C5428" strokeWidth="1.9" />
            <path d="M10.5 19.6 C10.5 17.8, 12 16.5, 13.8 16.5 H34.2 C36 16.5, 37.5 17.8, 37.5 19.6 V24.5 Q24 27 10.5 24.5 Z" fill="#C97F3B" strokeWidth="1.7" />
            <rect x="15.5" y="23" width="3.5" height="4.4" rx="0.9" fill="#F4C95D" strokeWidth="1.3" />
            <rect x="29" y="23" width="3.5" height="4.4" rx="0.9" fill="#F4C95D" strokeWidth="1.3" />
            <circle cx="24" cy="21" r="1.8" fill="#B83A2D" strokeWidth="1.1" />
          </g>
        );

      // === 情人節主題（溫暖復古水粉童話 · 巧克力、愛心、煙花、桃花、玫瑰、嘴唇） ===
      case 'val_chocolate':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Soft golden foil wrapper flare */}
            <path d="M12.5 28.5 L15.5 36.2 C16 37.5, 32 37.5, 32.5 36.2 L35.5 28.5 Z" fill="#F4C95D" strokeWidth="1.7" />
            <path d="M18.5 30 L19.5 36 M24 30 V36.5 M29.5 30 L28.5 36" fill="none" stroke="#B6741E" strokeWidth="1.2" />
            {/* Plump heart-shaped gouache chocolate truffle */}
            <path
              d="M24 33 C24 33 11.2 25.8 11.2 17.8 C11.2 13.4 14.6 10.5 18.8 10.5 C21.3 10.5 23.1 11.9 24 13.6 C24.9 11.9 26.7 10.5 29.2 10.5 C33.4 10.5 36.8 13.4 36.8 17.8 C36.8 25.8 24 33 24 33 Z"
              fill="#6E3B1E"
              strokeWidth="1.9"
            />
            {/* Cream watercolor icing drizzle */}
            <path d="M13 18.2 Q16 14.2 19.2 17.8 T25.5 17.2 T32 18.4" fill="none" stroke="#FFF9EE" strokeWidth="2.1" />
            {/* Cute kawaii eyes & rosy cheeks */}
            <circle cx="19.6" cy="21.5" r="1.3" fill="#FFF9EE" stroke="none" />
            <circle cx="28.4" cy="21.5" r="1.3" fill="#FFF9EE" stroke="none" />
            <circle cx="17.2" cy="23.2" r="1.9" fill="#F29B8E" stroke="none" opacity="0.85" />
            <circle cx="30.8" cy="23.2" r="1.9" fill="#F29B8E" stroke="none" opacity="0.85" />
            <path d="M22.2 23.4 Q24 25.3 25.8 23.4" fill="none" stroke="#FFF9EE" strokeWidth="1.3" />
            {/* Tiny brick-red berry & leaf crown */}
            <ellipse cx="26.5" cy="11.4" rx="3" ry="1.5" transform="rotate(-20 26.5 11.4)" fill="#2E5E44" strokeWidth="1.2" />
            <circle cx="23.5" cy="12" r="2.2" fill="#B83A2D" strokeWidth="1.3" />
            <circle cx="22.8" cy="11.2" r="0.7" fill="#FFF9EE" stroke="none" />
          </g>
        );
      case 'val_heart':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Festive vintage angel/ribbon wings */}
            <path d="M12.5 22 Q7 17 8.5 14 Q11.5 13 14.5 18" fill="#FFF9EE" strokeWidth="1.5" />
            <path d="M35.5 22 Q41 17 39.5 14 Q36.5 13 33.5 18" fill="#FFF9EE" strokeWidth="1.5" />
            {/* Golden bow ribbon behind heart */}
            <path d="M14 31 L10.5 36.5 L15.5 34.5 L17.5 38.5 L20.5 33" fill="#F4C95D" strokeWidth="1.3" />
            <path d="M34 31 L37.5 36.5 L32.5 34.5 L30.5 38.5 L27.5 33" fill="#F4C95D" strokeWidth="1.3" />
            {/* Plump brick-red & rose heart */}
            <path
              d="M24 36.8 C24 36.8 11.2 28.8 11.2 19.2 C11.2 14.2 14.8 10.8 19 10.8 C21.5 10.8 23.2 12.2 24 14 C24.8 12.2 26.5 10.8 29 10.8 C33.2 10.8 36.8 14.2 36.8 19.2 C36.8 28.8 24 36.8 24 36.8 Z"
              fill="#C9413A"
              strokeWidth="1.9"
            />
            {/* Gouache inner stitch & highlight */}
            <ellipse cx="17.2" cy="16" rx="2.6" ry="1.3" transform="rotate(-32 17.2 16)" fill="#FFF9EE" stroke="none" opacity="0.72" />
            {/* Kawaii happy face */}
            <path d="M18.6 22 Q20 20.4 21.4 22" fill="none" stroke="#FFF9EE" strokeWidth="1.6" />
            <path d="M26.6 22 Q28 20.4 29.4 22" fill="none" stroke="#FFF9EE" strokeWidth="1.6" />
            <circle cx="16.8" cy="24.2" r="2.2" fill="#F29B8E" stroke="none" opacity="0.9" />
            <circle cx="31.2" cy="24.2" r="2.2" fill="#F29B8E" stroke="none" opacity="0.9" />
            <path d="M22.2 24.8 Q24 27 25.8 24.8" fill="none" stroke="#FFF9EE" strokeWidth="1.5" />
            {/* Floating golden sparkles */}
            <circle cx="24" cy="9.2" r="1.4" fill="#F4C95D" strokeWidth="1" />
            <circle cx="13" cy="10.8" r="1.1" fill="#F4C95D" stroke="none" />
            <circle cx="35" cy="10.8" r="1.1" fill="#F4C95D" stroke="none" />
          </g>
        );
      case 'val_firework':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Warm dreamy twilight medallion circle for cinematic firework contrast */}
            <circle cx="24" cy="24" r="15.2" fill="#23315C" strokeWidth="1.6" opacity="0.94" />
            {/* Curved golden & coral firework burst rays */}
            <path d="M24 22 L24 10.5 M24 22 L33.5 14.2 M24 22 L35.8 24.2 M24 22 L31.2 32.8 M24 22 L16.8 32.8 M24 22 L12.2 24.2 M24 22 L14.5 14.2" stroke="#F4C95D" strokeWidth="2.1" />
            <path d="M24 22 L29.2 11.8 M24 22 L35 19 M24 22 L34.2 29.5 M24 22 L24 35.5 M24 22 L13.8 29.5 M24 22 L13 19 M24 22 L18.8 11.8" stroke="#F29B8E" strokeWidth="1.7" />
            {/* Glowing center blossom */}
            <circle cx="24" cy="22" r="4.2" fill="#FFF9EE" stroke="#B83A2D" strokeWidth="1.5" />
            <path d="M24 24.4 C24 24.4 21 22.4 21 20.6 C21 19.6 21.8 19 22.7 19 C23.3 19 23.8 19.4 24 19.9 C24.2 19.4 24.7 19 25.3 19 C26.2 19 27 19.6 27 20.6 C27 22.4 24 24.4 24 24.4 Z" fill="#B83A2D" stroke="none" />
            {/* Sparkling tips */}
            <circle cx="24" cy="9.8" r="1.7" fill="#FFF9EE" stroke="#B83A2D" strokeWidth="0.9" />
            <circle cx="34.2" cy="13.8" r="1.5" fill="#F4C95D" stroke="none" />
            <circle cx="13.8" cy="13.8" r="1.5" fill="#F4C95D" stroke="none" />
            <circle cx="36.2" cy="24.2" r="1.4" fill="#F29B8E" stroke="none" />
            <circle cx="11.8" cy="24.2" r="1.4" fill="#F29B8E" stroke="none" />
            <circle cx="31.5" cy="33.2" r="1.4" fill="#F4C95D" stroke="none" />
            <circle cx="16.5" cy="33.2" r="1.4" fill="#F4C95D" stroke="none" />
            <circle cx="29.8" cy="11.4" r="1" fill="#FFF9EE" stroke="none" />
            <circle cx="18.2" cy="11.4" r="1" fill="#FFF9EE" stroke="none" />
          </g>
        );
      case 'val_peach_blossom':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Warm brown curved storybook branch */}
            <path d="M9.5 34.5 Q18 28 24 24 T38.5 14" fill="none" stroke="#7A4424" strokeWidth="2.8" />
            {/* Forest-green tiny leaves & pink bud */}
            <ellipse cx="14.5" cy="33.5" rx="3.4" ry="1.8" transform="rotate(28 14.5 33.5)" fill="#3D6B52" strokeWidth="1.3" />
            <ellipse cx="33.2" cy="19.5" rx="3.4" ry="1.8" transform="rotate(-22 33.2 19.5)" fill="#2E5E44" strokeWidth="1.3" />
            <circle cx="36.2" cy="14" r="2.6" fill="#E68A96" strokeWidth="1.3" />
            {/* 5-petal vintage gouache peach blossom */}
            <g transform="translate(23.5, 22.8)">
              <circle cx="0" cy="-7.2" r="5.3" fill="#F7C1C8" strokeWidth="1.6" />
              <circle cx="6.8" cy="-2.2" r="5.3" fill="#F4ACB6" strokeWidth="1.6" />
              <circle cx="4.2" cy="5.8" r="5.3" fill="#F7C1C8" strokeWidth="1.6" />
              <circle cx="-4.2" cy="5.8" r="5.3" fill="#F4ACB6" strokeWidth="1.6" />
              <circle cx="-6.8" cy="-2.2" r="5.3" fill="#F7C1C8" strokeWidth="1.6" />
              {/* Inner rosy wash */}
              <circle cx="0" cy="0" r="5.2" fill="#E27D8D" stroke="none" opacity="0.6" />
              {/* Golden stamens */}
              <path d="M0 0 L0 -4.8 M0 0 L4.4 -1.8 M0 0 L2.8 4 M0 0 L-2.8 4 M0 0 L-4.4 -1.8" stroke="#FFF9EE" strokeWidth="1.1" />
              <circle cx="0" cy="-5" r="1.2" fill="#F4C95D" strokeWidth="0.9" />
              <circle cx="4.6" cy="-1.9" r="1.2" fill="#F4C95D" strokeWidth="0.9" />
              <circle cx="3" cy="4.2" r="1.2" fill="#F4C95D" strokeWidth="0.9" />
              <circle cx="-3" cy="4.2" r="1.2" fill="#F4C95D" strokeWidth="0.9" />
              <circle cx="-4.6" cy="-1.9" r="1.2" fill="#F4C95D" strokeWidth="0.9" />
              <circle cx="0" cy="0" r="2.2" fill="#B83A2D" strokeWidth="1.1" />
            </g>
            {/* Falling blossom petal */}
            <ellipse cx="14.2" cy="14.8" rx="2.7" ry="1.6" transform="rotate(-38 14.2 14.8)" fill="#F7C1C8" strokeWidth="1.2" />
          </g>
        );
      case 'val_rose':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Stem & forest-green leaves */}
            <path d="M24 26 Q23.5 33 25 38.5" fill="none" stroke="#2E5E44" strokeWidth="2.8" />
            <path d="M24 32.5 Q16.5 31.5 14 26.8 Q19.5 26 24 32.5 Z" fill="#3D6B52" strokeWidth="1.5" />
            <path d="M24.2 34.5 Q31.5 33 34 28.8 Q28.8 28.2 24.2 34.5 Z" fill="#2E5E44" strokeWidth="1.5" />
            {/* Tiny golden thorn/bud sparkle */}
            <circle cx="14" cy="14.2" r="1.2" fill="#F4C95D" stroke="none" />
            <circle cx="34.5" cy="14.8" r="1.1" fill="#F4C95D" stroke="none" />
            {/* Outer lush brick-red gouache rose petals */}
            <circle cx="17.2" cy="18.2" r="5.5" fill="#B83A2D" strokeWidth="1.6" />
            <circle cx="30.8" cy="18.2" r="5.5" fill="#B83A2D" strokeWidth="1.6" />
            <circle cx="24" cy="14.2" r="5.6" fill="#C9413A" strokeWidth="1.6" />
            <circle cx="20.2" cy="23.2" r="5.4" fill="#9E2D24" strokeWidth="1.6" />
            <circle cx="27.8" cy="23.2" r="5.4" fill="#9E2D24" strokeWidth="1.6" />
            {/* Layered inner spiral petals */}
            <circle cx="24" cy="19.2" r="6.8" fill="#D14938" strokeWidth="1.6" />
            <path d="M24 14.2 C28.2 14.2 29.2 18.8 26.2 21.6 C23.2 24.2 19 22 19.6 18.6 C20.2 15.8 23.4 15.4 24.8 17.5 C26 19.2 24.2 21 22.8 19.8" fill="none" stroke="#FFF9EE" strokeWidth="1.5" opacity="0.82" />
            <path d="M24 14.2 C28.2 14.2 29.2 18.8 26.2 21.6 C23.2 24.2 19 22 19.6 18.6" fill="none" stroke={INK} strokeWidth="1.4" />
            <circle cx="21" cy="15.8" r="1.1" fill="#FFF9EE" stroke="none" opacity="0.7" />
          </g>
        );
      case 'val_lips':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Soft warm cheek-blush halo */}
            <ellipse cx="24" cy="25" rx="14.5" ry="9" fill="#F29B8E" stroke="none" opacity="0.28" />
            {/* Lower plump vintage gouache lip */}
            <path
              d="M11 23.8 C13 33.8, 35 33.8, 37 23.8 Q24 27 11 23.8 Z"
              fill="#B83A2D"
              strokeWidth="1.9"
            />
            {/* Upper bow-shaped lip */}
            <path
              d="M10.8 23.8 C14 16.5, 20.5 15.6, 24 20 C27.5 15.6, 34 16.5, 37.2 23.8 Q24 26.8 10.8 23.8 Z"
              fill="#D14938"
              strokeWidth="1.9"
            />
            {/* Lip parting line */}
            <path d="M12.5 23.8 Q24 26.6 35.5 23.8" fill="none" stroke={INK} strokeWidth="1.6" />
            {/* Glossy cream watercolor highlights */}
            <ellipse cx="19.5" cy="28.6" rx="3.4" ry="1.2" transform="rotate(8 19.5 28.6)" fill="#FFF9EE" stroke="none" opacity="0.8" />
            <circle cx="25.2" cy="29.4" r="1" fill="#FFF9EE" stroke="none" opacity="0.8" />
            <ellipse cx="19.5" cy="19.6" rx="2.2" ry="0.9" transform="rotate(-16 19.5 19.6)" fill="#FFF9EE" stroke="none" opacity="0.65" />
            {/* Cute floating mini heart & golden sparkle */}
            <path d="M34.5 16.2 C34.5 16.2 31 13.8 31 11.4 C31 10.1 32 9.2 33.1 9.2 C33.8 9.2 34.3 9.6 34.5 10.2 C34.7 9.6 35.2 9.2 35.9 9.2 C37 9.2 38 10.1 38 11.4 C38 13.8 34.5 16.2 34.5 16.2 Z" fill="#E05347" strokeWidth="1.3" />
            <circle cx="13.5" cy="13.5" r="1.4" fill="#F4C95D" strokeWidth="0.9" />
          </g>
        );
      case 'val_gift':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Golden bow sparkle accents */}
            <circle cx="12.5" cy="12" r="1.2" fill="#F4C95D" stroke="none" />
            <circle cx="35.5" cy="12.5" r="1.2" fill="#F4C95D" stroke="none" />
            {/* Plump cream & blush gift box body */}
            <rect x="11.5" y="20" width="25" height="17.5" rx="3" fill="#F7C9CE" strokeWidth="1.9" />
            {/* Cozy gift box lid */}
            <rect x="9.5" y="15.8" width="29" height="6.2" rx="2.2" fill="#FFF7EC" strokeWidth="1.8" />
            {/* Golden vertical ribbon & bow */}
            <rect x="21.4" y="15.8" width="5.2" height="21.7" fill="#B83A2D" strokeWidth="1.4" />
            <rect x="11.5" y="27" width="25" height="3.8" fill="#B83A2D" strokeWidth="1.3" />
            {/* Big vintage brick-red ribbon loops */}
            <path d="M24 15.8 C17 7.8, 11.2 11.4, 15.8 15.8 Z" fill="#C9413A" strokeWidth="1.6" />
            <path d="M24 15.8 C31 7.8, 36.8 11.4, 32.2 15.8 Z" fill="#C9413A" strokeWidth="1.6" />
            <circle cx="24" cy="15.8" r="2.7" fill="#F4C95D" strokeWidth="1.4" />
            {/* Mini heart seal on box front */}
            <path
              d="M24 31.8 C24 31.8 20.4 29.4 20.4 27 C20.4 25.7 21.4 24.8 22.6 24.8 C23.3 24.8 23.8 25.2 24 25.8 C24.2 25.2 24.7 24.8 25.4 24.8 C26.6 24.8 27.6 25.7 27.6 27 C27.6 29.4 24 31.8 24 31.8 Z"
              fill="#F4C95D"
              strokeWidth="1.2"
            />
            {/* Soft watercolor highlight */}
            <ellipse cx="15.8" cy="23.5" rx="2.4" ry="1.1" fill="#FFF9EE" stroke="none" opacity="0.7" />
          </g>
        );
      case 'val_double_heart':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Soft warm golden sparkle dots */}
            <path d="M35.5 11.5 V14.5 M34 13 H37" stroke="#D99B26" strokeWidth="1.6" />
            <circle cx="11.8" cy="14.2" r="1.3" fill="#F4C95D" stroke="none" />
            <circle cx="22.8" cy="38.2" r="1.2" fill="#F4C95D" stroke="none" />
            {/* Back plump blush-rose heart (tilted left) */}
            <g transform="translate(17.5, 22) rotate(-14)">
              <path
                d="M0 10.2 C0 10.2 -9.8 3.8 -9.8 -3.2 C-9.8 -6.9 -7 -9.4 -3.8 -9.4 C-1.9 -9.4 -0.6 -8.4 0 -7 C0.6 -8.4 1.9 -9.4 3.8 -9.4 C7 -9.4 9.8 -6.9 9.8 -3.2 C9.8 3.8 0 10.2 0 10.2 Z"
                fill="#F29B9F"
                strokeWidth="1.8"
              />
              <ellipse cx="-4.6" cy="-5.2" rx="2" ry="1" transform="rotate(-30 -4.6 -5.2)" fill="#FFF9EE" stroke="none" opacity="0.75" />
              <path d="M-4 -1.2 Q-2.8 -2.6 -1.6 -1.2" fill="none" stroke={INK} strokeWidth="1.3" />
              <path d="M1.6 -1.2 Q2.8 -2.6 4 -1.2" fill="none" stroke={INK} strokeWidth="1.3" />
              <circle cx="-5.2" cy="0.8" r="1.4" fill="#D95B66" stroke="none" opacity="0.5" />
              <circle cx="5.2" cy="0.8" r="1.4" fill="#D95B66" stroke="none" opacity="0.5" />
            </g>
            {/* Front plump brick-red heart (tilted right) */}
            <g transform="translate(29.8, 25.5) rotate(12)">
              <path
                d="M0 11 C0 11 -10.5 4.2 -10.5 -3.4 C-10.5 -7.4 -7.5 -10 -4.1 -10 C-2.1 -10 -0.7 -8.9 0 -7.4 C0.7 -8.9 2.1 -10 4.1 -10 C7.5 -10 10.5 -7.4 10.5 -3.4 C10.5 4.2 0 11 0 11 Z"
                fill="#C9413A"
                strokeWidth="1.9"
              />
              <ellipse cx="-5" cy="-5.4" rx="2.2" ry="1.1" transform="rotate(-32 -5 -5.4)" fill="#FFF9EE" stroke="none" opacity="0.72" />
              <path d="M-4.3 -1.2 Q-3 -2.7 -1.7 -1.2" fill="none" stroke="#FFF9EE" strokeWidth="1.4" />
              <path d="M1.7 -1.2 Q3 -2.7 4.3 -1.2" fill="none" stroke="#FFF9EE" strokeWidth="1.4" />
              <circle cx="-5.6" cy="1" r="1.6" fill="#F29B8E" stroke="none" opacity="0.88" />
              <circle cx="5.6" cy="1" r="1.6" fill="#F29B8E" stroke="none" opacity="0.88" />
              <path d="M-1.5 1.8 Q0 3.6 1.5 1.8" fill="none" stroke="#FFF9EE" strokeWidth="1.3" />
            </g>
            {/* Tiny floating golden heart above */}
            <path
              d="M24 14.5 C24 14.5 21 12.4 21 10.5 C21 9.4 21.8 8.7 22.8 8.7 C23.4 8.7 23.8 9 24 9.6 C24.2 9 24.6 8.7 25.2 8.7 C26.2 8.7 27 9.4 27 10.5 C27 12.4 24 14.5 24 14.5 Z"
              fill="#F4C95D"
              strokeWidth="1.2"
            />
          </g>
        );

      // === 聖誕主題（溫暖復古水粉童話） ===
      case 'xmas_tree':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <rect x="20.5" y="34" width="7" height="6" rx="1.2" fill="#8C522B" strokeWidth="1.7" />
            <polygon points="24,9.5 13,21.5 35,21.5" fill="#2E5E44" strokeWidth="1.7" />
            <polygon points="24,15.5 10.5,29 37.5,29" fill="#3D6B52" strokeWidth="1.7" />
            <polygon points="24,22 8.5,35 39.5,35" fill="#2E5E44" strokeWidth="1.7" />
            <polygon points="24,5 25.6,8.8 29.6,9.1 26.5,11.6 27.5,15.5 24,13.4 20.5,15.5 21.5,11.6 18.4,9.1 22.4,8.8" fill="#F4C95D" strokeWidth="1.4" />
            <circle cx="20.5" cy="23.8" r="2" fill="#B83A2D" strokeWidth="1.1" />
            <circle cx="28.5" cy="27.2" r="2" fill="#F4C95D" strokeWidth="1.1" />
            <circle cx="17.5" cy="32.2" r="2" fill="#F4C95D" strokeWidth="1.1" />
            <circle cx="29.5" cy="32.8" r="2" fill="#B83A2D" strokeWidth="1.1" />
          </g>
        );
      case 'xmas_santa':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 29.5 C13 14, 24 8.5, 35.5 16 L31.5 29.5 Z" fill="#B83A2D" strokeWidth="1.9" />
            <circle cx="36" cy="17.5" r="4.2" fill="#FFF9EE" strokeWidth="1.7" />
            <rect x="9.5" y="27.5" width="26" height="7.5" rx="3.7" fill="#FFF9EE" strokeWidth="1.8" />
            <ellipse cx="16.5" cy="28" rx="3" ry="1.6" transform="rotate(-25 16.5 28)" fill="#2E5E44" strokeWidth="1.2" />
            <circle cx="19" cy="29.5" r="1.6" fill="#B83A2D" strokeWidth="1.1" />
          </g>
        );
      case 'xmas_gift':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <rect x="11" y="18.5" width="26" height="19.5" rx="2.8" fill="#B83A2D" strokeWidth="1.9" />
            <rect x="9" y="14.5" width="30" height="6.5" rx="2" fill="#D14938" strokeWidth="1.8" />
            <rect x="21.5" y="14.5" width="5" height="23.5" fill="#F4C95D" strokeWidth="1.4" />
            <rect x="11" y="26" width="26" height="3.8" fill="#F4C95D" strokeWidth="1.4" />
            <path d="M24 14.5 C18 8, 12.5 11, 16.5 14.5 Z" fill="#F4C95D" strokeWidth="1.4" />
            <path d="M24 14.5 C30 8, 35.5 11, 31.5 14.5 Z" fill="#F4C95D" strokeWidth="1.4" />
          </g>
        );
      case 'xmas_snowman':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="30.5" r="9.5" fill="#FFF9EE" strokeWidth="1.9" />
            <circle cx="24" cy="17.8" r="6.8" fill="#FFF9EE" strokeWidth="1.9" />
            <rect x="17.5" y="8" width="13" height="4.2" rx="1.4" fill="#2E5E44" strokeWidth="1.6" />
            <rect x="14.8" y="11.2" width="18.4" height="2.2" rx="1" fill="#F4C95D" strokeWidth="1.3" />
            <path d="M16.5 23 Q24 25.8 31.5 23 L30 25.8 Q24 28.4 18 25.8 Z" fill="#B83A2D" strokeWidth="1.4" />
            <circle cx="21.6" cy="16.8" r="1.2" fill={INK} stroke="none" />
            <circle cx="26.4" cy="16.8" r="1.2" fill={INK} stroke="none" />
            <circle cx="19.6" cy="19.2" r="1.4" fill="#F29B8E" stroke="none" opacity="0.82" />
            <circle cx="28.4" cy="19.2" r="1.4" fill="#F29B8E" stroke="none" opacity="0.82" />
            <polygon points="24,18 29.5,19.4 24,20.4" fill="#E06D53" strokeWidth="1.1" />
            <circle cx="24" cy="29.5" r="1.3" fill="#B83A2D" stroke="none" />
            <circle cx="24" cy="34" r="1.3" fill="#2E5E44" stroke="none" />
          </g>
        );
      case 'xmas_bell':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 11.5 C17.5 11.5, 14.5 18, 13.5 27.5 L10.5 32.5 H37.5 L34.5 27.5 C33.5 18, 30.5 11.5, 24 11.5 Z" fill="#F4C95D" strokeWidth="1.9" />
            <ellipse cx="19.5" cy="22" rx="1.6" ry="4" transform="rotate(14 19.5 22)" fill="#FFF9EE" stroke="none" opacity="0.65" />
            <circle cx="24" cy="34.5" r="3.2" fill="#B6741E" strokeWidth="1.5" />
            <ellipse cx="19" cy="12" rx="4.8" ry="2.6" transform="rotate(-25 19 12)" fill="#2E5E44" strokeWidth="1.4" />
            <ellipse cx="29" cy="12" rx="4.8" ry="2.6" transform="rotate(25 29 12)" fill="#2E5E44" strokeWidth="1.4" />
            <circle cx="24" cy="12.2" r="2.5" fill="#B83A2D" strokeWidth="1.3" />
          </g>
        );
      case 'xmas_sock':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.5 10.5 H28.5 V24.5 L34.5 29.5 C37.2 32.2, 34.5 38.5, 28.8 37.8 L19.2 35 C15.5 34, 16.5 29.5, 17.5 25.5 Z" fill="#B83A2D" strokeWidth="1.9" />
            <rect x="15.5" y="9.5" width="15" height="5.8" rx="2.4" fill="#FFF9EE" strokeWidth="1.7" />
            <circle cx="22.5" cy="23.5" r="2.1" fill="#F4C95D" strokeWidth="1.1" />
            <circle cx="27" cy="31.5" r="1.8" fill="#FFF9EE" stroke="none" />
          </g>
        );
      case 'xmas_deer':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path d="M16.5 14.5 L12.5 8 M14.5 10.5 L10.5 11.5" fill="none" strokeWidth="2.4" />
            <path d="M31.5 14.5 L35.5 8 M33.5 10.5 L37.5 11.5" fill="none" strokeWidth="2.4" />
            <ellipse cx="14.5" cy="17.2" rx="3.8" ry="2.3" transform="rotate(-20 14.5 17.2)" fill="#A86434" strokeWidth="1.5" />
            <ellipse cx="33.5" cy="17.2" rx="3.8" ry="2.3" transform="rotate(20 33.5 17.2)" fill="#A86434" strokeWidth="1.5" />
            <circle cx="24" cy="24.5" r="10.2" fill="#C97F3B" strokeWidth="1.9" />
            <ellipse cx="24" cy="28.2" rx="6.6" ry="4.6" fill="#FFF7E8" stroke="none" />
            <circle cx="20.2" cy="22" r="1.4" fill={INK} stroke="none" />
            <circle cx="27.8" cy="22" r="1.4" fill={INK} stroke="none" />
            <circle cx="17.2" cy="26.2" r="1.9" fill="#F29B8E" stroke="none" opacity="0.82" />
            <circle cx="30.8" cy="26.2" r="1.9" fill="#F29B8E" stroke="none" opacity="0.82" />
            <circle cx="24" cy="26.8" r="2.6" fill="#B83A2D" strokeWidth="1.3" />
            <path d="M16.5 33.2 Q24 36.2 31.5 33.2" fill="none" stroke="#2E5E44" strokeWidth="2.9" />
          </g>
        );
      case 'xmas_cookie':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="14.2" r="6" fill="#C97F3B" strokeWidth="1.8" />
            <path d="M12.5 22.8 H35.5" fill="none" stroke="#C97F3B" strokeWidth="5.8" />
            <rect x="18.2" y="19.8" width="11.6" height="11.5" rx="2.8" fill="#C97F3B" strokeWidth="1.8" />
            <path d="M20.2 30.8 L18.4 38 M27.8 30.8 L29.6 38" fill="none" stroke="#C97F3B" strokeWidth="5.2" />
            <circle cx="22" cy="13.2" r="1.2" fill="#FFF9EE" stroke="none" />
            <circle cx="26" cy="13.2" r="1.2" fill="#FFF9EE" stroke="none" />
            <circle cx="20.4" cy="15.2" r="1.3" fill="#F29B8E" stroke="none" opacity="0.8" />
            <circle cx="27.6" cy="15.2" r="1.3" fill="#F29B8E" stroke="none" opacity="0.8" />
            <path d="M21.8 16.2 Q24 18 26.2 16.2" fill="none" stroke="#FFF9EE" strokeWidth="1.3" />
            <circle cx="24" cy="23.5" r="1.5" fill="#B83A2D" strokeWidth="1" />
            <circle cx="24" cy="28.2" r="1.5" fill="#2E5E44" strokeWidth="1" />
          </g>
        );

      // === 新年主題（溫暖復古水粉童話 · 紅包、春聯、金元寶、鞭炮、橘子、燈籠） ===
      case 'ny_red_env':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Festive golden sparkle accents */}
            <circle cx="10.2" cy="12" r="1.2" fill="#F4C95D" stroke="none" />
            <circle cx="37.8" cy="15.5" r="1.1" fill="#F4C95D" stroke="none" />
            {/* Plump brick-red lucky envelope */}
            <rect x="13" y="9.2" width="22" height="29.6" rx="3" fill="#B83A2D" strokeWidth="1.9" />
            {/* Gold stitched inner frame */}
            <rect x="15.4" y="11.6" width="17.2" height="24.8" rx="1.6" fill="none" stroke="#F4C95D" strokeWidth="0.9" strokeDasharray="1.8 1.8" opacity="0.8" />
            {/* Flap with deep crimson shadow */}
            <path d="M13 15.2 Q24 24.4 35 15.2 L35 12.2 C35 10.5 33.7 9.2 32 9.2 H16 C14.3 9.2 13 10.5 13 12.2 Z" fill="#9E2D24" strokeWidth="1.5" />
            {/* Gold coin seal with cream gleam */}
            <circle cx="24" cy="22" r="5.6" fill="#F4C95D" strokeWidth="1.6" />
            <circle cx="24" cy="22" r="4" fill="none" stroke="#B6741E" strokeWidth="0.9" />
            <rect x="22.1" y="20.1" width="3.8" height="3.8" rx="0.5" fill="#B83A2D" strokeWidth="1" />
            {/* Bottom cute holly/floral dot flourish */}
            <circle cx="24" cy="32.2" r="1.3" fill="#F4C95D" stroke="none" />
            <circle cx="20.8" cy="32.2" r="0.9" fill="#FFF9EE" stroke="none" opacity="0.8" />
            <circle cx="27.2" cy="32.2" r="0.9" fill="#FFF9EE" stroke="none" opacity="0.8" />
          </g>
        );
      case 'ny_couplet':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Hanging gold cord & bottom tassel */}
            <line x1="24" y1="5.5" x2="24" y2="9" stroke="#D99B26" strokeWidth="1.9" />
            <line x1="24" y1="36.5" x2="24" y2="41.5" stroke="#B83A2D" strokeWidth="2.1" />
            <circle cx="24" cy="37.2" r="1.8" fill="#F4C95D" strokeWidth="1.1" />
            {/* Diamond brick-red spring couplet with gold trim */}
            <rect
              x="13.2"
              y="12.5"
              width="21.6"
              height="21.6"
              rx="2.2"
              transform="rotate(45 24 23.3)"
              fill="#B83A2D"
              strokeWidth="1.9"
            />
            <rect
              x="15.2"
              y="14.5"
              width="17.6"
              height="17.6"
              rx="1.2"
              transform="rotate(45 24 23.3)"
              fill="none"
              stroke="#F4C95D"
              strokeWidth="1.2"
            />
            <text
              x="24"
              y="28"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="bold"
              fill="#FFF4C2"
              stroke="#7A3E22"
              strokeWidth="0.4"
            >
              春
            </text>
            {/* Corner tiny blossoms */}
            <circle cx="11.5" cy="14" r="1.3" fill="#F29B8E" stroke="none" />
            <circle cx="36.5" cy="31" r="1.3" fill="#F4C95D" stroke="none" />
          </g>
        );
      case 'ny_ingot':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Brick-red silk ribbon base */}
            <ellipse cx="24" cy="31.5" rx="12.5" ry="3.2" fill="#B83A2D" strokeWidth="1.5" />
            {/* Plump golden yuanbao boat */}
            <path
              d="M9 21.5 C12 33.8, 36 33.8, 39 21.5 C33 24.8, 15 24.8, 9 21.5 Z"
              fill="#E8B243"
              strokeWidth="1.9"
            />
            {/* Warm inner bowl rim */}
            <ellipse cx="24" cy="20.2" rx="8.6" ry="5.6" fill="#F4C95D" strokeWidth="1.8" />
            {/* Creamy watercolor highlight */}
            <ellipse cx="20.5" cy="17.8" rx="3.5" ry="1.4" transform="rotate(-18 20.5 17.8)" fill="#FFF9EE" stroke="none" opacity="0.82" />
            <path d="M15 26.5 Q24 29.5 33 26.5" fill="none" stroke="#FFF4C2" strokeWidth="1.2" opacity="0.7" />
            {/* Cute golden sparkles */}
            <path d="M24 9.5 V12.5 M22.5 11 H25.5" stroke="#D99B26" strokeWidth="1.6" />
            <circle cx="13.5" cy="14.5" r="1.3" fill="#F4C95D" stroke="none" />
            <circle cx="34.5" cy="14.5" r="1.3" fill="#F4C95D" stroke="none" />
          </g>
        );
      case 'ny_firecracker':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Golden hanging loop & main braided cord */}
            <circle cx="24" cy="9.5" r="2.6" fill="none" stroke="#D99B26" strokeWidth="2.1" />
            <line x1="24" y1="12" x2="24" y2="33" stroke="#F4C95D" strokeWidth="2.4" />
            {/* Staggered cute brick-red firecrackers */}
            <rect x="12.5" y="14.8" width="9.5" height="4.8" rx="1.6" transform="rotate(-18 17.2 17.2)" fill="#B83A2D" strokeWidth="1.6" />
            <rect x="26" y="14.8" width="9.5" height="4.8" rx="1.6" transform="rotate(18 30.8 17.2)" fill="#D14938" strokeWidth="1.6" />
            <rect x="11.5" y="21.5" width="9.8" height="4.9" rx="1.6" transform="rotate(-14 16.4 24)" fill="#D14938" strokeWidth="1.6" />
            <rect x="26.7" y="21.5" width="9.8" height="4.9" rx="1.6" transform="rotate(14 31.6 24)" fill="#B83A2D" strokeWidth="1.6" />
            <rect x="13" y="28.2" width="9.5" height="4.8" rx="1.6" transform="rotate(-12 17.8 30.6)" fill="#B83A2D" strokeWidth="1.6" />
            <rect x="25.5" y="28.2" width="9.5" height="4.8" rx="1.6" transform="rotate(12 30.2 30.6)" fill="#D14938" strokeWidth="1.6" />
            {/* Gold decorative bands */}
            <circle cx="24" cy="18.2" r="1.5" fill="#F4C95D" strokeWidth="0.9" />
            <circle cx="24" cy="24.8" r="1.5" fill="#F4C95D" strokeWidth="0.9" />
            <circle cx="24" cy="31.2" r="1.5" fill="#F4C95D" strokeWidth="0.9" />
            {/* Glowing golden fuse spark at bottom */}
            <path d="M24 33 Q24 36.2 26.5 37" fill="none" stroke="#8C522B" strokeWidth="1.6" />
            <circle cx="27.2" cy="37.2" r="3" fill="#F4C95D" stroke="#B83A2D" strokeWidth="1.2" />
            <circle cx="27.2" cy="37.2" r="1.4" fill="#FFF9EE" stroke="none" />
            <circle cx="32.8" cy="36.2" r="1.2" fill="#F4C95D" stroke="none" />
            <circle cx="21.5" cy="38.5" r="1" fill="#F29B8E" stroke="none" />
          </g>
        );
      case 'ny_orange':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Warm brown twig & twin forest-green leaves */}
            <path d="M24 15.8 Q24 11.2 25.5 9.8" fill="none" stroke="#6E3B1E" strokeWidth="2.4" />
            <ellipse cx="29" cy="12.6" rx="5.2" ry="2.6" transform="rotate(-22 29 12.6)" fill="#2E5E44" strokeWidth="1.5" />
            <ellipse cx="19.8" cy="13.4" rx="3.4" ry="1.8" transform="rotate(24 19.8 13.4)" fill="#3D6B52" strokeWidth="1.3" />
            {/* Plump lucky tangerine */}
            <ellipse cx="24" cy="26.5" rx="11.6" ry="10.6" fill="#E67E28" strokeWidth="1.9" />
            {/* Gouache texture highlight */}
            <ellipse cx="19.5" cy="21" rx="3.2" ry="1.5" transform="rotate(-28 19.5 21)" fill="#FFF4C2" stroke="none" opacity="0.72" />
            {/* Cute kawaii face & rosy cheeks */}
            <circle cx="20.4" cy="25.8" r="1.2" fill={INK} stroke="none" />
            <circle cx="27.6" cy="25.8" r="1.2" fill={INK} stroke="none" />
            <circle cx="17.8" cy="27.8" r="2" fill="#F29B8E" stroke="none" opacity="0.88" />
            <circle cx="30.2" cy="27.8" r="2" fill="#F29B8E" stroke="none" opacity="0.88" />
            <path d="M22.2 28 Q24 30 25.8 28" fill="none" strokeWidth="1.4" />
            {/* Subtle peel speckles */}
            <circle cx="15.5" cy="31" r="0.8" fill="#B83A2D" stroke="none" opacity="0.45" />
            <circle cx="32.2" cy="31.4" r="0.8" fill="#B83A2D" stroke="none" opacity="0.45" />
          </g>
        );
      case 'ny_lantern':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Hanging wire */}
            <line x1="24" y1="6.2" x2="24" y2="10.6" strokeWidth="2.2" />
            {/* Warm outer glow behind lantern */}
            <ellipse cx="24" cy="22.8" rx="13.2" ry="11.8" fill="#F4C95D" stroke="none" opacity="0.28" />
            {/* Plump brick-red lantern body */}
            <ellipse cx="24" cy="22.8" rx="11.4" ry="10.2" fill="#B83A2D" strokeWidth="1.9" />
            {/* Glowing golden inner light */}
            <ellipse cx="24" cy="22.8" rx="6.6" ry="9.8" fill="#D14938" stroke="#F4C95D" strokeWidth="1.3" />
            <ellipse cx="24" cy="22.8" rx="3.4" ry="5.5" fill="#F4C95D" stroke="none" opacity="0.35" />
            {/* Golden caps */}
            <rect x="18" y="10.2" width="12" height="3.2" rx="1.1" fill="#F4C95D" strokeWidth="1.5" />
            <rect x="18" y="31.8" width="12" height="3.2" rx="1.1" fill="#F4C95D" strokeWidth="1.5" />
            {/* Cute hanging tassels */}
            <line x1="21" y1="35" x2="20.6" y2="39.5" stroke="#D99B26" strokeWidth="1.8" />
            <line x1="24" y1="35" x2="24" y2="40.8" stroke="#B83A2D" strokeWidth="1.9" />
            <line x1="27" y1="35" x2="27.4" y2="39.5" stroke="#D99B26" strokeWidth="1.8" />
            {/* Sparkles */}
            <circle cx="10.5" cy="18.2" r="1.1" fill="#F4C95D" stroke="none" />
            <circle cx="37.5" cy="25.8" r="1.1" fill="#F4C95D" stroke="none" />
          </g>
        );
      case 'ny_fish':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Soft watercolor water ripple & tiny bubbles */}
            <circle cx="13" cy="14" r="1.8" fill="#FFF9EE" stroke="#3D6B52" strokeWidth="1.1" />
            <circle cx="16.2" cy="10.8" r="1.2" fill="#F4C95D" stroke="none" />
            <path d="M11 36 Q18 33.5 24 36 T37 36" fill="none" stroke="#3D6B52" strokeWidth="1.4" opacity="0.6" />
            {/* Flowing golden-edged tail fin */}
            <path d="M29 24 C34.5 19.5, 39.5 16.5, 38.5 21 C38 23.2, 36.2 24, 34.8 24 C36.2 24, 38 24.8, 38.5 27 C39.5 31.5, 34.5 28.5, 29 24 Z" fill="#F4C95D" strokeWidth="1.7" />
            {/* Dorsal & bottom rounded fins */}
            <path d="M19.5 16.5 C21 11.2, 27.5 11.5, 28.5 17.5 Z" fill="#F4C95D" strokeWidth="1.6" />
            <path d="M21.5 31 C22.5 34.8, 27.2 34.5, 27.5 30.2 Z" fill="#E8B243" strokeWidth="1.5" />
            {/* Plump lucky brick-red carp body */}
            <ellipse cx="21.8" cy="24" rx="11.2" ry="8.4" fill="#D14938" strokeWidth="1.9" />
            {/* Cream watercolor belly glow */}
            <path d="M12.2 25.5 Q21.5 32 31.2 25.8 Q22 29 12.2 25.5 Z" fill="#FFF9EE" stroke="none" opacity="0.72" />
            {/* Golden decorative scales */}
            <path d="M21.8 20 Q24 21.8 21.8 23.6 M25.2 21.2 Q27.4 23 25.2 24.8 M21.8 24.4 Q24 26.2 21.8 28" fill="none" stroke="#F4C95D" strokeWidth="1.2" />
            {/* Cute side fin */}
            <ellipse cx="20.4" cy="27.2" rx="3.2" ry="1.8" transform="rotate(-18 20.4 27.2)" fill="#F4C95D" strokeWidth="1.3" />
            {/* Cute kawaii eye, rosy cheek & happy smile */}
            <path d="M15.2 22.4 Q16.6 20.8 18 22.4" fill="none" stroke="#FFF9EE" strokeWidth="1.5" />
            <circle cx="15.2" cy="25.2" r="2" fill="#F29B8E" stroke="none" opacity="0.88" />
            <circle cx="11.4" cy="24.2" r="1.4" fill="#F4C95D" strokeWidth="1" />
            {/* Golden head highlight */}
            <ellipse cx="16.5" cy="18.6" rx="3.2" ry="1.2" transform="rotate(-15 16.5 18.6)" fill="#FFF9EE" stroke="none" opacity="0.65" />
          </g>
        );
      case 'ny_niangao':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            {/* Warm curling steam wisps */}
            <path d="M18.2 14.5 Q19.8 11.2 18.2 9" fill="none" stroke="#E8B243" strokeWidth="1.7" />
            <path d="M29.8 14.5 Q31.4 11.2 29.8 9" fill="none" stroke="#E8B243" strokeWidth="1.7" />
            {/* Cozy cream porcelain plate */}
            <ellipse cx="24" cy="34.2" rx="14.5" ry="4.2" fill="#FFF9EE" strokeWidth="1.8" />
            {/* Forest-green bamboo/lotus leaf under cake */}
            <path d="M11.5 32.5 Q24 37.2 36.5 32.5 Q24 28.5 11.5 32.5 Z" fill="#2E5E44" strokeWidth="1.5" />
            {/* Plump golden-amber steamed niangao cake */}
            <path d="M13 21.8 V30.5 C13 34.2, 35 34.2, 35 30.5 V21.8 Z" fill="#D99B26" strokeWidth="1.9" />
            <ellipse cx="24" cy="21.8" rx="11" ry="4.8" fill="#F4C95D" strokeWidth="1.8" />
            {/* Glossy watercolor top highlight */}
            <ellipse cx="19.2" cy="20.6" rx="3.6" ry="1.4" transform="rotate(-12 19.2 20.6)" fill="#FFF9EE" stroke="none" opacity="0.7" />
            {/* Lucky brick-red jujube (紅棗) crown & tiny leaf */}
            <ellipse cx="26.8" cy="17.2" rx="2.8" ry="1.3" transform="rotate(-24 26.8 17.2)" fill="#3D6B52" strokeWidth="1.2" />
            <ellipse cx="23.4" cy="18.2" rx="3.5" ry="2.4" fill="#B83A2D" strokeWidth="1.4" />
            <ellipse cx="22.4" cy="17.2" rx="1.2" ry="0.6" fill="#FFF9EE" stroke="none" opacity="0.65" />
            {/* Cute kawaii happy face on side of niangao */}
            <path d="M19.2 28.2 Q20.4 26.8 21.6 28.2" fill="none" stroke={INK} strokeWidth="1.4" />
            <path d="M26.4 28.2 Q27.6 26.8 28.8 28.2" fill="none" stroke={INK} strokeWidth="1.4" />
            <circle cx="17.2" cy="30" r="1.8" fill="#F29B8E" stroke="none" opacity="0.86" />
            <circle cx="30.8" cy="30" r="1.8" fill="#F29B8E" stroke="none" opacity="0.86" />
            <path d="M22.4 29.8 Q24 31.6 25.6 29.8" fill="none" stroke={INK} strokeWidth="1.3" />
          </g>
        );

      // Legacy fallback cases so previously saved calendar stickers still render gracefully
      case 'ny_firework':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24" r="4.2" fill="#F4C95D" strokeWidth="1.5" />
            <path d="M24 9 V15 M24 33 V39 M9 24 H15 M33 24 H39" stroke="#B83A2D" strokeWidth="2.8" />
            <path d="M13.2 13.2 L17.8 17.8 M30.2 30.2 L34.8 34.8 M34.8 13.2 L30.2 17.8 M17.8 30.2 L13.2 34.8" stroke="#F4C95D" strokeWidth="2.6" />
          </g>
        );
      case 'ny_lion':
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="24" cy="24.5" r="11.2" fill="#B83A2D" strokeWidth="1.8" />
            <circle cx="15.5" cy="15" r="3.8" fill="#F4C95D" strokeWidth="1.5" />
            <circle cx="32.5" cy="15" r="3.8" fill="#F4C95D" strokeWidth="1.5" />
            <ellipse cx="24" cy="28.2" rx="8" ry="5.2" fill="#FFF9EE" strokeWidth="1.4" />
            <circle cx="19.8" cy="21.5" r="2.4" fill="#FFF9EE" strokeWidth="1.3" />
            <circle cx="28.2" cy="21.5" r="2.4" fill="#FFF9EE" strokeWidth="1.3" />
            <circle cx="19.8" cy="21.5" r="1.2" fill={INK} stroke="none" />
            <circle cx="28.2" cy="21.5" r="1.2" fill={INK} stroke="none" />
            <circle cx="24" cy="25.2" r="2.3" fill="#F4C95D" strokeWidth="1.2" />
          </g>
        );
      case 'ny_tea':
      default:
        return (
          <g stroke={INK} strokeLinecap="round" strokeLinejoin="round">
            <path d="M13.5 22 C13.5 32.5, 32.5 32.5, 32.5 22 Z" fill="#B83A2D" strokeWidth="1.8" />
            <ellipse cx="23" cy="22" rx="9.5" ry="2.8" fill="#F4C95D" strokeWidth="1.4" />
            <path d="M32.5 24 C37 24, 37 29.5, 31.5 29.5" fill="none" strokeWidth="2.4" />
            <circle cx="23" cy="27.2" r="1.8" fill="#F4C95D" strokeWidth="1.1" />
            <path d="M19 14.5 Q21 10.5 19 8.5 M25 14.5 Q27 10.5 25 8.5" fill="none" stroke="#E8B243" strokeWidth="1.8" />
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label={label}
      className={`select-none drop-shadow-[0_1.5px_2px_rgba(74,37,17,0.3)] ${className}`}
    >
      <defs>
        <radialGradient id={paperGradId} cx="36%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="64%" stopColor="#FAF0DC" />
          <stop offset="100%" stopColor="#E9CFA6" />
        </radialGradient>
        <radialGradient id={glowGradId} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#F4C95D" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F4C95D" stopOpacity="0" />
        </radialGradient>
        <pattern id={grainPatternId} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.52" fill="#8C522B" opacity="0.16" />
          <circle cx="4.5" cy="4.2" r="0.45" fill="#B83A2D" opacity="0.1" />
          <circle cx="4.2" cy="1.4" r="0.35" fill="#2E5E44" opacity="0.08" />
        </pattern>
      </defs>

      {/* Vintage Kawaii Gouache Watercolor Textured Medallion */}
      <circle cx="24" cy="24" r="21.5" fill={`url(#${paperGradId})`} />
      <circle cx="24" cy="24" r="21.5" fill={`url(#${glowGradId})`} />
      <circle cx="24" cy="24" r="21.5" fill={`url(#${grainPatternId})`} />
      {/* Thick Coffee-Brown Storybook Rim + Festive Stitch */}
      <circle cx="24" cy="24" r="21" fill="none" stroke={INK} strokeWidth="1.7" opacity="0.86" />
      <circle
        cx="24"
        cy="24"
        r="19"
        fill="none"
        stroke="#B83A2D"
        strokeWidth="0.95"
        strokeDasharray="1.5 2.4"
        opacity="0.58"
      />

      {/* Tiny Vintage Gouache Floral & Holly Corner Dots */}
      <circle cx="10.2" cy="10.5" r="1.2" fill="#B83A2D" opacity="0.85" />
      <circle cx="8.5" cy="12.8" r="0.9" fill="#2E5E44" opacity="0.85" />
      <circle cx="12.5" cy="8.8" r="0.9" fill="#F4C95D" opacity="0.92" />
      <circle cx="37.8" cy="37.5" r="1.2" fill="#B83A2D" opacity="0.85" />
      <circle cx="39.5" cy="35.2" r="0.9" fill="#2E5E44" opacity="0.85" />
      <circle cx="35.5" cy="39.2" r="0.9" fill="#F4C95D" opacity="0.92" />

      {renderArt()}
    </svg>
  );
};
