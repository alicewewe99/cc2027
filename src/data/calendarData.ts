import type { HolidayEntry, HolidayInfo, LunarDateInfo, MemoItem } from '../types/calendar';

export const TAIWAN_HOLIDAYS: Record<string, HolidayEntry> = {
  // --- 115年 (2026年) ---
  '2026-01-01': { isOff: true, name: '中華民國開國紀念日', badge: '元旦' },
  '2026-01-02': { isOff: true, name: '元旦調整放假', badge: '連假' },
  '2026-01-03': { isOff: true, name: '例假日', badge: '連假' },
  '2026-01-04': { isOff: true, name: '例假日', badge: '連假' },
  '2026-02-15': { isOff: true, name: '農曆除夕前一日(小年夜)', badge: '春節' },
  '2026-02-16': { isOff: true, name: '農曆除夕', badge: '除夕' },
  '2026-02-17': { isOff: true, name: '春節(正月初一)', badge: '春節' },
  '2026-02-18': { isOff: true, name: '春節(初二)', badge: '春節' },
  '2026-02-19': { isOff: true, name: '春節(初三)', badge: '春節' },
  '2026-02-20': { isOff: true, name: '春節補假', badge: '春節' },
  '2026-02-21': { isOff: true, name: '例假日', badge: '春節' },
  '2026-02-22': { isOff: true, name: '例假日', badge: '春節' },
  '2026-02-27': { isOff: true, name: '和平紀念日補假', badge: '228' },
  '2026-02-28': { isOff: true, name: '和平紀念日', badge: '228' },
  '2026-03-01': { isOff: true, name: '例假日', badge: '228' },
  '2026-04-03': { isOff: true, name: '兒童節補假', badge: '兒童節' },
  '2026-04-04': { isOff: true, name: '兒童節', badge: '兒童節' },
  '2026-04-05': { isOff: true, name: '清明節', badge: '清明節' },
  '2026-04-06': { isOff: true, name: '清明節補假', badge: '清明連假' },
  '2026-05-01': { isOff: true, name: '勞動節', badge: '勞動節' },
  '2026-05-02': { isOff: true, name: '例假日', badge: '連假' },
  '2026-05-03': { isOff: true, name: '例假日', badge: '連假' },
  '2026-06-19': { isOff: true, name: '端午節', badge: '端午節' },
  '2026-06-20': { isOff: true, name: '例假日', badge: '端午連假' },
  '2026-06-21': { isOff: true, name: '例假日', badge: '端午連假' },
  '2026-09-25': { isOff: true, name: '中秋節', badge: '中秋節' },
  '2026-09-26': { isOff: true, name: '例假日', badge: '中秋連假' },
  '2026-09-27': { isOff: true, name: '例假日', badge: '中秋連假' },
  '2026-09-28': { isOff: true, name: '教師節/孔子誕辰紀念日', badge: '教師節' },
  '2026-10-09': { isOff: true, name: '國慶日補假', badge: '國慶連假' },
  '2026-10-10': { isOff: true, name: '國慶日', badge: '國慶日' },
  '2026-10-11': { isOff: true, name: '例假日', badge: '國慶連假' },
  '2026-10-24': { isOff: true, name: '例假日', badge: '光復連假' },
  '2026-10-25': { isOff: true, name: '臺灣光復紀念日', badge: '光復節' },
  '2026-10-26': { isOff: true, name: '臺灣光復紀念日補假', badge: '光復連假' },
  '2026-12-25': { isOff: true, name: '行憲紀念日', badge: '行憲日' },
  '2026-12-26': { isOff: true, name: '例假日', badge: '連假' },
  '2026-12-27': { isOff: true, name: '例假日', badge: '連假' },

  // --- 116年 (2027年) ---
  '2027-01-01': { isOff: true, name: '中華民國開國紀念日', badge: '元旦' },
  '2027-02-04': { isOff: true, name: '農曆除夕前一日(小年夜)', badge: '小年夜' },
  '2027-02-05': { isOff: true, name: '農曆除夕', badge: '除夕' },
  '2027-02-06': { isOff: true, name: '春節(正月初一)', badge: '春節' },
  '2027-02-07': { isOff: true, name: '春節(初二)', badge: '春節' },
  '2027-02-08': { isOff: true, name: '春節(初三)', badge: '春節' },
  '2027-02-09': { isOff: true, name: '春節補假', badge: '春節' },
  '2027-02-10': { isOff: true, name: '春節補假', badge: '春節' },
  '2027-02-28': { isOff: true, name: '和平紀念日', badge: '228' },
  '2027-03-01': { isOff: true, name: '和平紀念日補假', badge: '228補假' },
  '2027-04-04': { isOff: true, name: '兒童節', badge: '兒童節' },
  '2027-04-05': { isOff: true, name: '清明節', badge: '清明節' },
  '2027-04-06': { isOff: true, name: '兒童節補假', badge: '補假' },
  '2027-04-30': { isOff: true, name: '勞動節補假', badge: '勞動補假' },
  '2027-05-01': { isOff: true, name: '勞動節', badge: '勞動節' },
  '2027-06-09': { isOff: true, name: '端午節', badge: '端午節' },
  '2027-09-15': { isOff: true, name: '中秋節', badge: '中秋節' },
  '2027-09-28': { isOff: true, name: '教師節/孔子誕辰紀念日', badge: '教師節' },
  '2027-10-10': { isOff: true, name: '國慶日', badge: '國慶日' },
  '2027-10-11': { isOff: true, name: '國慶日補假', badge: '補假' },
  '2027-10-25': { isOff: true, name: '臺灣光復紀念日', badge: '光復節' },
  '2027-12-24': { isOff: true, name: '行憲紀念日補假（平安夜）', badge: '行憲補假' },
  '2027-12-25': { isOff: true, name: '行憲紀念日 / 聖誕節', badge: '行憲日' },
  '2027-12-31': { isOff: true, name: '開國紀念日(元旦)補假', badge: '元旦補假' },

  // --- 117年 (2028年) ---
  '2028-01-01': { isOff: true, name: '中華民國開國紀念日', badge: '元旦' },
  '2028-01-24': { isOff: true, name: '農曆除夕前一日(小年夜)', badge: '小年夜' },
  '2028-01-25': { isOff: true, name: '農曆除夕', badge: '除夕' },
  '2028-01-26': { isOff: true, name: '春節(正月初一)', badge: '春節' },
  '2028-01-27': { isOff: true, name: '春節(初二)', badge: '春節' },
  '2028-01-28': { isOff: true, name: '春節(初三)', badge: '春節' },
  '2028-02-28': { isOff: true, name: '和平紀念日', badge: '228' },
  '2028-04-03': { isOff: true, name: '兒童節補假', badge: '兒童補假' },
  '2028-04-04': { isOff: true, name: '清明節 / 兒童節', badge: '清明兒童' },
  '2028-05-01': { isOff: true, name: '勞動節', badge: '勞動節' },
  '2028-05-28': { isOff: true, name: '端午節', badge: '端午節' },
  '2028-05-29': { isOff: true, name: '端午節補假', badge: '端午補假' },
  '2028-09-28': { isOff: true, name: '教師節/孔子誕辰紀念日', badge: '教師節' },
  '2028-10-03': { isOff: true, name: '中秋節', badge: '中秋節' },
  '2028-10-10': { isOff: true, name: '國慶日', badge: '國慶日' },
  '2028-10-25': { isOff: true, name: '臺灣光復紀念日', badge: '光復節' },
  '2028-12-25': { isOff: true, name: '行憲紀念日 / 聖誕節', badge: '行憲日' },

  // --- 118年 (2029年) ---
  '2029-01-01': { isOff: true, name: '中華民國開國紀念日', badge: '元旦' },
  '2029-02-11': { isOff: true, name: '農曆除夕前一日(小年夜)', badge: '小年夜' },
  '2029-02-12': { isOff: true, name: '農曆除夕', badge: '除夕' },
  '2029-02-13': { isOff: true, name: '春節(正月初一)', badge: '春節' },
  '2029-02-14': { isOff: true, name: '春節(初二)', badge: '春節' },
  '2029-02-15': { isOff: true, name: '春節(初三)', badge: '春節' },
  '2029-02-16': { isOff: true, name: '春節補假', badge: '春節' },
  '2029-02-17': { isOff: true, name: '春節補假', badge: '春節' },
  '2029-02-28': { isOff: true, name: '和平紀念日', badge: '228' },
  '2029-04-03': { isOff: true, name: '兒童節補假', badge: '補假' },
  '2029-04-04': { isOff: true, name: '清明節 / 兒童節', badge: '清明兒童' },
  '2029-05-01': { isOff: true, name: '勞動節', badge: '勞動節' },
  '2029-06-15': { isOff: true, name: '端午節補假', badge: '補假' },
  '2029-06-16': { isOff: true, name: '端午節', badge: '端午節' },
  '2029-09-21': { isOff: true, name: '中秋節調整放假', badge: '連假' },
  '2029-09-22': { isOff: true, name: '中秋節', badge: '中秋節' },
  '2029-09-28': { isOff: true, name: '教師節/孔子誕辰紀念日', badge: '教師節' },
  '2029-10-10': { isOff: true, name: '國慶日', badge: '國慶日' },
  '2029-10-25': { isOff: true, name: '臺灣光復紀念日', badge: '光復節' },
  '2029-12-25': { isOff: true, name: '行憲紀念日 / 聖誕節', badge: '行憲日' },
};

