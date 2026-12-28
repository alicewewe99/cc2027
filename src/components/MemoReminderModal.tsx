import React, { useEffect, useMemo, useState } from 'react';
import { Bell, CalendarPlus, ExternalLink, Trash2, X } from 'lucide-react';
import type { MemoItem, ThemeMode } from '../types/calendar';
import {
  buildGoogleCalendarReminderUrl,
  downloadMemoReminderICS,
  formatLocalDateTimeInput,
  getDefaultReminderDateTime,
  getMemoReminderTitle,
} from '../utils/reminder';
import { StickerSvg } from './StickerArt';

interface MemoReminderModalProps {
  theme: ThemeMode;
  target: { dateKey: string; item: MemoItem } | null;
  onClose: () => void;
  onSaveReminder: (
    dateKey: string,
    id: string,
    reminderAt: string | null,
    offsetMinutes?: number,
    exported?: boolean
  ) => void;
}

const OFFSET_OPTIONS = [
  { value: 0, label: '準時提醒' },
  { value: 5, label: '提前 5 分鐘' },
  { value: 10, label: '提前 10 分鐘' },
  { value: 30, label: '提前 30 分鐘' },
  { value: 60, label: '提前 1 小時' },
];

export const MemoReminderModal: React.FC<MemoReminderModalProps> = ({
  theme,
  target,
  onClose,
  onSaveReminder,
}) => {
  const [datePart, setDatePart] = useState('');
  const [timePart, setTimePart] = useState('09:00');
  const [offsetMinutes, setOffsetMinutes] = useState(0);

  useEffect(() => {
    if (!target) return;
    const initial = target.item.reminderAt || getDefaultReminderDateTime(target.dateKey);
    const [d, t] = initial.split('T');
    setDatePart(d || target.dateKey);
    setTimePart((t || '09:00').slice(0, 5));
    setOffsetMinutes(target.item.reminderOffsetMinutes ?? 0);
  }, [target]);

  const combinedDateTime = datePart && timePart ? `${datePart}T${timePart}` : '';

  const googleUrl = useMemo(() => {
    if (!target || !combinedDateTime) return null;
    return buildGoogleCalendarReminderUrl(target.item, combinedDateTime);
  }, [target, combinedDateTime]);

  if (!target) return null;

  const isStarry = theme === 'starry';
  const { dateKey, item } = target;
  const hasExisting = Boolean(item.reminderAt);
  const previewTitle = getMemoReminderTitle(item);

  const applyQuickTime = (mode: 'plus1h' | 'today18' | 'tomorrow9' | 'nextMon9') => {
    const now = new Date();
    const dt = new Date(now.getTime());
    if (mode === 'plus1h') {
      dt.setHours(dt.getHours() + 1, Math.ceil(dt.getMinutes() / 5) * 5, 0, 0);
    } else if (mode === 'today18') {
      dt.setHours(18, 0, 0, 0);
      if (dt.getTime() <= now.getTime()) dt.setDate(dt.getDate() + 1);
    } else if (mode === 'tomorrow9') {
      dt.setDate(dt.getDate() + 1);
      dt.setHours(9, 0, 0, 0);
    } else {
      const day = dt.getDay();
      const diff = day === 0 ? 1 : 8 - day;
      dt.setDate(dt.getDate() + diff);
      dt.setHours(9, 0, 0, 0);
    }
    const [d, t] = formatLocalDateTimeInput(dt).split('T');
    setDatePart(d);
    setTimePart(t);
  };

  const handleDownloadAndSave = () => {
    if (!combinedDateTime) return;
    const ok = downloadMemoReminderICS(item, combinedDateTime, offsetMinutes);
    onSaveReminder(dateKey, item.id, combinedDateTime, offsetMinutes, ok);
    onClose();
  };

  const handleSaveOnly = () => {
    if (!combinedDateTime) return;
    onSaveReminder(dateKey, item.id, combinedDateTime, offsetMinutes, false);
    onClose();
  };

  const handleClear = () => {
    onSaveReminder(dateKey, item.id, null, 0, false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="設定手機內建提醒"
        className={`w-full max-w-sm rounded-3xl border-2 shadow-2xl p-5 space-y-4 ${
          isStarry
            ? 'bg-[#172247] border-[#F4C95D]/38 text-[#FAF3E8]'
            : 'bg-[#FFFBF4] border-[#4A2511]/30 text-[#3B2114]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-current/10 pb-3">
          <div className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                isStarry ? 'bg-[#F4C95D]/20 text-[#F4C95D]' : 'bg-[#FCEAE6] text-[#B83A2D]'
              }`}
            >
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold leading-tight">加入手機內建提醒</h3>
              <p className="text-[11px] opacity-70">選擇性建立行事曆通知鬧鈴</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉提醒設定"
            className="p-1.5 rounded-xl hover:bg-black/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Memo Preview */}
        <div
          className={`p-3 rounded-2xl border flex items-center gap-2.5 text-xs ${
            isStarry
              ? 'bg-[#121B3A] border-[#F4C95D]/20 text-[#E5E9F4]'
              : 'bg-[#F5EBD9]/80 border-[#4A2511]/18 text-[#4A2511]'
          }`}
        >
          {item.stickerId && (
            <StickerSvg stickerId={item.stickerId} className="w-10 h-10 shrink-0" />
          )}
          <div className="min-w-0 flex-1 font-bold break-words line-clamp-2">{previewTitle}</div>
        </div>

        {/* Quick Time Chips */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold opacity-80">快速選擇</p>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'plus1h', label: '1 小時後' },
              { id: 'today18', label: '今天 18:00' },
              { id: 'tomorrow9', label: '明天 09:00' },
              { id: 'nextMon9', label: '下週一 09:00' },
            ].map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => applyQuickTime(chip.id as 'plus1h' | 'today18' | 'tomorrow9' | 'nextMon9')}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors ${
                  isStarry
                    ? 'bg-[#1F2D59] border-[#F4C95D]/22 text-[#FAF3E8] hover:bg-[#283970]'
                    : 'bg-[#FFFBF4] border-[#4A2511]/20 text-[#5C3A1E] hover:bg-[#F5EBD9]'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date / Time Inputs */}
        <div className="grid grid-cols-2 gap-2">
          <label className="space-y-1 block">
            <span className="text-[11px] font-bold opacity-80">日期</span>
            <input
              type="date"
              value={datePart}
              onChange={(e) => setDatePart(e.target.value)}
              className={`w-full h-10 px-2.5 rounded-xl border text-base sm:text-xs font-bold focus:outline-none ${
                isStarry
                  ? 'bg-[#121B3A] border-[#F4C95D]/28 text-[#FAF3E8]'
                  : 'bg-white border-[#4A2511]/25 text-[#3B2114]'
              }`}
            />
          </label>
          <label className="space-y-1 block">
            <span className="text-[11px] font-bold opacity-80">時間</span>
            <input
              type="time"
              value={timePart}
              onChange={(e) => setTimePart(e.target.value)}
              className={`w-full h-10 px-2.5 rounded-xl border text-base sm:text-xs font-bold focus:outline-none ${
                isStarry
                  ? 'bg-[#121B3A] border-[#F4C95D]/28 text-[#FAF3E8]'
                  : 'bg-white border-[#4A2511]/25 text-[#3B2114]'
              }`}
            />
          </label>
        </div>

        {/* Alert Offset */}
        <label className="space-y-1 block">
          <span className="text-[11px] font-bold opacity-80">通知時機</span>
          <select
            value={offsetMinutes}
            onChange={(e) => setOffsetMinutes(Number(e.target.value))}
            className={`w-full h-10 px-2.5 rounded-xl border text-base sm:text-xs font-bold focus:outline-none cursor-pointer ${
              isStarry
                ? 'bg-[#121B3A] border-[#F4C95D]/28 text-[#FAF3E8]'
                : 'bg-white border-[#4A2511]/25 text-[#3B2114]'
            }`}
          >
            {OFFSET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        {/* Actions */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            disabled={!combinedDateTime}
            onClick={handleDownloadAndSave}
            className={`w-full h-11 rounded-2xl border-2 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-transform active:scale-[0.98] disabled:opacity-50 ${
              isStarry
                ? 'bg-[#F4C95D] border-[#4A2511]/35 text-[#2B1810] hover:bg-[#F7D77E]'
                : 'bg-[#B83A2D] border-[#4A2511]/40 text-[#FFFBF4] hover:bg-[#9E2F23]'
            }`}
          >
            <CalendarPlus className="w-4 h-4" />
            <span>加入手機提醒 (.ics)</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            {googleUrl && (
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onSaveReminder(dateKey, item.id, combinedDateTime, offsetMinutes, false)}
                className={`h-9 px-2.5 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition-colors ${
                  isStarry
                    ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8] hover:bg-[#283970]'
                    : 'bg-[#F5EBD9] border-[#4A2511]/22 text-[#3B2114] hover:bg-[#EADBC3]'
                }`}
              >
                <ExternalLink className="w-3 h-3" />
                <span>Google 日曆</span>
              </a>
            )}
            <button
              type="button"
              disabled={!combinedDateTime}
              onClick={handleSaveOnly}
              className={`h-9 px-2.5 rounded-xl border text-[11px] font-bold flex items-center justify-center cursor-pointer transition-colors disabled:opacity-50 ${
                isStarry
                  ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8] hover:bg-[#283970]'
                  : 'bg-[#FFFBF4] border-[#4A2511]/22 text-[#5C3A1E] hover:bg-[#F5EBD9]'
              }`}
            >
              僅記錄時間
            </button>
          </div>

          {hasExisting && (
            <button
              type="button"
              onClick={handleClear}
              className="w-full py-1.5 text-[11px] font-bold text-red-500 hover:underline inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
              <span>移除此備忘錄的提醒</span>
            </button>
          )}
        </div>

        <p className="text-[10px] opacity-65 leading-relaxed text-center">
          iPhone 下載提醒檔 (.ics) 後會直接開啟系統行事曆建立通知；Android 可使用提醒檔或 Google 日曆。
        </p>
      </div>
    </div>
  );
};
