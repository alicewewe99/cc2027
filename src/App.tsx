import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Feather,
  MessageSquareText,
  Moon,
  Palette,
  ScrollText,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  CustomEventMark,
  HolidayInfo,
  LunarDateInfo,
  MainView,
  MemoCategory,
  MemoItem,
  ThemeMode,
} from './types/calendar';
import {
  TAIWAN_HOLIDAYS,
  formatAmPmTime,
  formatCopyDateText,
  getHolidayInfo,
  getLunarDateInfo,
  normalizeDayMemos,
} from './data/calendarData';
import {
  ADVENTURE_QUOTES,
  GUARDIAN_ANGEL_CARDS,
  RAINBOW_CARDS,
  ZHENHAI_STICKS,
} from './data/oracleData';
import { playCuteSound } from './utils/sound';
import {
  ASSET_PATHS,
  ArtworkImage,
  FolkCornerFloral,
  OfflineIndicator,
  PWAInstallButton,
} from './components/FolkArtwork';
import { MemoTimeline } from './components/MemoTimeline';
import { DayDetailModal } from './components/DayDetailModal';
import { MemoReminderModal } from './components/MemoReminderModal';
import { OracleModals, type ActiveModalType } from './components/OracleModals';
import { CalendarStickerBar } from './components/CalendarStickerBar';
import { STICKER_MAP, StickerSvg } from './components/StickerArt';
import { buildMemoEventBlock } from './utils/reminder';