export const MEMORIAL_DAYS: Record<string, string> = {
  '01-19': '消防節',
  '01-23': '自由日',
  '02-14': '西洋情人節',
  '03-08': '婦女節',
  '03-12': '植樹節',
  '03-14': '白色情人節',
  '03-29': '青年節',
  '04-01': '愚人節',
  '04-07': '言論自由日',
  '05-12': '護理師節',
  '06-05': '環境日',
  '06-15': '警察節',
  '08-01': '原住民族日',
  '08-08': '父親節',
  '08-23': '八二三紀念日',
  '09-03': '軍人節',
  '09-21': '防災日',
  '10-31': '萬聖節',
  '11-12': '國父誕辰',
  '12-24': '平安夜',
  '12-25': '聖誕節',
};

export const FLOATING_DAYS: Record<string, string> = {
  '2026-05-10': '母親節',
  '2026-11-26': '感恩節',
  '2026-11-27': '黑色星期五',
  '2027-05-09': '母親節',
  '2027-11-25': '感恩節',
  '2027-11-26': '黑色星期五',
  '2028-05-14': '母親節',
  '2028-11-23': '感恩節',
  '2028-11-24': '黑色星期五',
  '2029-05-13': '母親節',
  '2029-11-22': '感恩節',
  '2029-11-23': '黑色星期五',
};

