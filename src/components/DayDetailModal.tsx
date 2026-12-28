import React, { useEffect, useRef, useState } from 'react';
import { Bell, BellRing, Cake, Check, CheckSquare, Copy, Pin, Send, Star, Sticker, Trash2, X } from 'lucide-react';
import type {
  CustomEventMark,
  HolidayInfo,
  LunarDateInfo,
  MemoCategory,
  MemoItem,
  StickerThemeId,
  ThemeMode,
} from '../types/calendar';
import { STAMP_LIST } from '../types/calendar';
import { formatCopyDateText } from '../data/calendarData';
import { formatReminderLabel } from '../utils/reminder';
import { STICKER_LIST, STICKER_MAP, STICKER_THEMES, StickerSvg } from './StickerArt';
import { MemoText } from './MemoContent';
import { MemoStickerPicker } from './MemoStickerPicker';

interface DayDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  dateInfo: {
    year: number;
    month: number;
    day: number;
    dateKey: string;
    lunar: LunarDateInfo;
    holiday: HolidayInfo;
  } | null;
  marks: CustomEventMark[];
  stamps: string[];
  stickers: string[];
  memos: MemoItem[];
  onToggleMark: (dateKey: string, mark: CustomEventMark) => void;
  onToggleStamp: (dateKey: string, stamp: string) => void;
  onClearStamps: (dateKey: string) => void;
  onToggleSticker: (dateKey: string, stickerId: string) => void;
  onClearStickers: (dateKey: string) => void;
  onAddMemo: (
    dateKey: string,
    text: string,
    category: MemoCategory,
    stickerId?: string,
    showCheckbox?: boolean
  ) => void;
  onUpdateMemo: (
    dateKey: string,
    id: string,
    text: string,
    stickerId?: string | null,
    showCheckbox?: boolean
  ) => void;
  onTogglePinMemo: (dateKey: string, id: string) => void;
  onToggleShowCheckboxMemo: (dateKey: string, id: string) => void;
  onToggleCompleteMemo: (dateKey: string, id: string) => void;
  onOpenReminder: (dateKey: string, item: MemoItem) => void;
  onRecallMemo: (dateKey: string, id: string) => void;
  onDeleteMemo: (dateKey: string, id: string) => void;
  onClearAllMemos: (dateKey: string) => void;
  onCopyDate: (text: string) => void;
}

const WEEK_NAMES = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

