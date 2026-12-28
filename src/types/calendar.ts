export type ThemeMode = 'folk' | 'starry';

export type MainView = 'calendar' | 'chat' | 'oracles';

export type MemoCategory = 'idea' | 'work' | 'memo' | 'todo' | 'none';

export type CustomEventMark = 'star' | 'cake';

export type StickerThemeId = 'daily' | 'valentine' | 'christmas' | 'newyear';

export interface StickerDef {
  id: string;
  theme: StickerThemeId;
  label: string;
}

export const STAMP_LIST = [
  { emoji: '🌰', label: '栗子' },
  { emoji: '❤️', label: '愛心' },
  { emoji: '☀️', label: '晴天' },
  { emoji: '🥐', label: '可頌' },
  { emoji: '🥬', label: '青菜' },
  { emoji: '🐼', label: '貓熊' },
  { emoji: '🐹', label: '花栗鼠' },
  { emoji: '🍎', label: '蘋果' },
  { emoji: '🎂', label: '蛋糕' },
  { emoji: '🍔', label: '漢堡' },
  { emoji: '☕️', label: '咖啡' },
  { emoji: '💉', label: '打針' },
  { emoji: '👜', label: '包包' },
] as const;

export interface MemoItem {
  id: string;
  text: string;
  time: string;
  category: MemoCategory;
  recalled: boolean;
  edited: boolean;
  stickerId?: string;
  pinned?: boolean;
  completed?: boolean;
  showCheckbox?: boolean;
  reminderAt?: string;
  reminderOffsetMinutes?: number;
}

export interface HolidayEntry {
  isOff: boolean;
  name: string;
  badge: string;
}

export interface HolidayInfo {
  isOff: boolean;
  isNationalHoliday: boolean;
  name: string;
  badge: string;
  solarTerm: string;
}

export interface LunarDateInfo {
  month: number;
  day: number;
  text: string;
  fullText: string;
}

export interface RainbowCard {
  chakra: string;
  accentHex: string;
  text: string;
  desc: string;
}

export interface ZhenhaiStick {
  num: string;
  poem: string;
  story: string;
  explanation: string;
  analysis: {
    功名: string;
    求財: string;
    婚姻: string;
    疾病: string;
    家運: string;
    遠行: string;
  };
}

export interface GuardianAngelCard {
  num: string;
  title: string;
  msg: string;
}