export const SOLAR_TERMS: Record<string, string> = {
  '2026-01-05': '小寒', '2026-01-20': '大寒', '2026-02-04': '立春', '2026-02-18': '雨水',
  '2026-03-05': '驚蟄', '2026-03-20': '春分', '2026-04-05': '清明', '2026-04-20': '穀雨',
  '2026-05-05': '立夏', '2026-05-21': '小滿', '2026-06-05': '芒種', '2026-06-21': '夏至',
  '2026-07-07': '小暑', '2026-07-23': '大暑', '2026-08-07': '立秋', '2026-08-23': '處暑',
  '2026-09-07': '白露', '2026-09-23': '秋分', '2026-10-08': '寒露', '2026-10-23': '霜降',
  '2026-11-07': '立冬', '2026-11-22': '小雪', '2026-12-07': '大雪', '2026-12-22': '冬至',

  '2027-01-05': '小寒', '2027-01-20': '大寒', '2027-02-05': '立春', '2027-02-19': '雨水',
  '2027-03-06': '驚蟄', '2027-03-21': '春分', '2027-04-05': '清明', '2027-04-20': '穀雨',
  '2027-05-06': '立夏', '2027-05-21': '小滿', '2027-06-06': '芒種', '2027-06-21': '夏至',
  '2027-07-07': '小暑', '2027-07-23': '大暑', '2027-08-08': '立秋', '2027-08-23': '處暑',
  '2027-09-08': '白露', '2027-09-23': '秋分', '2027-10-08': '寒露', '2027-10-23': '霜降',
  '2027-11-07': '立冬', '2027-11-22': '小雪', '2027-12-07': '大雪', '2027-12-22': '冬至',

  '2028-01-06': '小寒', '2028-01-20': '大寒', '2028-02-04': '立春', '2028-02-19': '雨水',
  '2028-03-05': '驚蟄', '2028-03-20': '春分', '2028-04-04': '清明', '2028-04-19': '穀雨',
  '2028-05-05': '立夏', '2028-05-20': '小滿', '2028-06-05': '芒種', '2028-06-21': '夏至',
  '2028-07-06': '小暑', '2028-07-22': '大暑', '2028-08-07': '立秋', '2028-08-22': '處暑',
  '2028-09-07': '白露', '2028-09-22': '秋分', '2028-10-08': '寒露', '2028-10-23': '霜降',
  '2028-11-07': '立冬', '2028-11-22': '小雪', '2028-12-06': '大雪', '2028-12-21': '冬至',

  '2029-01-05': '小寒', '2029-01-20': '大寒', '2029-02-03': '立春', '2029-02-18': '雨水',
  '2029-03-05': '驚蟄', '2029-03-20': '春分', '2029-04-04': '清明', '2029-04-20': '穀雨',
  '2029-05-05': '立夏', '2029-05-21': '小滿', '2029-06-05': '芒種', '2029-06-21': '夏至',
  '2029-07-07': '小暑', '2029-07-22': '大暑', '2029-08-07': '立秋', '2029-08-23': '處暑',
  '2029-09-07': '白露', '2029-09-23': '秋分', '2029-10-08': '寒露', '2029-10-23': '霜降',
  '2029-11-07': '立冬', '2029-11-22': '小雪', '2029-12-07': '大雪', '2029-12-21': '冬至',
};