const WEEK_HEADERS = ['日', '一', '二', '三', '四', '五', '六'];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function App() {
  const [today, setToday] = useState<Date>(() => new Date());
  const initialYear = Math.min(2029, Math.max(2026, today.getFullYear()));

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('chipmunk_theme');
    return saved === 'starry' ? 'starry' : 'folk';
  });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [currentYear, setCurrentYear] = useState<number>(initialYear);
  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth());
  const [mobileView, setMobileView] = useState<MainView>('calendar');
  const [desktopSideTab, setDesktopSideTab] = useState<'memo' | 'oracles'>('memo');

  const [customEvents, setCustomEvents] = useState<Record<string, CustomEventMark[]>>(() => {
    try {
      return JSON.parse(localStorage.getItem('chipmunk_custom_events') || '{}');
    } catch {
      return {};
    }
  });

  const [customNotes, setCustomNotes] = useState<Record<string, MemoItem[]>>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('chipmunk_custom_notes') || '{}');
      const normalized: Record<string, MemoItem[]> = {};
      for (const [k, v] of Object.entries(raw)) {
        const items = normalizeDayMemos(v);
        if (items.length > 0) normalized[k] = items;
      }
      return normalized;
    } catch {
      return {};
    }
  });

  const [customStamps, setCustomStamps] = useState<Record<string, string[]>>(() => {
    try {
      return JSON.parse(localStorage.getItem('chipmunk_custom_stamps') || '{}');
    } catch {
      return {};
    }
  });

  const [customStickers, setCustomStickers] = useState<Record<string, string[]>>(() => {
    try {
      return JSON.parse(localStorage.getItem('chipmunk_custom_stickers') || '{}');
    } catch {
      return {};
    }
  });

  const [activeStickerId, setActiveStickerId] = useState<string | null>(null);

  const [selectedDayInfo, setSelectedDayInfo] = useState<{
    year: number;
    month: number;
    day: number;
    dateKey: string;
    lunar: LunarDateInfo;
    holiday: HolidayInfo;
  } | null>(null);

  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [reminderTarget, setReminderTarget] = useState<{ dateKey: string; item: MemoItem } | null>(
    null
  );
  const [rainbowCard, setRainbowCard] = useState(() => pickRandom(RAINBOW_CARDS));
  const [zhenhaiStick, setZhenhaiStick] = useState(() => pickRandom(ZHENHAI_STICKS));
  const [guardianCard, setGuardianCard] = useState(() => pickRandom(GUARDIAN_ANGEL_CARDS));
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lastSyncedDateRef = useRef<string>(
    `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`
  );

  const isStarry = theme === 'starry';

  useEffect(() => {
    localStorage.setItem('chipmunk_theme', theme);
    const html = document.documentElement;
    if (theme === 'starry') {
      html.classList.add('starry');
    } else {
      html.classList.remove('starry');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'starry' ? '#111936' : '#FAF3E8');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('chipmunk_custom_events', JSON.stringify(customEvents));
  }, [customEvents]);

  useEffect(() => {
    localStorage.setItem('chipmunk_custom_notes', JSON.stringify(customNotes));
  }, [customNotes]);

  useEffect(() => {
    localStorage.setItem('chipmunk_custom_stamps', JSON.stringify(customStamps));
  }, [customStamps]);

  useEffect(() => {
    localStorage.setItem('chipmunk_custom_stickers', JSON.stringify(customStickers));
  }, [customStickers]);

  useEffect(() => {
    const syncToSystemDate = () => {
      if (document.visibilityState === 'hidden') return;
      const now = new Date();
      const nextKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
      if (nextKey === lastSyncedDateRef.current) return;

      lastSyncedDateRef.current = nextKey;
      setToday(now);
      setCurrentYear(Math.min(2029, Math.max(2026, now.getFullYear())));
      setCurrentMonth(now.getMonth());
    };

    syncToSystemDate();
    const timerId = window.setInterval(syncToSystemDate, 15000);
    document.addEventListener('visibilitychange', syncToSystemDate);
    window.addEventListener('focus', syncToSystemDate);
    window.addEventListener('pageshow', syncToSystemDate);
    return () => {
      window.clearInterval(timerId);
      document.removeEventListener('visibilitychange', syncToSystemDate);
      window.removeEventListener('focus', syncToSystemDate);
      window.removeEventListener('pageshow', syncToSystemDate);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  const toggleTheme = () => {
    playCuteSound(soundEnabled, 'flip');
    setTheme((prev) => {
      const next = prev === 'folk' ? 'starry' : 'folk';
      showToast(next === 'starry' ? '已切換至梵谷星夜跨年水粉風格' : '已切換至梵谷向日葵跨年水粉風格');
      return next;
    });
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playCuteSound(true, 'pop');
      showToast(next ? '已開啟提示音效' : '已切換為靜音模式');
      return next;
    });
  };

  const changeMonth = (delta: number) => {
    playCuteSound(soundEnabled, 'flip');
    let nextMonth = currentMonth + delta;
    let nextYear = currentYear;
    if (nextMonth < 0) {
      nextMonth = 11;
      nextYear -= 1;
    } else if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }
    if (nextYear < 2026) {
      setCurrentYear(2026);
      setCurrentMonth(0);
      showToast('已達最早年份（115年1月）');
      return;
    }
    if (nextYear > 2029) {
      setCurrentYear(2029);
      setCurrentMonth(11);
      showToast('已達最後年份（118年12月）');
      return;
    }
    setCurrentYear(nextYear);
    setCurrentMonth(nextMonth);
  };

  const goToToday = () => {
    playCuteSound(soundEnabled, 'flip');
    const now = new Date();
    lastSyncedDateRef.current = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
    setToday(now);
    const y = Math.min(2029, Math.max(2026, now.getFullYear()));
    setCurrentYear(y);
    setCurrentMonth(now.getMonth());
    setMobileView('calendar');
    showToast('已回到今天');
  };

  const handleToggleMark = (dateKey: string, mark: CustomEventMark) => {
    playCuteSound(soundEnabled, 'pop');
    setCustomEvents((prev) => {
      const existing = prev[dateKey] || [];
      const nextMarks = existing.includes(mark)
        ? existing.filter((m) => m !== mark)
        : [...existing, mark];
      const next = { ...prev };
      if (nextMarks.length === 0) {
        delete next[dateKey];
      } else {
        next[dateKey] = nextMarks;
      }
      return next;
    });
    showToast('已更新日期標記');
  };

  const handleToggleStamp = (dateKey: string, stamp: string) => {
    playCuteSound(soundEnabled, 'pop');
    setCustomStamps((prev) => {
      const existing = prev[dateKey] || [];
      const nextStamps = existing.includes(stamp)
        ? existing.filter((s) => s !== stamp)
        : [...existing, stamp];
      const next = { ...prev };
      if (nextStamps.length === 0) {
        delete next[dateKey];
      } else {
        next[dateKey] = nextStamps;
      }
      return next;
    });
  };

  const handleClearStamps = (dateKey: string) => {
    playCuteSound(soundEnabled, 'flip');
    setCustomStamps((prev) => {
      const next = { ...prev };
      delete next[dateKey];
      return next;
    });
    showToast('已清除當日印章筆記');
  };

  const handleToggleSticker = (dateKey: string, stickerId: string) => {
    playCuteSound(soundEnabled, 'pop');
    setCustomStickers((prev) => {
      const existing = prev[dateKey] || [];
      const nextStickers = existing.includes(stickerId)
        ? existing.filter((s) => s !== stickerId)
        : [...existing, stickerId];
      const next = { ...prev };
      if (nextStickers.length === 0) {
        delete next[dateKey];
      } else {
        next[dateKey] = nextStickers;
      }
      return next;
    });
  };

  const handleClearStickers = (dateKey: string) => {
    playCuteSound(soundEnabled, 'flip');
    setCustomStickers((prev) => {
      const next = { ...prev };
      delete next[dateKey];
      return next;
    });
    showToast('已清除當日貼紙');
  };

  const handleCopyToday = () => {
    const now = new Date();
    const todayText = formatCopyDateText(
      now.getFullYear(),
      now.getMonth() + 1,
      now.getDate()
    );
    copyTextToClipboard(todayText, `已複製當天：${todayText}`);
  };

  const handleAddMemo = (
    dateKey: string,
    text: string,
    category: MemoCategory,
    stickerId?: string,
    showCheckbox?: boolean
  ) => {
    playCuteSound(soundEnabled, 'pop');
    const newItem: MemoItem = {
      id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      text,
      time: formatAmPmTime(new Date()),
      category,
      recalled: false,
      edited: false,
      ...(stickerId ? { stickerId } : {}),
      ...(showCheckbox ? { showCheckbox: true } : {}),
    };
    setCustomNotes((prev) => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), newItem],
    }));
  };

  const handleAddGlobalMemo = (
    text: string,
    category: MemoCategory,
    stickerId?: string,
    showCheckbox?: boolean
  ) => {
    const now = new Date();
    const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
    handleAddMemo(todayKey, text, category, stickerId, showCheckbox);
  };

  const handleUpdateMemo = (
    dateKey: string,
    id: string,
    text: string,
    category?: MemoCategory,
    stickerId?: string | null,
    showCheckbox?: boolean
  ) => {
    playCuteSound(soundEnabled, 'pop');
    setCustomNotes((prev) => {
      const list = prev[dateKey] || [];
      return {
        ...prev,
        [dateKey]: list.map((item) => {
          if (item.id !== id) return item;
          const nextStickerId = stickerId === undefined ? item.stickerId : stickerId || undefined;
          const nextShowCheckbox = showCheckbox === undefined ? item.showCheckbox : showCheckbox;
          return {
            ...item,
            text,
            edited: true,
            category: category ?? item.category,
            stickerId: nextStickerId,
            showCheckbox: nextShowCheckbox,
            completed: nextShowCheckbox === false ? false : item.completed,
          };
        }),
      };
    });
    showToast('已更新備忘錄');
  };

  const handleRecallMemo = (dateKey: string, id: string) => {
    playCuteSound(soundEnabled, 'flip');
    setCustomNotes((prev) => {
      const list = prev[dateKey] || [];
      return {
        ...prev,
        [dateKey]: list.map((item) =>
          item.id === id
            ? {
                ...item,
                recalled: true,
                text: '',
                stickerId: undefined,
                pinned: false,
                completed: false,
                showCheckbox: false,
                reminderAt: undefined,
                reminderOffsetMinutes: undefined,
              }
            : item
        ),
      };
    });
    showToast('已收回一則訊息');
  };

  const handleSaveMemoReminder = (
    dateKey: string,
    id: string,
    reminderAt: string | null,
    offsetMinutes = 0,
    exported = false
  ) => {
    setCustomNotes((prev) => {
      const list = prev[dateKey] || [];
      return {
        ...prev,
        [dateKey]: list.map((item) => {
          if (item.id !== id || item.recalled) return item;
          if (!reminderAt) {
            return {
              ...item,
              reminderAt: undefined,
              reminderOffsetMinutes: undefined,
            };
          }
          return {
            ...item,
            reminderAt,
            reminderOffsetMinutes: offsetMinutes,
          };
        }),
      };
    });
    playCuteSound(soundEnabled, reminderAt ? 'chime' : 'pop');
    if (!reminderAt) {
      showToast('已移除備忘錄提醒');
    } else if (exported) {
      showToast('已下載手機提醒檔 (.ics)，點開即可加入通知');
    } else {
      showToast('已記錄提醒時間');
    }
  };

  const handleTogglePinMemo = (dateKey: string, id: string) => {
    let nextPinned = false;
    setCustomNotes((prev) => {
      const list = prev[dateKey] || [];
      return {
        ...prev,
        [dateKey]: list.map((item) => {
          if (item.id !== id || item.recalled) return item;
          nextPinned = !item.pinned;
          return { ...item, pinned: nextPinned };
        }),
      };
    });
    playCuteSound(soundEnabled, 'pop');
    showToast(nextPinned ? '已置頂備忘錄' : '已取消置頂');
  };

  const handleToggleShowCheckboxMemo = (dateKey: string, id: string) => {
    const target = (customNotes[dateKey] || []).find((item) => item.id === id && !item.recalled);
    if (!target) return;
    const nextShow = !(target.showCheckbox || target.completed);
    setCustomNotes((prev) => {
      const list = prev[dateKey] || [];
      return {
        ...prev,
        [dateKey]: list.map((item) => {
          if (item.id !== id || item.recalled) return item;
          return {
            ...item,
            showCheckbox: nextShow,
            completed: nextShow ? item.completed : false,
          };
        }),
      };
    });
    playCuteSound(soundEnabled, 'pop');
    showToast(nextShow ? '已顯示勾勾框框' : '已移除勾勾框框');
  };

  const handleToggleCompleteMemo = (dateKey: string, id: string) => {
    let nextCompleted = false;
    setCustomNotes((prev) => {
      const list = prev[dateKey] || [];
      return {
        ...prev,
        [dateKey]: list.map((item) => {
          if (item.id !== id || item.recalled) return item;
          nextCompleted = !item.completed;
          return { ...item, completed: nextCompleted };
        }),
      };
    });
    playCuteSound(soundEnabled, nextCompleted ? 'chime' : 'pop');
  };

  const handleDeleteMemo = (dateKey: string, id: string) => {
    playCuteSound(soundEnabled, 'pop');
    setCustomNotes((prev) => {
      const filtered = (prev[dateKey] || []).filter((item) => item.id !== id);
      const next = { ...prev };
      if (filtered.length === 0) {
        delete next[dateKey];
      } else {
        next[dateKey] = filtered;
      }
      return next;
    });
    showToast('已刪除訊息');
  };

  const handleClearAllDayMemos = (dateKey: string) => {
    playCuteSound(soundEnabled, 'flip');
    setCustomNotes((prev) => {
      const next = { ...prev };
      delete next[dateKey];
      return next;
    });
    showToast('已清空當日所有備忘');
  };

  const copyTextToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      playCuteSound(soundEnabled, 'pop');
      showToast(label);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        playCuteSound(soundEnabled, 'pop');
        showToast(label);
      } catch {
        showToast('複製失敗，請手動選取');
      }
      document.body.removeChild(ta);
    }
  };

  const handleExportICS = () => {
    let ics = 'BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Panda Chipmunk Calendar//TW\n';
    for (const [dateStr, h] of Object.entries(TAIWAN_HOLIDAYS)) {
      if (h.isOff) {
        const cleanDate = dateStr.replace(/-/g, '');
        ics += `BEGIN:VEVENT\nSUMMARY:【放假】${h.name}\nDTSTART;VALUE=DATE:${cleanDate}\nEND:VEVENT\n`;
      }
    }
    for (const [dateStr, memos] of Object.entries(customNotes)) {
      const activeMemos = memos.filter((m) => !m.recalled && (m.text || m.stickerId));
      if (activeMemos.length > 0) {
        const cleanDate = dateStr.replace(/-/g, '');
        const summaryText = activeMemos
          .map((m) => {
            const flags = [m.pinned ? '[置頂]' : '', m.completed ? '[已完成]' : '']
              .filter(Boolean)
              .join('');
            const stickerTag = m.stickerId ? `[貼紙:${STICKER_MAP[m.stickerId]?.label || m.stickerId}]` : '';
            const body = [flags, stickerTag, m.text].filter(Boolean).join(' ');
            return `${m.time} ${body}`;
          })
          .join(' | ');
        ics += `BEGIN:VEVENT\nSUMMARY:${summaryText}\nDTSTART;VALUE=DATE:${cleanDate}\nEND:VEVENT\n`;
      }
      for (const m of activeMemos) {
        if (m.reminderAt) {
          const alarmBlock = buildMemoEventBlock(m, m.reminderAt, m.reminderOffsetMinutes ?? 0);
          if (alarmBlock) ics += `${alarmBlock}\n`;
        }
      }
    }
    for (const [dateStr, stamps] of Object.entries(customStamps)) {
      if (stamps.length > 0) {
        const cleanDate = dateStr.replace(/-/g, '');
        ics += `BEGIN:VEVENT\nSUMMARY:印章筆記 ${stamps.join('')}\nDTSTART;VALUE=DATE:${cleanDate}\nEND:VEVENT\n`;
      }
    }
    for (const [dateStr, stickers] of Object.entries(customStickers)) {
      if (stickers.length > 0) {
        const cleanDate = dateStr.replace(/-/g, '');
        const names = stickers.map((id) => STICKER_MAP[id]?.label || id).join('、');
        ics += `BEGIN:VEVENT\nSUMMARY:日曆貼紙 ${names}\nDTSTART;VALUE=DATE:${cleanDate}\nEND:VEVENT\n`;
      }
    }
    ics += 'END:VCALENDAR';
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Panda_Chipmunk_Calendar_${currentYear}.ics`;
    link.click();
    playCuteSound(soundEnabled, 'pop');
    showToast('已下載 .ics 行事曆檔');
  };

  const handleExportJSON = () => {
    const payload = {
      version: 4,
      events: customEvents,
      notes: customNotes,
      stamps: customStamps,
      stickers: customStickers,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'panda_chipmunk_calendar_backup.json';
    link.click();
    playCuteSound(soundEnabled, 'pop');
    showToast('已下載 JSON 備份檔');
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = JSON.parse(String(evt.target?.result || '{}'));
        if ((data.version === 2 || data.version === 3 || data.version === 4) && data.events) {
          setCustomEvents(data.events);
          const normNotes: Record<string, MemoItem[]> = {};
          for (const [k, v] of Object.entries(data.notes || {})) {
            const arr = normalizeDayMemos(v);
            if (arr.length > 0) normNotes[k] = arr;
          }
          setCustomNotes(normNotes);
          if (data.stamps && typeof data.stamps === 'object') {
            setCustomStamps(data.stamps);
          }
          if (data.stickers && typeof data.stickers === 'object') {
            setCustomStickers(data.stickers);
          }
        } else {
          setCustomEvents(data);
        }
        setActiveModal(null);
        playCuteSound(soundEnabled, 'chime');
        showToast('成功匯入還原日曆資料');
      } catch {
        showToast('JSON 檔案格式錯誤');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Calendar grid calculation
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  let monthStars = 0;
  let monthCakes = 0;
  let monthNotes = 0;
  let monthStamps = 0;
  let monthStickers = 0;
  const monthNationalHolidays: {
    day: number;
    dateKey: string;
    lunar: LunarDateInfo;
    holiday: HolidayInfo;
  }[] = [];

  const calendarCells = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarCells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(
      2,
      '0'
    )}`;
    const dayOfWeek = (firstDayOfWeek + day - 1) % 7;
    const lunar = getLunarDateInfo(currentYear, currentMonth + 1, day);
    const holiday = getHolidayInfo(currentYear, currentMonth + 1, day, dayOfWeek, dateKey);
    const marks = customEvents[dateKey] || [];
    const stamps = customStamps[dateKey] || [];
    const stickers = customStickers[dateKey] || [];
    const activeMemos = (customNotes[dateKey] || []).filter((m) => !m.recalled && m.text);
    if (marks.includes('star')) monthStars += 1;
    if (marks.includes('cake')) monthCakes += 1;
    if (activeMemos.length > 0) monthNotes += 1;
    if (stamps.length > 0) monthStamps += stamps.length;
    if (stickers.length > 0) monthStickers += stickers.length;
    if (holiday.isNationalHoliday) {
      monthNationalHolidays.push({ day, dateKey, lunar, holiday });
    }

    calendarCells.push({
      day,
      dateKey,
      dayOfWeek,
      lunar,
      holiday,
      marks,
      stamps,
      stickers,
      memoCount: activeMemos.length,
      isToday:
        currentYear === today.getFullYear() &&
        currentMonth === today.getMonth() &&
        day === today.getDate(),
    });
  }

  const rocYear = currentYear - 1911;

  const openOracle = (type: ActiveModalType) => {
    playCuteSound(soundEnabled, 'chime');
    if (type === 'rainbow') setRainbowCard(pickRandom(RAINBOW_CARDS));
    if (type === 'zhenhai') setZhenhaiStick(pickRandom(ZHENHAI_STICKS));
    if (type === 'guardian') setGuardianCard(pickRandom(GUARDIAN_ANGEL_CARDS));
    setActiveModal(type);
  };

  const oracleToolsGrid = (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
        <button
          type="button"
          onClick={() => openOracle('rainbow')}
          className={`p-3.5 rounded-2xl border-2 text-left transition-transform active:scale-[0.99] flex items-center justify-between cursor-pointer ${
            isStarry
              ? 'bg-[#172247] border-[#F4C95D]/25 hover:bg-[#1F2D59]'
              : 'bg-[#FFFBF4] border-[#4A2511]/22 hover:bg-[#F5EBD9]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#D99B26]/20 text-[#9C650C] dark:text-[#F4C95D] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold">彩虹指引卡</div>
              <div className="text-[11px] opacity-75">七脈輪能量覺察</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 opacity-50" />
        </button>

        <button
          type="button"
          onClick={() => openOracle('zhenhai')}
          className={`p-3.5 rounded-2xl border-2 text-left transition-transform active:scale-[0.99] flex items-center justify-between cursor-pointer ${
            isStarry
              ? 'bg-[#172247] border-[#F4C95D]/25 hover:bg-[#1F2D59]'
              : 'bg-[#FFFBF4] border-[#4A2511]/22 hover:bg-[#FCEAE6]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#B83A2D]/15 text-[#B83A2D] dark:bg-[#E05347]/20 dark:text-[#F28C7D] flex items-center justify-center shrink-0">
              <ScrollText className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold">東港鎮海宮靈籤</div>
              <div className="text-[11px] opacity-75">六十甲子籤詩與各項分析</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 opacity-50" />
        </button>

        <button
          type="button"
          onClick={() => openOracle('guardian')}
          className={`p-3.5 rounded-2xl border-2 text-left transition-transform active:scale-[0.99] flex items-center justify-between cursor-pointer ${
            isStarry
              ? 'bg-[#172247] border-[#F4C95D]/25 hover:bg-[#1F2D59]'
              : 'bg-[#FFFBF4] border-[#4A2511]/22 hover:bg-[#E5EFE9]'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#3D6B52]/15 text-[#28543C] dark:bg-[#86DFB2]/20 dark:text-[#86DFB2] flex items-center justify-center shrink-0">
              <Feather className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold">守護天使神諭卡</div>
              <div className="text-[11px] opacity-75 truncate">
                44張牌隨時與守護天使溝通 · 瑪麗蓮．庫隆布
              </div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 opacity-50 shrink-0" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => {
          playCuteSound(soundEnabled, 'pop');
          setActiveModal('export');
        }}
        className={`w-full py-3 px-4 rounded-2xl border-2 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
          isStarry
            ? 'bg-[#1F2D59] border-[#F4C95D]/30 text-[#F4C95D] hover:bg-[#283970]'
            : 'bg-[#F5EBD9] border-[#4A2511]/25 text-[#3B2114] hover:bg-[#EADBC3]'
        }`}
      >
        <Download className="w-4 h-4" />
        <span>匯出 .ics 行事曆 / JSON 備份還原</span>
      </button>
    </div>
  );

  return (
    <div
      className={`min-h-dvh transition-colors duration-300 ${
        isStarry ? 'paper-grain-starry text-[#FAF3E8]' : 'paper-grain-folk text-[#3B2114]'
      }`}
    >
      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header
        className={`sticky top-0 z-30 border-b-2 backdrop-blur-md ${
          isStarry
            ? 'bg-[#111936]/92 border-[#F4C95D]/20'
            : 'bg-[#FAF3E8]/92 border-[#4A2511]/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark + Desktop Icon Thumbnail */}
          <button
            type="button"
            onClick={goToToday}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-[#4A2511]/50 dark:border-[#F4C95D]/60 shadow-xs shrink-0">
              <ArtworkImage
                src={ASSET_PATHS.desktopIcon}
                alt="貓熊與花栗鼠拿著月曆圖示"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap">
              花栗鼠貓熊月曆
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                playCuteSound(soundEnabled, 'flip');
                setDesktopSideTab('memo');
              }}
              className={`whitespace-nowrap shrink-0 hover:underline cursor-pointer ${
                desktopSideTab === 'memo' ? 'underline underline-offset-4' : 'opacity-75'
              }`}
            >
              即時備忘錄
            </button>
            <button
              type="button"
              onClick={() => {
                playCuteSound(soundEnabled, 'flip');
                setDesktopSideTab('oracles');
              }}
              className={`whitespace-nowrap shrink-0 hover:underline cursor-pointer ${
                desktopSideTab === 'oracles' ? 'underline underline-offset-4' : 'opacity-75'
              }`}
            >
              心靈指引與占卜
            </button>
            <button
              type="button"
              onClick={() => {
                playCuteSound(soundEnabled, 'pop');
                setActiveModal('holidays');
              }}
              className="whitespace-nowrap shrink-0 opacity-80 hover:opacity-100 hover:underline cursor-pointer"
            >
              放假日一覽
            </button>
            <button
              type="button"
              onClick={() => {
                playCuteSound(soundEnabled, 'pop');
                setActiveModal('desktopIcon');
              }}
              className="whitespace-nowrap shrink-0 opacity-80 hover:opacity-100 hover:underline cursor-pointer"
            >
              桌面圖示
            </button>
          </nav>

          {/* Zone 3: Theme Switcher, Sound Toggle & PWA Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              title="切換梵谷向日葵跨年 / 梵谷星夜跨年水粉風格"
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isStarry
                  ? 'bg-[#1F2D59] border-[#F4C95D]/30 text-[#F4C95D] hover:bg-[#283970]'
                  : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#7A3E22] hover:bg-[#F5EBD9]'
              }`}
            >
              {isStarry ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isStarry ? '向日葵跨年' : '星夜跨年'}</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? '靜音' : '開啟音效'}
              className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                isStarry
                  ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8] hover:bg-[#283970]'
                  : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#3B2114] hover:bg-[#F5EBD9]'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <PWAInstallButton
              theme={theme}
              onOpenIconPreview={() => {
                playCuteSound(soundEnabled, 'pop');
                setActiveModal('desktopIcon');
              }}
            />
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-24 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Primary Column: Storybook Banner + Interactive Calendar */}
          <section
            className={`lg:col-span-8 space-y-4 ${
              mobileView !== 'calendar' ? 'hidden lg:block' : 'block'
            }`}
          >
            {/* Vintage Kawaii Gouache Watercolor Banner */}
            <div
              className={`relative rounded-3xl overflow-hidden border-2 shadow-sm ${
                isStarry
                  ? 'border-[#F4C95D]/35 bg-[#172247]'
                  : 'border-[#4A2511]/35 bg-[#FFFBF4]'
              }`}
            >
              <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                <ArtworkImage
                  src={isStarry ? ASSET_PATHS.folkNightBanner : ASSET_PATHS.folkDayBanner}
                  alt={
                    isStarry
                      ? '溫暖復古水粉童話風：帥氣男貓熊與可愛女生花栗鼠在梵谷星夜露台浪漫跨年看煙花'
                      : '溫暖復古水粉童話風：帥氣男貓熊與可愛女生花栗鼠在梵谷向日葵名畫世界浪漫過新年看跨年煙花'
                  }
                  className={`w-full h-full object-cover ${
                    isStarry ? 'object-[center_42%]' : 'object-[center_36%]'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B1810]/75 via-[#2B1810]/15 to-transparent" />
                <h1 className="sr-only">花栗鼠貓熊月曆</h1>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3 text-[#FAF3E8]">
                  <p className="text-xs font-medium text-[#FAF3E8]/95 min-w-0 truncate">
                    民國 {rocYear} 年行政院辦公日曆 · 農曆廿四節氣
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      playCuteSound(soundEnabled, 'pop');
                      showToast(pickRandom(ADVENTURE_QUOTES));
                    }}
                    className="px-3 py-2 rounded-xl bg-[#F4C95D] border-2 border-[#4A2511]/55 text-[#3B2114] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F7D77E] transition-colors shadow-xs"
                  >
                    跨年密報
                  </button>
                </div>
              </div>
            </div>

            {/* Calendar Card with Folk Corner Florals */}
            <div
              className={`relative rounded-3xl border-2 p-3.5 sm:p-5 shadow-sm overflow-hidden ${
                isStarry
                  ? 'bg-[#172247] border-[#F4C95D]/30'
                  : 'bg-[#FFFBF4] border-[#4A2511]/28'
              }`}
            >
              <FolkCornerFloral
                theme={theme}
                className="w-16 h-16 absolute -top-2 -right-2 opacity-70"
              />
              <FolkCornerFloral
                theme={theme}
                className="w-14 h-14 absolute -bottom-2 -left-2 rotate-180 opacity-45"
              />

              {/* Month & Year Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-current/10">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => changeMonth(-1)}
                    aria-label="上個月"
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${
                      isStarry
                        ? 'bg-[#1F2D59] border-[#F4C95D]/25 hover:bg-[#283970]'
                        : 'bg-[#F5EBD9] border-[#4A2511]/25 hover:bg-[#EADBC3]'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <select
                    aria-label="選擇年份"
                    value={currentYear}
                    onChange={(e) => {
                      playCuteSound(soundEnabled, 'flip');
                      setCurrentYear(Number(e.target.value));
                    }}
                    className={`h-11 px-2.5 rounded-xl border text-xs sm:text-sm font-bold focus:outline-none cursor-pointer tabular-nums ${
                      isStarry
                        ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8]'
                        : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#3B2114]'
                    }`}
                  >
                    <option value={2026}>115年 (2026)</option>
                    <option value={2027}>116年 (2027)</option>
                    <option value={2028}>117年 (2028)</option>
                    <option value={2029}>118年 (2029)</option>
                  </select>

                  <select
                    aria-label="選擇月份"
                    value={currentMonth}
                    onChange={(e) => {
                      playCuteSound(soundEnabled, 'flip');
                      setCurrentMonth(Number(e.target.value));
                    }}
                    className={`h-11 px-2.5 rounded-xl border text-xs sm:text-sm font-bold focus:outline-none cursor-pointer tabular-nums ${
                      isStarry
                        ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8]'
                        : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#3B2114]'
                    }`}
                  >
                    {Array.from({ length: 12 }, (_, idx) => (
                      <option key={idx} value={idx}>
                        {idx + 1}月
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => changeMonth(1)}
                    aria-label="下個月"
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${
                      isStarry
                        ? 'bg-[#1F2D59] border-[#F4C95D]/25 hover:bg-[#283970]'
                        : 'bg-[#F5EBD9] border-[#4A2511]/25 hover:bg-[#EADBC3]'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={handleCopyToday}
                    title={`複製當天：${formatCopyDateText(today.getFullYear(), today.getMonth() + 1, today.getDate())}`}
                    className={`h-11 px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isStarry
                        ? 'bg-[#1F2D59] border-[#F4C95D]/28 text-[#F4C95D] hover:bg-[#283970]'
                        : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#7A3E22] hover:bg-[#F5EBD9]'
                    }`}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>複製當天</span>
                  </button>
                  <button
                    type="button"
                    onClick={goToToday}
                    className={`h-11 px-3.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isStarry
                        ? 'bg-[#F4C95D] border-[#4A2511]/40 text-[#2B1810] hover:bg-[#F7D77E]'
                        : 'bg-[#B83A2D] border-[#4A2511]/45 text-[#FFFBF4] hover:bg-[#9E2F23]'
                    }`}
                  >
                    今天
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playCuteSound(soundEnabled, 'pop');
                      setActiveModal('holidays');
                    }}
                    className={`h-11 px-3.5 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isStarry
                        ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8] hover:bg-[#283970]'
                        : 'bg-[#F5EBD9] border-[#4A2511]/25 text-[#3B2114] hover:bg-[#EADBC3]'
                    }`}
                  >
                    放假日
                  </button>
                </div>
              </div>

              {/* Weekday Headers */}
              <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center text-xs font-bold mb-1.5">
                {WEEK_HEADERS.map((label, idx) => {
                  const isWeekend = idx === 0 || idx === 6;
                  return (
                    <div
                      key={label}
                      className={`py-1.5 rounded-lg ${
                        isWeekend
                          ? isStarry
                            ? 'text-[#F28C7D] bg-[#B83A2D]/20'
                            : 'text-[#B83A2D] bg-[#FCEAE6]'
                          : isStarry
                            ? 'text-[#D8DEC8]'
                            : 'text-[#5C3A1E]'
                      }`}
                    >
                      {label}
                    </div>
                  );
                })}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
                {calendarCells.map((cell, idx) => {
                  if (!cell) {
                    return (
                      <div
                        key={`empty-${idx}`}
                        className="min-h-[62px] sm:min-h-[82px] rounded-xl opacity-20"
                      />
                    );
                  }

                  const { day, dateKey, dayOfWeek, lunar, holiday, marks, stamps, stickers, memoCount, isToday } = cell;
                  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

                  let cellBg = isStarry
                    ? 'bg-[#1F2D59]/75 border-[#F4C95D]/14 hover:bg-[#283970]'
                    : 'bg-white border-[#4A2511]/14 hover:bg-[#F5EBD9]';

                  if (holiday.isNationalHoliday) {
                    cellBg = isStarry
                      ? 'bg-[#612124]/88 border-[#F28C7D]/72 hover:bg-[#73282B]'
                      : 'bg-[#F7D3CC] border-[#B83A2D]/72 hover:bg-[#F2C3B9]';
                  } else if (holiday.isOff) {
                    cellBg = isStarry
                      ? 'bg-[#291C2B]/68 border-[#E06D53]/26 hover:bg-[#352236]'
                      : 'bg-[#FDF5F3] border-[#B83A2D]/20 hover:bg-[#FCEAE6]';
                  } else if (holiday.badge) {
                    cellBg = isStarry
                      ? 'bg-[#D99B26]/18 border-[#F4C95D]/35 hover:bg-[#D99B26]/26'
                      : 'bg-[#FBF0D9] border-[#D99B26]/35 hover:bg-[#F7E5C0]';
                  }

                  const numberColor = holiday.isNationalHoliday
                    ? isStarry
                      ? 'text-[#FFD6CE] font-black'
                      : 'text-[#7A1910] font-black'
                    : holiday.isOff || isWeekend
                      ? isStarry
                        ? 'text-[#F28C7D]'
                        : 'text-[#B83A2D]'
                      : isStarry
                        ? 'text-[#FAF3E8]'
                        : 'text-[#3B2114]';

                  const bottomLabel = holiday.solarTerm || lunar.text;
                  const bottomColor = holiday.solarTerm
                    ? isStarry
                      ? 'text-[#86DFB2]'
                      : 'text-[#2F5D44]'
                    : holiday.isNationalHoliday
                      ? isStarry
                        ? 'text-[#FFD6CE]/90'
                        : 'text-[#7A1910]'
                      : isStarry
                        ? 'text-[#C4CEE3]'
                        : 'text-[#6E4D36]';

                  const visibleStamps = stamps.slice(0, 3);
                  const extraStampCount = stamps.length - visibleStamps.length;
                  const visibleStickers = stickers.slice(0, 3);
                  const extraStickerCount = stickers.length - visibleStickers.length;
                  const hasActiveStickerOnDay = activeStickerId ? stickers.includes(activeStickerId) : false;

                  return (
                    <button
                      key={dateKey}
                      type="button"
                      onClick={() => {
                        if (activeStickerId) {
                          handleToggleSticker(dateKey, activeStickerId);
                          return;
                        }
                        playCuteSound(soundEnabled, 'pop');
                        setSelectedDayInfo({
                          year: currentYear,
                          month: currentMonth + 1,
                          day,
                          dateKey,
                          lunar,
                          holiday,
                        });
                      }}
                      className={`min-h-[62px] sm:min-h-[82px] p-1.5 sm:p-2 rounded-xl border text-left flex flex-col justify-between transition-transform active:scale-95 cursor-pointer ${cellBg} ${
                        isToday
                          ? isStarry
                            ? 'ring-2 ring-[#F4C95D]'
                            : 'ring-2 ring-[#B83A2D]'
                          : activeStickerId && hasActiveStickerOnDay
                            ? isStarry
                              ? 'ring-1 ring-[#86DFB2]'
                              : 'ring-1 ring-[#3D6B52]'
                            : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1 w-full">
                        <span className={`text-xs sm:text-sm font-bold tabular-nums leading-none ${numberColor}`}>
                          {day}
                        </span>
                        {holiday.isNationalHoliday ? (
                          <span
                            className={`text-[9px] sm:text-[10px] font-black px-1 py-0.5 rounded truncate max-w-[68%] leading-none ${
                              isStarry
                                ? 'bg-[#E05347] text-[#FFFBF4]'
                                : 'bg-[#B83A2D] text-[#FFFBF4]'
                            }`}
                          >
                            休·{holiday.badge || '國假'}
                          </span>
                        ) : (
                          holiday.badge && (
                            <span
                              className={`text-[9px] sm:text-[10px] font-bold truncate max-w-[62%] leading-none ${
                                isStarry ? 'text-[#F4C95D]' : 'text-[#8C580A]'
                              }`}
                            >
                              {holiday.badge}
                            </span>
                          )
                        )}
                      </div>

                      {(marks.length > 0 || stamps.length > 0 || stickers.length > 0 || memoCount > 0) && (
                        <div className="flex flex-wrap items-center gap-0.5 text-[10px] leading-none my-0.5">
                          {visibleStickers.map((sid) => (
                            <StickerSvg
                              key={sid}
                              stickerId={sid}
                              className="w-6 h-[22px] sm:w-7 sm:h-6 shrink-0"
                            />
                          ))}
                          {extraStickerCount > 0 && (
                            <span className="text-[9px] font-bold opacity-80 tabular-nums">
                              +{extraStickerCount}
                            </span>
                          )}
                          {marks.includes('star') && <span title="重要日子">⭐</span>}
                          {marks.includes('cake') && <span title="生日慶祝">🎂</span>}
                          {visibleStamps.map((s) => (
                            <span key={s}>{s}</span>
                          ))}
                          {extraStampCount > 0 && (
                            <span className="text-[9px] font-bold opacity-75 tabular-nums">
                              +{extraStampCount}
                            </span>
                          )}
                          {memoCount > 0 && <span title={`${memoCount} 則備忘`}>📝</span>}
                        </div>
                      )}

                      <div className={`text-[10px] sm:text-[11px] font-medium truncate w-full text-right leading-none ${bottomColor}`}>
                        {bottomLabel}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Monthly National Holidays Quick Strip */}
              {monthNationalHolidays.length > 0 && (
                <div
                  className={`mt-3 p-2.5 rounded-2xl border text-xs flex flex-wrap items-center gap-x-2 gap-y-1 ${
                    isStarry
                      ? 'bg-[#612124]/48 border-[#F28C7D]/38 text-[#FFD6CE]'
                      : 'bg-[#FCEAE6] border-[#B83A2D]/32 text-[#7A1B12]'
                  }`}
                >
                  <span className="font-black whitespace-nowrap">
                    本月國定假（{monthNationalHolidays.length}天）：
                  </span>
                  {monthNationalHolidays.map((item, idx) => (
                    <React.Fragment key={item.dateKey}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="opacity-50">
                          ·
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          playCuteSound(soundEnabled, 'pop');
                          setSelectedDayInfo({
                            year: currentYear,
                            month: currentMonth + 1,
                            day: item.day,
                            dateKey: item.dateKey,
                            lunar: item.lunar,
                            holiday: item.holiday,
                          });
                        }}
                        className="font-bold hover:underline tabular-nums cursor-pointer"
                      >
                        {currentMonth + 1}/{item.day} {item.holiday.badge || item.holiday.name}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* Clean Unboxed Footer Metadata */}
              <div className="mt-3 pt-3 border-t border-current/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2 opacity-85">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                      isStarry ? 'bg-[#E05347] text-[#FFFBF4]' : 'bg-[#B83A2D] text-[#FFFBF4]'
                    }`}
                  >
                    國定假日
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className={isStarry ? 'text-[#F28C7D] font-bold' : 'text-[#B83A2D] font-bold'}>
                    磚紅：例假日
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className={isStarry ? 'text-[#F4C95D] font-bold' : 'text-[#8C580A] font-bold'}>
                    金黃：紀念日
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className={isStarry ? 'text-[#86DFB2] font-bold' : 'text-[#2F5D44] font-bold'}>
                    森林綠：廿四節氣
                  </span>
                </div>
                <div className="font-bold tabular-nums opacity-85">
                  國定假 {monthNationalHolidays.length} · 重要 {monthStars} · 生日 {monthCakes} · 印章 {monthStamps} · 貼紙 {monthStickers} · 備忘 {monthNotes}
                </div>
              </div>

              {/* Calendar Area Sticker Series (Daily Life / Christmas / New Year) */}
              <CalendarStickerBar
                theme={theme}
                activeStickerId={activeStickerId}
                onSelectSticker={(stickerId) => {
                  playCuteSound(soundEnabled, 'pop');
                  setActiveStickerId(stickerId);
                }}
              />
            </div>
          </section>

          {/* Right Companion Atelier Column (Always visible on lg:, tab-switched on mobile) */}
          <aside
            className={`lg:col-span-4 space-y-4 ${
              mobileView === 'calendar' ? 'hidden lg:block' : 'block'
            }`}
          >
            {/* Desktop Icon & PWA Card */}
            <div
              className={`rounded-3xl border-2 p-4 shadow-sm flex items-center gap-3.5 ${
                isStarry
                  ? 'bg-[#172247] border-[#F4C95D]/30'
                  : 'bg-[#FFFBF4] border-[#4A2511]/28'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  playCuteSound(soundEnabled, 'pop');
                  setActiveModal('desktopIcon');
                }}
                className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#4A2511]/55 dark:border-[#F4C95D]/60 shadow-sm shrink-0 cursor-pointer transition-transform hover:scale-105"
                title="檢視貓熊花栗鼠桌面圖示"
              >
                <ArtworkImage
                  src={ASSET_PATHS.desktopIcon}
                  alt="溫暖復古水粉童話風 花栗鼠和男生帥氣貓熊一起跨年看煙花桌面圖示"
                  className="w-full h-full object-cover"
                />
              </button>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-sm font-bold truncate">桌面圖示 · 跨年看煙花</h2>
                <p className="text-[11px] opacity-75 mt-0.5 leading-snug">
                  帥氣男貓熊與可愛女生花栗鼠粗咖啡色繪本描邊水粉圖示，暖金煙火與燈籠節慶光影氛圍。
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playCuteSound(soundEnabled, 'pop');
                      setActiveModal('desktopIcon');
                    }}
                    className={`text-[11px] font-bold underline underline-offset-2 cursor-pointer ${
                      isStarry ? 'text-[#F4C95D]' : 'text-[#B83A2D]'
                    }`}
                  >
                    預覽與下載圖示
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Side Switcher */}
            <div
              className={`hidden lg:grid grid-cols-2 gap-1.5 p-1 rounded-2xl border-2 ${
                isStarry
                  ? 'bg-[#172247] border-[#F4C95D]/25'
                  : 'bg-[#F5EBD9] border-[#4A2511]/22'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  playCuteSound(soundEnabled, 'flip');
                  setDesktopSideTab('memo');
                }}
                className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  desktopSideTab === 'memo'
                    ? isStarry
                      ? 'bg-[#F4C95D] text-[#2B1810]'
                      : 'bg-[#FFFBF4] text-[#3B2114] shadow-xs border border-[#4A2511]/20'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <MessageSquareText className="w-3.5 h-3.5" />
                <span>即時備忘錄</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playCuteSound(soundEnabled, 'flip');
                  setDesktopSideTab('oracles');
                }}
                className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  desktopSideTab === 'oracles'
                    ? isStarry
                      ? 'bg-[#F4C95D] text-[#2B1810]'
                      : 'bg-[#FFFBF4] text-[#3B2114] shadow-xs border border-[#4A2511]/20'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>心靈指引與匯出</span>
              </button>
            </div>

            {/* Memo Timeline Panel (Desktop memo tab or Mobile 'chat' view) */}
            {(desktopSideTab === 'memo' || mobileView === 'chat') && (
              <div
                className={`rounded-3xl border-2 p-4 shadow-sm h-[520px] max-h-[520px] min-w-0 overflow-hidden flex flex-col ${
                  mobileView === 'oracles' ? 'hidden lg:flex' : 'flex'
                } ${
                  isStarry
                    ? 'bg-[#172247] border-[#F4C95D]/30'
                    : 'bg-[#FFFBF4] border-[#4A2511]/28'
                }`}
              >
                <MemoTimeline
                  theme={theme}
                  notesMap={customNotes}
                  referenceYear={today.getFullYear()}
                  onAddMemo={handleAddGlobalMemo}
                  onUpdateMemo={handleUpdateMemo}
                  onTogglePinMemo={handleTogglePinMemo}
                  onToggleShowCheckboxMemo={handleToggleShowCheckboxMemo}
                  onToggleCompleteMemo={handleToggleCompleteMemo}
                  onOpenReminder={(dateKey, item) => {
                    playCuteSound(soundEnabled, 'pop');
                    setReminderTarget({ dateKey, item });
                  }}
                  onRecallMemo={handleRecallMemo}
                  onDeleteMemo={handleDeleteMemo}
                />
              </div>
            )}

            {/* Oracles & Export Panel (Desktop oracles tab or Mobile 'oracles' view) */}
            {(desktopSideTab === 'oracles' || mobileView === 'oracles') && (
              <div
                className={`${
                  mobileView === 'chat' ? 'hidden lg:block' : 'block'
                }`}
              >
                {oracleToolsGrid}
              </div>
            )}
          </aside>
        </div>
      </main>

      {/* Mobile Bottom Thumb-Zone Tab Bar (Strictly <= 15% mobile height) */}
      <nav
        className={`lg:hidden fixed bottom-0 inset-x-0 z-30 border-t-2 backdrop-blur-md ${
          isStarry
            ? 'bg-[#111936]/95 border-[#F4C95D]/22'
            : 'bg-[#FAF3E8]/95 border-[#4A2511]/20'
        }`}
      >
        <div className="grid grid-cols-3 h-16">
          <button
            type="button"
            onClick={() => {
              playCuteSound(soundEnabled, 'flip');
              setMobileView('calendar');
            }}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-bold cursor-pointer ${
              mobileView === 'calendar'
                ? isStarry
                  ? 'text-[#F4C95D]'
                  : 'text-[#B83A2D]'
                : 'opacity-65'
            }`}
          >
            <CalendarDays className="w-5 h-5" />
            <span>月曆總覽</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playCuteSound(soundEnabled, 'flip');
              setMobileView('chat');
            }}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-bold cursor-pointer ${
              mobileView === 'chat'
                ? isStarry
                  ? 'text-[#F4C95D]'
                  : 'text-[#B83A2D]'
                : 'opacity-65'
            }`}
          >
            <MessageSquareText className="w-5 h-5" />
            <span>即時備忘錄</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playCuteSound(soundEnabled, 'flip');
              setMobileView('oracles');
            }}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-bold cursor-pointer ${
              mobileView === 'oracles'
                ? isStarry
                  ? 'text-[#F4C95D]'
                  : 'text-[#B83A2D]'
                : 'opacity-65'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span>心靈指引</span>
          </button>
        </div>
      </nav>

      {/* Modals */}
      <DayDetailModal
        isOpen={!!selectedDayInfo}
        onClose={() => setSelectedDayInfo(null)}
        theme={theme}
        dateInfo={selectedDayInfo}
        marks={selectedDayInfo ? customEvents[selectedDayInfo.dateKey] || [] : []}
        stamps={selectedDayInfo ? customStamps[selectedDayInfo.dateKey] || [] : []}
        stickers={selectedDayInfo ? customStickers[selectedDayInfo.dateKey] || [] : []}
        memos={selectedDayInfo ? customNotes[selectedDayInfo.dateKey] || [] : []}
        onToggleMark={handleToggleMark}
        onToggleStamp={handleToggleStamp}
        onClearStamps={handleClearStamps}
        onToggleSticker={handleToggleSticker}
        onClearStickers={handleClearStickers}
        onAddMemo={handleAddMemo}
        onUpdateMemo={(dk, id, text, stickerId, showCheckbox) =>
          handleUpdateMemo(dk, id, text, undefined, stickerId, showCheckbox)
        }
        onTogglePinMemo={handleTogglePinMemo}
        onToggleShowCheckboxMemo={handleToggleShowCheckboxMemo}
        onToggleCompleteMemo={handleToggleCompleteMemo}
        onOpenReminder={(dateKey, item) => {
          playCuteSound(soundEnabled, 'pop');
          setReminderTarget({ dateKey, item });
        }}
        onRecallMemo={handleRecallMemo}
        onDeleteMemo={handleDeleteMemo}
        onClearAllMemos={handleClearAllDayMemos}
        onCopyDate={(txt) => copyTextToClipboard(txt, `已複製：${txt}`)}
      />

      <MemoReminderModal
        theme={theme}
        target={reminderTarget}
        onClose={() => setReminderTarget(null)}
        onSaveReminder={handleSaveMemoReminder}
      />

      <OracleModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        theme={theme}
        currentYear={currentYear}
        onJumpToDate={(y, m) => {
          playCuteSound(soundEnabled, 'flip');
          setCurrentYear(y);
          setCurrentMonth(m);
          setMobileView('calendar');
        }}
        rainbowCard={rainbowCard}
        onRedrawRainbow={() => {
          playCuteSound(soundEnabled, 'chime');
          setRainbowCard(pickRandom(RAINBOW_CARDS));
        }}
        zhenhaiStick={zhenhaiStick}
        onRedrawZhenhai={() => {
          playCuteSound(soundEnabled, 'chime');
          setZhenhaiStick(pickRandom(ZHENHAI_STICKS));
        }}
        onCopyZhenhai={() => {
          const text = `【東港鎮海宮靈籤 - ${zhenhaiStick.num}】\n典故：${zhenhaiStick.story}\n籤詩：${zhenhaiStick.poem}\n解說：${zhenhaiStick.explanation}\n分析：功名-${zhenhaiStick.analysis.功名} | 求財-${zhenhaiStick.analysis.求財} | 婚姻-${zhenhaiStick.analysis.婚姻} | 疾病-${zhenhaiStick.analysis.疾病}`;
          copyTextToClipboard(text, '已複製籤詩完整內容');
        }}
        guardianCard={guardianCard}
        onRedrawGuardian={() => {
          playCuteSound(soundEnabled, 'chime');
          setGuardianCard(pickRandom(GUARDIAN_ANGEL_CARDS));
        }}
        onSelectGuardian={(card) => {
          playCuteSound(soundEnabled, 'pop');
          setGuardianCard(card);
        }}
        onCopyGuardian={() => {
          const text = `【守護天使神諭卡 ${guardianCard.num}】${guardianCard.title}\n「${guardianCard.msg}」\n（作者：瑪麗蓮．庫隆布）`;
          copyTextToClipboard(text, `已複製守護天使神諭卡 ${guardianCard.num}`);
        }}
        onExportICS={handleExportICS}
        onExportJSON={handleExportJSON}
        onImportJSON={handleImportJSON}
      />

      <OfflineIndicator theme={theme} />

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className={`fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl border-2 text-xs font-bold shadow-xl whitespace-nowrap ${
            isStarry
              ? 'bg-[#F4C95D] border-[#4A2511]/45 text-[#2B1810]'
              : 'bg-[#3B2114] border-[#D99B26]/55 text-[#FAF3E8]'
          }`}
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