export const DayDetailModal: React.FC<DayDetailModalProps> = ({
  isOpen,
  onClose,
  theme,
  dateInfo,
  marks,
  stamps,
  stickers,
  memos,
  onToggleMark,
  onToggleStamp,
  onClearStamps,
  onToggleSticker,
  onClearStickers,
  onAddMemo,
  onUpdateMemo,
  onTogglePinMemo,
  onToggleShowCheckboxMemo,
  onToggleCompleteMemo,
  onOpenReminder,
  onRecallMemo,
  onDeleteMemo,
  onClearAllMemos,
  onCopyDate,
}) => {
  const [inputText, setInputText] = useState('');
  const [category, setCategory] = useState<MemoCategory>('idea');
  const [stickerTab, setStickerTab] = useState<StickerThemeId>('daily');
  const [memoStickerId, setMemoStickerId] = useState<string | null>(null);
  const [memoShowCheckbox, setMemoShowCheckbox] = useState(false);
  const [memoStickerOpen, setMemoStickerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setEditingId(null);
    setInputText('');
    setMemoStickerId(null);
    setMemoShowCheckbox(false);
    setMemoStickerOpen(false);
  }, [dateInfo?.dateKey, isOpen]);

  useEffect(() => {
    if (listRef.current && !editingId) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [memos.length, editingId]);

  if (!isOpen || !dateInfo) return null;

  const { year, month, day, dateKey, lunar, holiday } = dateInfo;
  const dayOfWeek = new Date(year, month - 1, day).getDay();
  const rocYear = year - 1911;
  const isStarry = theme === 'starry';

  const handleCopy = () => {
    const copyStr = formatCopyDateText(year, month, day);
    onCopyDate(copyStr);
  };

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed && !memoStickerId) return;
    if (editingId) {
      onUpdateMemo(dateKey, editingId, trimmed, memoStickerId, memoShowCheckbox);
      setEditingId(null);
      setInputText('');
      setMemoStickerId(null);
      setMemoShowCheckbox(false);
      setMemoStickerOpen(false);
      return;
    }
    onAddMemo(dateKey, trimmed, category, memoStickerId || undefined, memoShowCheckbox);
    setInputText('');
    setMemoStickerId(null);
    setMemoShowCheckbox(false);
    setMemoStickerOpen(false);
  };

  const hasStar = marks.includes('star');
  const hasCake = marks.includes('cake');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-md rounded-3xl border-2 shadow-2xl p-5 max-h-[90dvh] flex flex-col ${
          isStarry
            ? 'bg-[#172247] border-[#F4C95D]/35 text-[#FAF3E8]'
            : 'bg-[#FFFBF4] border-[#4A2511]/30 text-[#3B2114]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3 border-b border-current/10 shrink-0">
          <div>
            <h3 className="font-display text-lg font-bold tracking-tight">
              {year}年{month}月{day}日 · {WEEK_NAMES[dayOfWeek]}
            </h3>
            <p className={`text-xs mt-0.5 tabular-nums ${isStarry ? 'text-[#C4CEE3]' : 'text-[#6E4D36]'}`}>
              民國 {rocYear} 年 · {lunar.fullText}
              {holiday.solarTerm ? ` · 節氣 ${holiday.solarTerm}` : ''}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                isStarry
                  ? 'border-[#F4C95D]/35 text-[#F4C95D] hover:bg-[#1F2D59]'
                  : 'border-[#4A2511]/25 text-[#7A3E22] hover:bg-[#F5EBD9]'
              }`}
            >
              <Copy className="w-3.5 h-3.5" />
              <span>複製</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉視窗"
              className="p-2 rounded-xl hover:bg-black/5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="py-3.5 space-y-4 overflow-y-auto flex-1 min-h-0">
          {/* Holiday / Day Status */}
          <div
            className={`p-3 rounded-2xl border text-xs ${
              holiday.isNationalHoliday
                ? isStarry
                  ? 'bg-[#612124]/90 border-[#F28C7D]/65 text-[#FFE8E3]'
                  : 'bg-[#F7D3CC] border-[#B83A2D]/65 text-[#6E140B]'
                : holiday.isOff
                  ? isStarry
                    ? 'bg-[#B83A2D]/22 border-[#E06D53]/42 text-[#FFD9D2]'
                    : 'bg-[#FCEAE6] border-[#B83A2D]/28 text-[#8E251A]'
                  : isStarry
                    ? 'bg-[#1F2D59] border-[#F4C95D]/20 text-[#D8DEC8]'
                    : 'bg-[#F5EBD9] border-[#4A2511]/20 text-[#5C3A1E]'
            }`}
          >
            <span className="font-bold">
              {holiday.isNationalHoliday
                ? '國定假日／公告放假'
                : holiday.isOff
                  ? '週末例假日'
                  : holiday.name
                    ? '紀念日'
                    : '一般工作日'}
            </span>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            <span>{holiday.name || '平常日，適合在梵谷星夜與向日葵光影裡寫下新年計畫'}</span>
          </div>

          {/* Special Marks */}
          <div>
            <p className="text-xs font-bold mb-2">標記特殊日子</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onToggleMark(dateKey, 'star')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  hasStar
                    ? 'bg-[#D99B26] border-[#B87D14] text-[#FFFBF4]'
                    : isStarry
                      ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8] hover:bg-[#283970]'
                      : 'bg-[#FFFBF4] border-[#4A2511]/22 text-[#3B2114] hover:bg-[#FBF0D9]'
                }`}
              >
                <Star className="w-3.5 h-3.5" />
                <span>重要日子</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleMark(dateKey, 'cake')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  hasCake
                    ? 'bg-[#B83A2D] border-[#962C21] text-[#FFFBF4]'
                    : isStarry
                      ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8] hover:bg-[#283970]'
                      : 'bg-[#FFFBF4] border-[#4A2511]/22 text-[#3B2114] hover:bg-[#FCEAE6]'
                }`}
              >
                <Cake className="w-3.5 h-3.5" />
                <span>生日慶祝</span>
              </button>
            </div>
          </div>

          {/* 12-Emoji Stamp Notes */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold">印章筆記</p>
              {stamps.length > 0 && (
                <button
                  type="button"
                  onClick={() => onClearStamps(dateKey)}
                  className="text-[11px] font-bold opacity-75 hover:text-red-500 cursor-pointer"
                >
                  清除印章
                </button>
              )}
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-7 gap-1.5">
              {STAMP_LIST.map(({ emoji, label }) => {
                const active = stamps.includes(emoji);
                return (
                  <button
                    key={emoji}
                    type="button"
                    aria-label={`${label}印章`}
                    aria-pressed={active}
                    title={label}
                    onClick={() => onToggleStamp(dateKey, emoji)}
                    className={`h-11 rounded-xl border text-lg flex items-center justify-center transition-transform active:scale-90 cursor-pointer ${
                      active
                        ? isStarry
                          ? 'bg-[#F4C95D]/25 border-[#F4C95D] ring-1 ring-[#F4C95D]'
                          : 'bg-[#FCEAE6] border-[#B83A2D] ring-1 ring-[#B83A2D]'
                        : isStarry
                          ? 'bg-[#1F2D59] border-[#F4C95D]/18 hover:bg-[#283970]'
                          : 'bg-[#FFFBF4] border-[#4A2511]/18 hover:bg-[#F5EBD9]'
                    }`}
                  >
                    <span>{emoji}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Theme Sticker Series */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold">貼紙系列</p>
              {stickers.length > 0 && (
                <button
                  type="button"
                  onClick={() => onClearStickers(dateKey)}
                  className="text-[11px] font-bold opacity-75 hover:text-red-500 cursor-pointer"
                >
                  清除貼紙
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 mb-2 flex-wrap">
              {STICKER_THEMES.map((t) => {
                const active = stickerTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setStickerTab(t.id)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${
                      active
                        ? isStarry
                          ? 'bg-[#F4C95D] border-[#F4C95D] text-[#2B1810]'
                          : 'bg-[#B83A2D] border-[#4A2511]/50 text-[#FFFBF4]'
                        : isStarry
                          ? 'bg-[#1F2D59] border-[#F4C95D]/20 text-[#E5E9F4]'
                          : 'bg-[#FFFBF4] border-[#4A2511]/20 text-[#5C3A1E]'
                    }`}
                  >
                    <span className="mr-1">{t.badge}</span>
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {(() => {
              const filteredStickers = STICKER_LIST.filter((s) => s.theme === stickerTab);
              return (
                <div className={`grid gap-1.5 max-h-44 overflow-y-auto overscroll-contain pr-1 ${filteredStickers.length === 6 ? 'grid-cols-3' : 'grid-cols-4'}`}>
                  {filteredStickers.map((sticker) => {
                const active = stickers.includes(sticker.id);
                return (
                  <button
                    key={sticker.id}
                    type="button"
                    aria-label={`${sticker.label}貼紙`}
                    aria-pressed={active}
                    onClick={() => onToggleSticker(dateKey, sticker.id)}
                    className={`p-1 rounded-xl border flex items-center justify-center transition-transform active:scale-90 cursor-pointer ${
                      active
                        ? isStarry
                          ? 'bg-[#F4C95D]/25 border-[#F4C95D] ring-1 ring-[#F4C95D]'
                          : 'bg-[#FCEAE6] border-[#B83A2D] ring-1 ring-[#B83A2D]'
                        : isStarry
                          ? 'bg-[#1F2D59] border-[#F4C95D]/18 hover:bg-[#283970]'
                          : 'bg-[#FFFBF4]/75 border-[#4A2511]/18 hover:bg-[#F5EBD9]'
                    }`}
                  >
                    <StickerSvg stickerId={sticker.id} className="w-full h-12 sm:h-14" />
                  </button>
                );
                  })}
                </div>
              );
            })()}
          </div>

          {/* Daily Chat Memos */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold">當日即時備忘錄</span>
              {memos.length > 0 && (
                <button
                  type="button"
                  onClick={() => onClearAllMemos(dateKey)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold opacity-75 hover:text-red-500 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>清空全部</span>
                </button>
              )}
            </div>

            <div
              ref={listRef}
              className={`rounded-2xl border p-3 h-44 overflow-y-auto space-y-2.5 flex flex-col ${
                isStarry
                  ? 'bg-[#121B3A] border-[#F4C95D]/20'
                  : 'bg-[#F5EBD9]/78 border-[#4A2511]/18'
              }`}
            >
              {memos.length === 0 ? (
                <div className="m-auto text-center text-xs opacity-65 py-6">
                  還沒有任何即時備忘，在下方輸入並送出吧。
                </div>
              ) : (
                [...memos]
                  .sort((a, b) => {
                    const ap = !a.recalled && a.pinned ? 1 : 0;
                    const bp = !b.recalled && b.pinned ? 1 : 0;
                    return bp - ap;
                  })
                  .map((item) => {
                  if (item.recalled) {
                    return (
                      <div key={item.id} className="flex items-center justify-center gap-2 text-[11px] opacity-70">
                        <span>已收回一則訊息 · {item.time}</span>
                        <button
                          type="button"
                          onClick={() => onDeleteMemo(dateKey, item.id)}
                          className="underline cursor-pointer"
                        >
                          移除
                        </button>
                      </div>
                    );
                  }
                  const cat = item.category === 'idea' ? 'idea' : item.category === 'work' ? 'work' : 'memo';
                  const catLabel = cat === 'idea' ? '點子' : cat === 'work' ? '工作' : '備忘錄';
                  const hasCheckbox = Boolean(item.showCheckbox || item.completed);
                  const done = hasCheckbox && !!item.completed;
                  const pinned = !!item.pinned;
                  const bubbleClass = isStarry
                    ? cat === 'idea'
                      ? 'bg-[#3A2E16] border-[#F4C95D]/45 text-[#FDF3D7]'
                      : cat === 'work'
                        ? 'bg-[#1B382C] border-[#86DFB2]/45 text-[#E3F5EB]'
                        : 'bg-[#3F1F24] border-[#F28C7D]/45 text-[#FFE8E3]'
                    : cat === 'idea'
                      ? 'bg-[#FBF0D4] border-[#D99B26]/50 text-[#452B08]'
                      : cat === 'work'
                        ? 'bg-[#E3EFE9] border-[#3D6B52]/45 text-[#173324]'
                        : 'bg-[#FCE8E4] border-[#B83A2D]/40 text-[#4A1812]';
                  const catTitleClass = isStarry
                    ? cat === 'idea'
                      ? 'text-[#F4C95D]'
                      : cat === 'work'
                        ? 'text-[#86DFB2]'
                        : 'text-[#F49B88]'
                    : cat === 'idea'
                      ? 'text-[#9C650C]'
                      : cat === 'work'
                        ? 'text-[#28543C]'
                        : 'text-[#A32E22]';

                  return (
                    <div key={item.id} className="flex flex-col items-end">
                      <div
                        className={`max-w-[92%] rounded-2xl px-3 py-2 text-xs leading-snug break-words flex items-start gap-2 ${bubbleClass} ${
                          pinned
                            ? isStarry
                              ? 'border-2 border-[#F4C95D]/70'
                              : 'border-2 border-[#D99B26]/75'
                            : 'border'
                        }`}
                      >
                        {hasCheckbox && (
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={done}
                            aria-label={done ? '取消完成' : '標記完成'}
                            onClick={() => onToggleCompleteMemo(dateKey, item.id)}
                            className={`mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                              done
                                ? isStarry
                                  ? 'bg-[#4E9A74] border-[#86DFB2] text-[#FFFBF4]'
                                  : 'bg-[#3D6B52] border-[#2C503C] text-[#FFFBF4]'
                                : isStarry
                                  ? 'bg-[#121B3A]/70 border-[#F4C95D]/50 hover:border-[#F4C95D]'
                                  : 'bg-[#FFFBF4]/85 border-[#7A3E22]/45 hover:border-[#3D6B52]'
                            }`}
                          >
                            {done && <Check className="w-3 h-3 stroke-[3]" />}
                          </button>
                        )}

                        <div className="flex-1 min-w-0">
                          <div className={`text-[10px] font-bold mb-0.5 flex items-center gap-1 flex-wrap ${catTitleClass}`}>
                            {pinned && <Pin className="w-2.5 h-2.5 fill-current shrink-0" />}
                            <span>{catLabel}</span>
                            {pinned && <span>· 置頂</span>}
                            {done && (
                              <span className={isStarry ? 'text-[#86DFB2]' : 'text-[#28543C]'}>· 已完成</span>
                            )}
                            {item.reminderAt && (
                              <span
                                className={`inline-flex items-center gap-0.5 tabular-nums ${
                                  isStarry ? 'text-[#F4C95D]' : 'text-[#B83A2D]'
                                }`}
                              >
                                <span>·</span>
                                <BellRing className="w-2.5 h-2.5 shrink-0" />
                                <span>{formatReminderLabel(item.reminderAt)}</span>
                              </span>
                            )}
                          </div>
                          {item.stickerId && (
                            <div className={`${item.text ? 'mb-1' : ''} flex justify-end ${done ? 'opacity-65' : ''}`}>
                              <StickerSvg
                                stickerId={item.stickerId}
                                className={item.text ? 'w-14 h-14' : 'w-18 h-18'}
                              />
                            </div>
                          )}
                          {item.text && (
                            <MemoText
                              text={item.text}
                              theme={theme}
                              className={done ? 'line-through opacity-55' : ''}
                            />
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-x-2 gap-y-0.5 mt-1 text-[10px] opacity-75 tabular-nums">
                        {item.edited && <span>已編輯</span>}
                        <span>{item.time}</span>
                        <button
                          type="button"
                          onClick={() => onTogglePinMemo(dateKey, item.id)}
                          className={`font-bold inline-flex items-center gap-0.5 hover:underline cursor-pointer ${
                            pinned ? (isStarry ? 'text-[#F4C95D]' : 'text-[#9C650C]') : ''
                          }`}
                        >
                          <Pin className={`w-2.5 h-2.5 ${pinned ? 'fill-current' : ''}`} />
                          <span>{pinned ? '取消置頂' : '置頂'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleShowCheckboxMemo(dateKey, item.id)}
                          className={`font-bold inline-flex items-center gap-0.5 hover:underline cursor-pointer ${
                            hasCheckbox ? (isStarry ? 'text-[#86DFB2]' : 'text-[#28543C]') : ''
                          }`}
                        >
                          <CheckSquare className="w-2.5 h-2.5" />
                          <span>{hasCheckbox ? '移除框框' : '加框框'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenReminder(dateKey, item)}
                          className={`font-bold inline-flex items-center gap-0.5 hover:underline cursor-pointer ${
                            item.reminderAt ? (isStarry ? 'text-[#F4C95D]' : 'text-[#B83A2D]') : ''
                          }`}
                        >
                          {item.reminderAt ? (
                            <BellRing className="w-2.5 h-2.5" />
                          ) : (
                            <Bell className="w-2.5 h-2.5" />
                          )}
                          <span>{item.reminderAt ? '改提醒' : '提醒'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(item.id);
                            setInputText(item.text);
                            setMemoStickerId(item.stickerId || null);
                            setMemoShowCheckbox(hasCheckbox);
                          }}
                          className="font-bold hover:underline cursor-pointer"
                        >
                          編輯
                        </button>
                        <button
                          type="button"
                          onClick={() => onRecallMemo(dateKey, item.id)}
                          className="font-bold hover:underline cursor-pointer"
                        >
                          收回
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteMemo(dateKey, item.id)}
                          className="font-bold hover:text-red-500 hover:underline cursor-pointer"
                        >
                          刪除
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {editingId && (
              <div className={`mt-2 px-3 py-1.5 rounded-xl flex items-center justify-between text-xs font-bold ${
                isStarry ? 'bg-[#3A2E16] text-[#F4C95D]' : 'bg-[#FBF0D4] text-[#8C580A]'
              }`}>
                <span>正在編輯訊息...</span>
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setInputText('');
                    setMemoStickerId(null);
                    setMemoShowCheckbox(false);
                    setMemoStickerOpen(false);
                  }}
                  className="underline cursor-pointer"
                >
                  取消
                </button>
              </div>
            )}

            {memoStickerId && (
              <div
                className={`mt-2 px-2.5 py-1.5 rounded-xl border flex items-center gap-2 ${
                  isStarry
                    ? 'bg-[#1F2D59] border-[#F4C95D]/35 text-[#FAF3E8]'
                    : 'bg-[#FCEAE6] border-[#B83A2D]/35 text-[#4A1812]'
                }`}
              >
                <StickerSvg stickerId={memoStickerId} className="w-9 h-9 shrink-0" />
                <span className="text-[11px] font-bold truncate">
                  已附加貼紙「{STICKER_MAP[memoStickerId]?.label || '貼紙'}」
                </span>
                <button
                  type="button"
                  onClick={() => setMemoStickerId(null)}
                  aria-label="移除已附加的貼紙"
                  className="ml-auto p-1 rounded-lg hover:bg-black/10 cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {memoStickerOpen && (
              <div className="mt-2">
                <MemoStickerPicker
                  theme={theme}
                  selectedStickerId={memoStickerId}
                  onSelectSticker={setMemoStickerId}
                  onClose={() => setMemoStickerOpen(false)}
                />
              </div>
            )}

            <div className="mt-2.5 flex items-center gap-1 sm:gap-1.5">
              <select
                aria-label="備忘錄分類"
                value={category}
                onChange={(e) => setCategory(e.target.value as MemoCategory)}
                className={`h-10 px-1.5 sm:px-2 rounded-xl border text-base sm:text-xs font-bold focus:outline-none cursor-pointer shrink-0 ${
                  isStarry
                    ? 'bg-[#1F2D59] border-[#F4C95D]/28 text-[#FAF3E8]'
                    : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#3B2114]'
                }`}
              >
                <option value="idea">點子</option>
                <option value="work">工作</option>
                <option value="memo">備忘錄</option>
              </select>

              <button
                type="button"
                onClick={() => setMemoStickerOpen((prev) => !prev)}
                aria-label="開啟備忘錄貼紙選擇器"
                aria-pressed={memoStickerOpen}
                title="附加貼紙"
                className={`w-9 sm:w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                  memoStickerOpen || memoStickerId
                    ? isStarry
                      ? 'bg-[#F4C95D]/25 border-[#F4C95D] text-[#F4C95D]'
                      : 'bg-[#FCEAE6] border-[#B83A2D] text-[#B83A2D]'
                    : isStarry
                      ? 'bg-[#1F2D59] border-[#F4C95D]/28 text-[#FAF3E8] hover:bg-[#283970]'
                      : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#7A3E22] hover:bg-[#FBF0D9]'
                }`}
              >
                <Sticker className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setMemoShowCheckbox((prev) => !prev)}
                aria-label="附加完成勾勾框"
                aria-pressed={memoShowCheckbox}
                title={memoShowCheckbox ? '將顯示勾勾框框（點擊取消）' : '為這則備忘錄加上勾勾框框'}
                className={`w-9 sm:w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                  memoShowCheckbox
                    ? isStarry
                      ? 'bg-[#4E9A74]/30 border-[#86DFB2] text-[#86DFB2]'
                      : 'bg-[#E3EFE9] border-[#3D6B52] text-[#28543C]'
                    : isStarry
                      ? 'bg-[#1F2D59] border-[#F4C95D]/28 text-[#FAF3E8] hover:bg-[#283970]'
                      : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#7A3E22] hover:bg-[#FBF0D9]'
                }`}
              >
                <CheckSquare className="w-4 h-4" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={memoStickerId ? '可輸入說明或網址，或直接送出...' : '輸入備忘事項或網址...'}
                className={`flex-1 min-w-0 h-10 px-3 rounded-xl border text-base sm:text-xs focus:outline-none ${
                  isStarry
                    ? 'bg-[#121B3A] border-[#F4C95D]/28 text-[#FAF3E8] placeholder:text-[#8E9DC4]'
                    : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#3B2114] placeholder:text-[#9A7B63]'
                }`}
              />

              <button
                type="button"
                onClick={handleSend}
                aria-label="送出"
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95 ${
                  isStarry
                    ? 'bg-[#F4C95D] text-[#2B1810] hover:bg-[#F7D77E]'
                    : 'bg-[#B83A2D] text-[#FFFBF4] hover:bg-[#9E2F23]'
                }`}
              >
                {editingId ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
