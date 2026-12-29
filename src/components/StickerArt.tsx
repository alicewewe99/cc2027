import React from 'react';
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
  { id: 'daily_smile', theme: 'daily', label: '笑臉' },
  { id: 'daily_clover', theme: 'daily', label: '四葉幸運草' },
  { id: 'daily_briefcase', theme: 'daily', label: '公事包' },
  { id: 'daily_books', theme: 'daily', label: '書本' },
  { id: 'daily_rice_bowl', theme: 'daily', label: '便當飯' },
  { id: 'daily_veggies', theme: 'daily', label: '蔬菜籃' },
  { id: 'daily_bread', theme: 'daily', label: '麵包' },
  { id: 'daily_mic', theme: 'daily', label: '唱歌麥克風' },
  { id: 'daily_makeup', theme: 'daily', label: '化妝' },
  { id: 'daily_dumpling', theme: 'daily', label: '水餃' },
  { id: 'daily_market', theme: 'daily', label: '市集攤位' },
  { id: 'daily_bbq', theme: 'daily', label: '烤肉' },
  { id: 'daily_blackboard', theme: 'daily', label: '黑板' },
  { id: 'daily_banquet', theme: 'daily', label: '圓桌聚餐' },
  { id: 'daily_tooth', theme: 'daily', label: '刷牙看牙' },
  { id: 'daily_herbal', theme: 'daily', label: '中藥養生' },
  { id: 'daily_shopping', theme: 'daily', label: '購物車' },
  { id: 'daily_workout', theme: 'daily', label: '運動健身' },
  { id: 'daily_douhua', theme: 'daily', label: '豆花' },
  { id: 'daily_letter', theme: 'daily', label: '信封' },
  { id: 'daily_tour_bus', theme: 'daily', label: '觀光巴士' },
  { id: 'daily_grandparents', theme: 'daily', label: '爺爺奶奶' },
  { id: 'daily_birthday_cake', theme: 'daily', label: '生日蛋糕' },
  { id: 'daily_hotpot', theme: 'daily', label: '火鍋' },
  { id: 'daily_clinic', theme: 'daily', label: '門診看診' },
  { id: 'daily_notebook', theme: 'daily', label: '手帳筆記' },
  { id: 'daily_apple', theme: 'daily', label: '蝴蝶結蘋果' },
  { id: 'daily_teacher', theme: 'daily', label: '上課教學' },
  { id: 'daily_concert', theme: 'daily', label: '貓熊駐唱' },
  { id: 'daily_cottage', theme: 'daily', label: '溫馨小屋' },
  { id: 'daily_cloud', theme: 'daily', label: '微笑雲朵' },
  { id: 'daily_haircut', theme: 'daily', label: '剪髮美髮' },
  { id: 'daily_skincare', theme: 'daily', label: '修眉保養' },
  { id: 'daily_dessert', theme: 'daily', label: '下午茶甜點' },
  { id: 'daily_phone', theme: 'daily', label: '愛心手機' },
  { id: 'daily_scooter', theme: 'daily', label: '粉紅機車' },
  { id: 'daily_car', theme: 'daily', label: '出遊小車' },
  { id: 'daily_fountain_pen', theme: 'daily', label: '鋼筆墨水' },

  // 情人節主題
  { id: 'val_firework', theme: 'valentine', label: '煙花' },
  { id: 'val_gift', theme: 'valentine', label: '情人禮物' },
  { id: 'val_rose', theme: 'valentine', label: '玫瑰' },
  { id: 'val_peach_blossom', theme: 'valentine', label: '桃花' },
  { id: 'val_chocolate', theme: 'valentine', label: '巧克力' },
  { id: 'val_double_heart', theme: 'valentine', label: '雙愛心' },
  { id: 'val_cupid', theme: 'valentine', label: '邱比特' },
  { id: 'val_lips', theme: 'valentine', label: '嘴唇' },
  { id: 'val_balloons', theme: 'valentine', label: '愛心氣球' },

  // 聖誕主題
  { id: 'xmas_santa', theme: 'christmas', label: '聖誕老人' },
  { id: 'xmas_bell', theme: 'christmas', label: '金色鈴鐺' },
  { id: 'xmas_cookie', theme: 'christmas', label: '薑餅人' },
  { id: 'xmas_tree', theme: 'christmas', label: '聖誕樹' },
  { id: 'xmas_snowflake', theme: 'christmas', label: '雪花' },
  { id: 'xmas_deer', theme: 'christmas', label: '小馴鹿' },
  { id: 'xmas_wreath', theme: 'christmas', label: '聖誕花環' },
  { id: 'xmas_pinecone', theme: 'christmas', label: '松果' },
  { id: 'xmas_snowman', theme: 'christmas', label: '雪人' },
  { id: 'xmas_mittens', theme: 'christmas', label: '雪花手套' },
  { id: 'xmas_knit_hat', theme: 'christmas', label: '毛帽' },
  { id: 'xmas_santa_hat', theme: 'christmas', label: '聖誕帽' },
  { id: 'xmas_music_box', theme: 'christmas', label: '音樂盒' },
  { id: 'xmas_carousel', theme: 'christmas', label: '旋轉木馬' },
  { id: 'xmas_star', theme: 'christmas', label: '聖誕星星' },
  { id: 'xmas_snow_globe', theme: 'christmas', label: '水晶球' },
  { id: 'xmas_scarf', theme: 'christmas', label: '雪花圍巾' },

  // 新年主題
  { id: 'ny_red_env', theme: 'newyear', label: '紅包' },
  { id: 'ny_ingot', theme: 'newyear', label: '金元寶' },
  { id: 'ny_firecracker', theme: 'newyear', label: '鞭炮' },
  { id: 'ny_lantern', theme: 'newyear', label: '燈籠' },
  { id: 'ny_orange', theme: 'newyear', label: '橘子' },
  { id: 'ny_fish', theme: 'newyear', label: '魚' },
  { id: 'ny_couplet', theme: 'newyear', label: '春聯' },
  { id: 'ny_niangao', theme: 'newyear', label: '年糕' },
  { id: 'ny_daruma', theme: 'newyear', label: '花栗鼠達摩' },
  { id: 'ny_blossom_lantern', theme: 'newyear', label: '花燈籠' },
  { id: 'ny_persimmon_peanut', theme: 'newyear', label: '好事發生' },
  { id: 'ny_gift_basket', theme: 'newyear', label: '年貨禮籃' },
];