interface LunarStartEntry {
  month: number;
  day: number;
  name?: string;
  isLeap?: boolean;
}

export const LUNAR_MONTH_STARTS: Record<string, LunarStartEntry> = {
  '2026-01-01': { month: 11, day: 13 },
  '2026-01-19': { month: 12, day: 1, name: '臘月' },
  '2026-02-17': { month: 1, day: 1, name: '正月' },
  '2026-03-19': { month: 2, day: 1, name: '二月' },
  '2026-04-17': { month: 3, day: 1, name: '三月' },
  '2026-05-17': { month: 4, day: 1, name: '四月' },
  '2026-06-15': { month: 5, day: 1, name: '五月' },
  '2026-07-14': { month: 6, day: 1, name: '六月' },
  '2026-08-13': { month: 7, day: 1, name: '七月' },
  '2026-09-11': { month: 8, day: 1, name: '八月' },
  '2026-10-10': { month: 9, day: 1, name: '九月' },
  '2026-11-09': { month: 10, day: 1, name: '十月' },
  '2026-12-09': { month: 11, day: 1, name: '十一月' },

  '2027-01-08': { month: 12, day: 1, name: '臘月' },
  '2027-02-06': { month: 1, day: 1, name: '正月' },
  '2027-03-08': { month: 2, day: 1, name: '二月' },
  '2027-04-07': { month: 3, day: 1, name: '三月' },
  '2027-05-06': { month: 4, day: 1, name: '四月' },
  '2027-06-05': { month: 5, day: 1, name: '五月' },
  '2027-07-04': { month: 6, day: 1, name: '六月' },
  '2027-08-02': { month: 7, day: 1, name: '七月' },
  '2027-09-01': { month: 8, day: 1, name: '八月' },
  '2027-09-30': { month: 9, day: 1, name: '九月' },
  '2027-10-29': { month: 10, day: 1, name: '十月' },
  '2027-11-28': { month: 11, day: 1, name: '十一月' },
  '2027-12-28': { month: 12, day: 1, name: '臘月' },

  '2028-01-26': { month: 1, day: 1, name: '正月' },
  '2028-02-25': { month: 2, day: 1, name: '二月' },
  '2028-03-26': { month: 3, day: 1, name: '三月' },
  '2028-04-25': { month: 4, day: 1, name: '四月' },
  '2028-05-24': { month: 5, day: 1, name: '五月' },
  '2028-06-23': { month: 5, day: 1, name: '閏五月', isLeap: true },
  '2028-07-22': { month: 6, day: 1, name: '六月' },
  '2028-08-20': { month: 7, day: 1, name: '七月' },
  '2028-09-19': { month: 8, day: 1, name: '八月' },
  '2028-10-18': { month: 9, day: 1, name: '九月' },
  '2028-11-16': { month: 10, day: 1, name: '十月' },
  '2028-12-16': { month: 11, day: 1, name: '十一月' },

  '2029-01-15': { month: 12, day: 1, name: '臘月' },
  '2029-02-13': { month: 1, day: 1, name: '正月' },
  '2029-03-15': { month: 2, day: 1, name: '二月' },
  '2029-04-14': { month: 3, day: 1, name: '三月' },
  '2029-05-13': { month: 4, day: 1, name: '四月' },
  '2029-06-12': { month: 5, day: 1, name: '五月' },
  '2029-07-12': { month: 6, day: 1, name: '六月' },
  '2029-08-10': { month: 7, day: 1, name: '七月' },
  '2029-09-08': { month: 8, day: 1, name: '八月' },
  '2029-10-08': { month: 9, day: 1, name: '九月' },
  '2029-11-06': { month: 10, day: 1, name: '十月' },
  '2029-12-05': { month: 11, day: 1, name: '十一月' },
};

const LUNAR_DAY_NAMES = [
  '', '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十',
];

const SORTED_LUNAR_KEYS = Object.keys(LUNAR_MONTH_STARTS).sort();

