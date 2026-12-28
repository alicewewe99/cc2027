import type { MemoItem } from '../types/calendar';
import { STICKER_MAP } from '../components/StickerArt';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function escapeICS(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function parseLocalDateTime(reminderAt: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(reminderAt);
  if (!match) return null;
  const [, y, mo, d, h, mi] = match;
  const dt = new Date(Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi), 0, 0);
  return Number.isNaN(dt.getTime()) ? null : dt;
}

function formatICSLocal(dt: Date): string {
  return `${dt.getFullYear()}${pad2(dt.getMonth() + 1)}${pad2(dt.getDate())}T${pad2(dt.getHours())}${pad2(
    dt.getMinutes()
  )}00`;
}

function formatICSUTC(dt: Date): string {
  return `${dt.getUTCFullYear()}${pad2(dt.getUTCMonth() + 1)}${pad2(dt.getUTCDate())}T${pad2(
    dt.getUTCHours()
  )}${pad2(dt.getUTCMinutes())}${pad2(dt.getUTCSeconds())}Z`;
}

export function formatLocalDateTimeInput(dt: Date): string {
  return `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}T${pad2(
    dt.getHours()
  )}:${pad2(dt.getMinutes())}`;
}

export function formatReminderLabel(reminderAt: string): string {
  const dt = parseLocalDateTime(reminderAt);
  if (!dt) return reminderAt;
  return `${dt.getMonth() + 1}/${dt.getDate()} ${pad2(dt.getHours())}:${pad2(dt.getMinutes())}`;
}

export function getMemoReminderTitle(item: MemoItem): string {
  const text = item.text.trim();
  if (text) {
    const firstLine = text.split(/\r?\n/)[0].trim();
    return firstLine.length > 60 ? `${firstLine.slice(0, 60)}…` : firstLine;
  }
  if (item.stickerId) {
    return `貼紙提醒：${STICKER_MAP[item.stickerId]?.label || '可愛貼紙'}`;
  }
  return '花栗鼠貓熊月曆提醒';
}

export function getDefaultReminderDateTime(dateKey?: string): string {
  const now = new Date();
  if (dateKey && /^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
    const todayKey = `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
    if (dateKey !== todayKey) {
      return `${dateKey}T09:00`;
    }
  }
  const next = new Date(now.getTime());
  next.setMinutes(0, 0, 0);
  next.setHours(next.getHours() + 1);
  return formatLocalDateTimeInput(next);
}

export function buildMemoEventBlock(
  item: MemoItem,
  reminderAt: string,
  offsetMinutes = 0
): string | null {
  const start = parseLocalDateTime(reminderAt);
  if (!start) return null;
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const title = getMemoReminderTitle(item);
  const catLabel = item.category === 'idea' ? '點子' : item.category === 'work' ? '工作' : '備忘錄';
  const descParts = [`【花栗鼠貓熊月曆 · ${catLabel}】`];
  if (item.text.trim()) descParts.push(item.text.trim());
  if (item.stickerId) {
    descParts.push(`貼紙：${STICKER_MAP[item.stickerId]?.label || item.stickerId}`);
  }
  const safeOffset = Math.max(0, Math.round(offsetMinutes));
  const trigger = safeOffset > 0 ? `-PT${safeOffset}M` : '-PT0M';

  return [
    'BEGIN:VEVENT',
    `UID:${item.id}@panda-chipmunk-calendar`,
    `DTSTAMP:${formatICSUTC(new Date())}`,
    `DTSTART:${formatICSLocal(start)}`,
    `DTEND:${formatICSLocal(end)}`,
    `SUMMARY:${escapeICS(title)}`,
    `DESCRIPTION:${escapeICS(descParts.join('\n'))}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeICS(title)}`,
    `TRIGGER:${trigger}`,
    'END:VALARM',
    'END:VEVENT',
  ].join('\r\n');
}

export function buildMemoReminderICS(
  item: MemoItem,
  reminderAt: string,
  offsetMinutes = 0
): string | null {
  const eventBlock = buildMemoEventBlock(item, reminderAt, offsetMinutes);
  if (!eventBlock) return null;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Panda Chipmunk Calendar//TW',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    eventBlock,
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function downloadMemoReminderICS(
  item: MemoItem,
  reminderAt: string,
  offsetMinutes = 0
): boolean {
  const ics = buildMemoReminderICS(item, reminderAt, offsetMinutes);
  if (!ics) return false;
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const datePart = reminderAt.slice(0, 10).replace(/-/g, '');
  link.href = url;
  link.download = `chipmunk_reminder_${datePart || 'memo'}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

export function buildGoogleCalendarReminderUrl(item: MemoItem, reminderAt: string): string | null {
  const start = parseLocalDateTime(reminderAt);
  if (!start) return null;
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  const title = getMemoReminderTitle(item);
  const catLabel = item.category === 'idea' ? '點子' : item.category === 'work' ? '工作' : '備忘錄';
  const details = [`【花栗鼠貓熊月曆 · ${catLabel}】`, item.text.trim()].filter(Boolean).join('\n');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${formatICSLocal(start)}/${formatICSLocal(end)}`,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