export const STICKER_MAP: Record<string, StickerDef> = Object.fromEntries(
  STICKER_LIST.map((s) => [s.id, s])
);

const STICKER_IMAGE_MAP: Record<string, string> = Object.fromEntries(
  STICKER_LIST.map((s) => [s.id, `/stickers/${s.id}.png`])
);

// Legacy sticker ID fallbacks for previously saved calendar records
const LEGACY_STICKER_IMAGE_MAP: Record<string, string> = {
  daily_soda: '/stickers/daily_books.png',
  val_heart: '/stickers/val_double_heart.png',
  xmas_sock: '/stickers/xmas_wreath.png',
  xmas_gift: '/stickers/xmas_pinecone.png',
  ny_firework: '/stickers/val_firework.png',
  ny_lion: '/stickers/ny_lantern.png',
  ny_tea: '/stickers/ny_niangao.png',
};

export const StickerSvg: React.FC<{
  stickerId: string;
  className?: string;
}> = ({ stickerId, className = 'w-12 h-11' }) => {
  const def = STICKER_MAP[stickerId];
  const label = def?.label || '貼紙';
  const imgSrc = STICKER_IMAGE_MAP[stickerId] || LEGACY_STICKER_IMAGE_MAP[stickerId] || '/stickers/daily_panda.png';

  return (
    <img
      src={imgSrc}
      alt={label}
      title={label}
      draggable={false}
      loading="lazy"
      decoding="async"
      className={`select-none object-contain bg-transparent drop-shadow-[0_1.5px_2px_rgba(43,24,16,0.28)] ${className}`}
    />
  );
};