export function getLunarDateInfo(y: number, m: number, d: number): LunarDateInfo {
  const currentStr = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  let refDateStr = '2026-01-01';
  let refInfo = LUNAR_MONTH_STARTS[refDateStr];

  for (const key of SORTED_LUNAR_KEYS) {
    if (key <= currentStr) {
      refDateStr = key;
      refInfo = LUNAR_MONTH_STARTS[key];
    } else {
      break;
    }
  }

  const refDate = new Date(`${refDateStr}T00:00:00`);
  const curDate = new Date(`${currentStr}T00:00:00`);
  const diffDays = Math.round((curDate.getTime() - refDate.getTime()) / (1000 * 60 * 60 * 24));

  const lMonth = refInfo.month;
  const lDay = refInfo.day + diffDays;
  const isLeap = !!refInfo.isLeap;
  const lunarMonthNames = ['', '正月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '臘月'];
  let displayStr = LUNAR_DAY_NAMES[lDay] || `${lDay}日`;

  if (lDay === 1 && refInfo.name) displayStr = refInfo.name;
  if (!isLeap) {
    if (lMonth === 1 && lDay === 1) displayStr = '春節';
    if (lMonth === 1 && lDay === 15) displayStr = '元宵節';
    if (lMonth === 4 && lDay === 8) displayStr = '佛誕節';
    if (lMonth === 5 && lDay === 5) displayStr = '端午節';
    if (lMonth === 7 && lDay === 7) displayStr = '七夕';
    if (lMonth === 7 && lDay === 15) displayStr = '中元節';
    if (lMonth === 8 && lDay === 15) displayStr = '中秋節';
    if (lMonth === 9 && lDay === 9) displayStr = '重陽節';
    if (lMonth === 12 && (lDay === 29 || lDay === 30)) {
      const tomorrow = new Date(curDate);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tStr = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;
      if (LUNAR_MONTH_STARTS[tStr] && LUNAR_MONTH_STARTS[tStr].month === 1) {
        displayStr = '除夕';
      }
    }
  }

  const monthTitle = isLeap ? `閏${lunarMonthNames[lMonth]}` : lunarMonthNames[lMonth] || '';
  return {
    month: lMonth,
    day: lDay,
    text: displayStr,
    fullText: `農曆${monthTitle}${LUNAR_DAY_NAMES[lDay] || `${lDay}日`}`,
  };
}

export function getHolidayInfo(
  _y: number,
  m: number,
  d: number,
  dayOfWeek: number,
  dateKey: string
): HolidayInfo {
  const mmdd = `${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const result: HolidayInfo = {
    isOff: false,
    isNationalHoliday: false,
    name: '',
    badge: '',
    solarTerm: SOLAR_TERMS[dateKey] || '',
  };

  if (TAIWAN_HOLIDAYS[dateKey]) {
    const h = TAIWAN_HOLIDAYS[dateKey];
    result.isOff = h.isOff;
    result.isNationalHoliday = true;
    result.name = h.name;
    result.badge = h.badge;
    return result;
  }

  if (FLOATING_DAYS[dateKey]) {
    result.name = FLOATING_DAYS[dateKey];
    result.badge = FLOATING_DAYS[dateKey];
  } else if (MEMORIAL_DAYS[mmdd]) {
    result.name = MEMORIAL_DAYS[mmdd];
    result.badge = MEMORIAL_DAYS[mmdd];
  }

  if (dayOfWeek === 0 || dayOfWeek === 6) {
    result.isOff = true;
    if (!result.name) {
      result.name = dayOfWeek === 0 ? '星期日 (例假日)' : '星期六 (例假日)';
    }
  }

  return result;
}

export function formatAmPmTime(dateObj: Date = new Date()): string {
  const h = dateObj.getHours();
  const m = String(dateObj.getMinutes()).padStart(2, '0');
  const period = h < 12 ? '上午' : '下午';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${period}${hour12}:${m}`;
}

export function formatDatePillLabel(dateKey: string, referenceYear: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const weekShort = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
  const dow = new Date(y, m - 1, d).getDay();
  const yearPrefix = y !== referenceYear ? `${y}年` : '';
  return `${yearPrefix}${m}月${d}日 (${weekShort[dow]})`;
}

export function normalizeDayMemos(raw: unknown): MemoItem[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw as MemoItem[];
  if (typeof raw === 'string' && raw.trim()) {
    return [
      {
        id: `legacy_${Date.now()}`,
        text: raw.trim(),
        time: '下午12:00',
        category: 'none',
        recalled: false,
        edited: false,
      },
    ];
  }
  return [];
}

const WEEK_FULL_NAMES = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

export function formatCopyDateText(year: number, month: number, day: number): string {
  const dow = new Date(year, month - 1, day).getDay();
  const lunar = getLunarDateInfo(year, month, day);
  return `${year}年${month}月${day}日 ${WEEK_FULL_NAMES[dow]} ${lunar.fullText}`;
}
