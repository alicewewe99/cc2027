import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, Briefcase, Check, Lightbulb, ListFilter, Plus, Tag, CheckCircle2 } from 'lucide-react';
import type { MemoCategory, MemoItem, ThemeMode } from '../types/calendar';
import { formatDatePillLabel } from '../data/calendarData';

interface MemoTimelineProps {
  theme: ThemeMode;
  notesMap: Record<string, MemoItem[]>;
  referenceYear: number;
  onAddMemo: (text: string, category: MemoCategory) => void;
  onUpdateMemo: (dateKey: string, id: string, text: string, category?: MemoCategory) => void;
  onRecallMemo: (dateKey: string, id: string) => void;
  onDeleteMemo: (dateKey: string, id: string) => void;
}

type FilterTab = 'all' | MemoCategory;

const FILTER_TABS: { id: FilterTab; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: '全部', icon: <ListFilter className="w-3.5 h-3.5" /> },
  { id: 'work', label: '工作', icon: <Briefcase className="w-3.5 h-3.5" /> },
  { id: 'idea', label: '點子', icon: <Lightbulb className="w-3.5 h-3.5" /> },
  { id: 'todo', label: '待辦', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  { id: 'none', label: '未分類', icon: <Tag className="w-3.5 h-3.5" /> },
];

const CATEGORY_LABELS: Record<MemoCategory, string> = {
  work: '工作',
  idea: '點子',
  todo: '待辦',
  none: '未分類',
};

export const MemoTimeline: React.FC<MemoTimelineProps> = ({
  theme,
  notesMap,
  referenceYear,
  onAddMemo,
  onUpdateMemo,
  onRecallMemo,
  onDeleteMemo,
}) => {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [inputText, setInputText] = useState('');
  const [editingTarget, setEditingTarget] = useState<{ dateKey: string; id: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const sortedDates = Object.keys(notesMap).sort();

  const groupedDates = sortedDates
    .map((dateKey) => {
      const items = (notesMap[dateKey] || []).filter((item) => {
        if (filter === 'all') return true;
        return (item.category || 'none') === filter;
      });
      return { dateKey, items };
    })
    .filter((group) => group.items.length > 0);

  useEffect(() => {
    if (scrollRef.current && !editingTarget) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [notesMap, filter, editingTarget]);

  const cycleFilter = () => {
    const order: FilterTab[] = ['all', 'work', 'idea', 'todo', 'none'];
    const next = order[(order.indexOf(filter) + 1) % order.length];
    setFilter(next);
  };

  const handleSubmit = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    if (editingTarget) {
      onUpdateMemo(
        editingTarget.dateKey,
        editingTarget.id,
        trimmed,
        filter !== 'all' ? filter : undefined
      );
      setEditingTarget(null);
      setInputText('');
      return;
    }
    const targetCategory: MemoCategory = filter === 'all' ? 'idea' : filter;
    onAddMemo(trimmed, targetCategory);
    setInputText('');
  };

  const startEdit = (dateKey: string, item: MemoItem) => {
    if (item.recalled) return;
    setEditingTarget({ dateKey, id: item.id });
    setInputText(item.text);
    inputRef.current?.focus();
  };

  const isStarry = theme === 'starry';

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Category Segmented Tabs */}
      <div
        className={`flex items-center gap-1.5 overflow-x-auto pb-2.5 border-b ${
          isStarry ? 'border-[#F4C95D]/15' : 'border-[#7A3E22]/12'
        }`}
      >
        {FILTER_TABS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? isStarry
                    ? 'bg-[#F4C95D] text-[#111936]'
                    : 'bg-[#B83A2D] text-[#FFFBF4]'
                  : isStarry
                    ? 'bg-[#1D2A54] text-[#D8DEC8] hover:bg-[#253568]'
                    : 'bg-[#EFE3D0] text-[#5C3A1E] hover:bg-[#E7D6BC]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Messages Feed */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto py-3 space-y-4 min-h-0 pr-1">
        {groupedDates.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-8 px-4">
            <p className={`font-display text-sm font-bold ${isStarry ? 'text-[#F4C95D]' : 'text-[#7A3E22]'}`}>
              尚無即時備忘錄
            </p>
            <p className={`text-xs mt-1.5 leading-relaxed ${isStarry ? 'text-[#B8C4E0]' : 'text-[#6E4D36]'}`}>
              在下方輸入事項並送出，系統會自動記下日期與時間，並支援編輯與收回。
            </p>
          </div>
        ) : (
          groupedDates.map(({ dateKey, items }) => (
            <div key={dateKey} className="space-y-2.5">
              {/* Unboxed Clean Date Divider */}
              <div className="flex items-center gap-2">
                <div className={`h-px flex-1 ${isStarry ? 'bg-[#F4C95D]/15' : 'bg-[#7A3E22]/12'}`} />
                <span
                  className={`text-[11px] font-bold tracking-wide tabular-nums ${
                    isStarry ? 'text-[#F4C95D]/85' : 'text-[#7A3E22]/85'
                  }`}
                >
                  {formatDatePillLabel(dateKey, referenceYear)}
                </span>
                <div className={`h-px flex-1 ${isStarry ? 'bg-[#F4C95D]/15' : 'bg-[#7A3E22]/12'}`} />
              </div>

              {items.map((item) => {
                if (item.recalled) {
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-center gap-2 text-[11px] py-1 ${
                        isStarry ? 'text-[#9AA8CC]' : 'text-[#8C6A50]'
                      }`}
                    >
                      <span>已收回一則訊息 · {item.time}</span>
                      <button
                        type="button"
                        onClick={() => onDeleteMemo(dateKey, item.id)}
                        className="underline hover:opacity-80 cursor-pointer"
                      >
                        移除
                      </button>
                    </div>
                  );
                }

                const catLabel = CATEGORY_LABELS[item.category || 'none'];
                return (
                  <div key={item.id} className="flex flex-col items-start">
                    <div
                      className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed break-words whitespace-pre-line border ${
                        isStarry
                          ? 'bg-[#1D2A54] border-[#F4C95D]/20 text-[#F8F4EC]'
                          : item.category === 'todo'
                            ? 'bg-[#FCEAE6] border-[#B83A2D]/20 text-[#2B1810]'
                            : 'bg-[#FFFBF4] border-[#7A3E22]/15 text-[#2B1810]'
                      }`}
                    >
                      <div
                        className={`text-[10px] font-bold mb-1 flex items-center gap-1.5 ${
                          isStarry ? 'text-[#F4C95D]' : 'text-[#9E2A2B]'
                        }`}
                      >
                        <span>{catLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums opacity-80">{item.time}</span>
                        {item.edited && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="opacity-75">已編輯</span>
                          </>
                        )}
                      </div>
                      <div>{item.text}</div>
                    </div>

                    <div
                      className={`flex items-center gap-3 mt-1 ml-1 text-[11px] font-medium ${
                        isStarry ? 'text-[#A9B7D9]' : 'text-[#7A5942]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => startEdit(dateKey, item)}
                        className="hover:underline cursor-pointer"
                      >
                        編輯
                      </button>
                      <button
                        type="button"
                        onClick={() => onRecallMemo(dateKey, item.id)}
                        className="hover:underline cursor-pointer"
                      >
                        收回
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteMemo(dateKey, item.id)}
                        className="hover:text-red-500 hover:underline cursor-pointer"
                      >
                        刪除
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ))
        )}
      </div>

      {/* Editing Banner */}
      {editingTarget && (
        <div
          className={`mb-2 px-3 py-1.5 rounded-xl flex items-center justify-between text-xs font-bold ${
            isStarry ? 'bg-[#263669] text-[#F4C95D]' : 'bg-[#EFE3D0] text-[#7A3E22]'
          }`}
        >
          <span>正在編輯備忘錄...</span>
          <button
            type="button"
            onClick={() => {
              setEditingTarget(null);
              setInputText('');
            }}
            className="underline cursor-pointer"
          >
            取消
          </button>
        </div>
      )}

      {/* Input Dock */}
      <div className="pt-2 border-t border-current/10 flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={cycleFilter}
          title="切換輸入分類"
          className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
            isStarry
              ? 'bg-[#1D2A54] border-[#F4C95D]/25 text-[#F4C95D] hover:bg-[#253568]'
              : 'bg-[#FFFBF4] border-[#7A3E22]/20 text-[#7A3E22] hover:bg-[#EFE3D0]'
          }`}
        >
          <Plus className="w-4 h-4" />
        </button>

        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder={
              filter === 'all'
                ? '輸入即時備忘錄（預設歸為點子）...'
                : `輸入「${CATEGORY_LABELS[filter]}」備忘錄...`
            }
            className={`w-full h-10 px-3.5 text-xs rounded-xl border focus:outline-none ${
              isStarry
                ? 'bg-[#162044] border-[#F4C95D]/25 text-[#F8F4EC] placeholder:text-[#8E9DC4] focus:border-[#F4C95D]'
                : 'bg-[#FFFBF4] border-[#7A3E22]/20 text-[#2B1810] placeholder:text-[#9A7B63] focus:border-[#B83A2D]'
            }`}
          />
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          aria-label={editingTarget ? '儲存編輯' : '送出備忘錄'}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform active:scale-95 shrink-0 cursor-pointer ${
            isStarry
              ? 'bg-[#F4C95D] text-[#111936] hover:bg-[#F7D77E]'
              : 'bg-[#3D6B52] text-[#FFFBF4] hover:bg-[#315843]'
          }`}
        >
          {editingTarget ? <Check className="w-4 h-4" /> : <ArrowUp className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};
