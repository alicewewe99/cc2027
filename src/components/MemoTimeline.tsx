import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, Briefcase, Check, Lightbulb, ListFilter, NotebookPen, Sticker, X } from 'lucide-react';
import type { MemoCategory, MemoItem, ThemeMode } from '../types/calendar';
import { formatDatePillLabel } from '../data/calendarData';
import { MemoText } from './MemoContent';
import { MemoStickerPicker } from './MemoStickerPicker';
import { STICKER_MAP, StickerSvg } from './StickerArt';

interface MemoTimelineProps {
  theme: ThemeMode;
  notesMap: Record<string, MemoItem[]>;
  referenceYear: number;
  onAddMemo: (text: string, category: MemoCategory, stickerId?: string) => void;
  onUpdateMemo: (
    dateKey: string,
    id: string,
    text: string,
    category?: MemoCategory,
    stickerId?: string | null
  ) => void;
  onRecallMemo: (dateKey: string, id: string) => void;
  onDeleteMemo: (dateKey: string, id: string) => void;
}

type PrimaryCategory = 'idea' | 'work' | 'memo';
type FilterTab = 'all' | PrimaryCategory;

function normalizePrimaryCategory(cat?: MemoCategory): PrimaryCategory {
  if (cat === 'idea') return 'idea';
  if (cat === 'work') return 'work';
  return 'memo';
}

const FILTER_TABS: {
  id: FilterTab;
  label: string;
  icon: React.ReactNode;
  swatchFolk: string;
  swatchStarry: string;
  activeFolk: string;
  activeStarry: string;
}[] = [
  {
    id: 'all',
    label: '全部',
    icon: <ListFilter className="w-3.5 h-3.5" />,
    swatchFolk: 'bg-[#7A3E22]',
    swatchStarry: 'bg-[#F4C95D]',
    activeFolk: 'bg-[#4A2511] text-[#FFFBF4]',
    activeStarry: 'bg-[#F4C95D] text-[#2B1810]',
  },
  {
    id: 'idea',
    label: '點子',
    icon: <Lightbulb className="w-3.5 h-3.5" />,
    swatchFolk: 'bg-[#D99B26]',
    swatchStarry: 'bg-[#F4C95D]',
    activeFolk: 'bg-[#D99B26] text-[#FFFBF4]',
    activeStarry: 'bg-[#D99B26] text-[#2B1810]',
  },
  {
    id: 'work',
    label: '工作',
    icon: <Briefcase className="w-3.5 h-3.5" />,
    swatchFolk: 'bg-[#3D6B52]',
    swatchStarry: 'bg-[#86DFB2]',
    activeFolk: 'bg-[#3D6B52] text-[#FFFBF4]',
    activeStarry: 'bg-[#3D6B52] text-[#FAF3E8]',
  },
  {
    id: 'memo',
    label: '備忘錄',
    icon: <NotebookPen className="w-3.5 h-3.5" />,
    swatchFolk: 'bg-[#B83A2D]',
    swatchStarry: 'bg-[#F28C7D]',
    activeFolk: 'bg-[#B83A2D] text-[#FFFBF4]',
    activeStarry: 'bg-[#B83A2D] text-[#FAF3E8]',
  },
];

const BUBBLE_STYLES: Record<
  PrimaryCategory,
  {
    label: string;
    folkBox: string;
    folkHeader: string;
    starryBox: string;
    starryHeader: string;
  }
> = {
  idea: {
    label: '點子',
    folkBox: 'bg-[#FBF0D4] border-[#D99B26]/50 text-[#452B08]',
    folkHeader: 'text-[#9C650C]',
    starryBox: 'bg-[#3A2E16] border-[#F4C95D]/45 text-[#FDF3D7]',
    starryHeader: 'text-[#F4C95D]',
  },
  work: {
    label: '工作',
    folkBox: 'bg-[#E3EFE9] border-[#3D6B52]/45 text-[#173324]',
    folkHeader: 'text-[#28543C]',
    starryBox: 'bg-[#1B382C] border-[#86DFB2]/45 text-[#E3F5EB]',
    starryHeader: 'text-[#86DFB2]',
  },
  memo: {
    label: '備忘錄',
    folkBox: 'bg-[#FCE8E4] border-[#B83A2D]/40 text-[#4A1812]',
    folkHeader: 'text-[#A32E22]',
    starryBox: 'bg-[#3F1F24] border-[#F28C7D]/45 text-[#FFE8E3]',
    starryHeader: 'text-[#F49B88]',
  },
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
  const [composeCategory, setComposeCategory] = useState<PrimaryCategory>('idea');
  const [inputText, setInputText] = useState('');
  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(null);
  const [stickerOpen, setStickerOpen] = useState(false);
  const [editingTarget, setEditingTarget] = useState<{ dateKey: string; id: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const sortedDates = Object.keys(notesMap).sort();

  const groupedDates = sortedDates
    .map((dateKey) => {
      const items = (notesMap[dateKey] || []).filter((item) => {
        if (filter === 'all') return true;
        return normalizePrimaryCategory(item.category) === filter;
      });
      return { dateKey, items };
    })
    .filter((group) => group.items.length > 0);

  useEffect(() => {
    if (scrollRef.current && !editingTarget) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [notesMap, filter, editingTarget]);

  const handleSelectFilter = (nextFilter: FilterTab) => {
    setFilter(nextFilter);
    if (nextFilter !== 'all') {
      setComposeCategory(nextFilter);
    }
  };

  const handleSubmit = () => {
    const trimmed = inputText.trim();
    if (!trimmed && !selectedStickerId) return;
    if (editingTarget) {
      onUpdateMemo(
        editingTarget.dateKey,
        editingTarget.id,
        trimmed,
        composeCategory,
        selectedStickerId
      );
      setEditingTarget(null);
      setInputText('');
      setSelectedStickerId(null);
      setStickerOpen(false);
      return;
    }
    onAddMemo(trimmed, composeCategory, selectedStickerId || undefined);
    setInputText('');
    setSelectedStickerId(null);
    setStickerOpen(false);
  };

  const startEdit = (dateKey: string, item: MemoItem) => {
    if (item.recalled) return;
    setEditingTarget({ dateKey, id: item.id });
    setComposeCategory(normalizePrimaryCategory(item.category));
    setInputText(item.text);
    setSelectedStickerId(item.stickerId || null);
    inputRef.current?.focus();
  };

  const isStarry = theme === 'starry';

  return (
    <div className="flex flex-col h-full min-h-0 min-w-0 overflow-hidden">
      {/* Category Segmented Tabs (全部 / 點子 / 工作 / 備忘錄) */}
      <div
        className={`flex items-center gap-1.5 overflow-x-auto pb-2.5 border-b ${
          isStarry ? 'border-[#F4C95D]/20' : 'border-[#4A2511]/18'
        }`}
      >
        {FILTER_TABS.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectFilter(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? isStarry
                    ? tab.activeStarry
                    : tab.activeFolk
                  : isStarry
                    ? 'bg-[#1F2D59] text-[#E5E9F4] hover:bg-[#283970]'
                    : 'bg-[#F5EBD9] text-[#5C3A1E] hover:bg-[#EADBC3]'
              }`}
            >
              {tab.id !== 'all' && (
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    active ? 'bg-current' : isStarry ? tab.swatchStarry : tab.swatchFolk
                  }`}
                />
              )}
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
            <p className={`text-xs mt-1.5 leading-relaxed ${isStarry ? 'text-[#C4CEE3]' : 'text-[#6E4D36]'}`}>
              選擇「點子」、「工作」或「備忘錄」分類後輸入內容，會以不同色塊泡泡呈現。
            </p>
          </div>
        ) : (
          groupedDates.map(({ dateKey, items }) => (
            <div key={dateKey} className="space-y-2.5">
              {/* Unboxed Clean Date Divider */}
              <div className="flex items-center gap-2">
                <div className={`h-px flex-1 ${isStarry ? 'bg-[#F4C95D]/22' : 'bg-[#4A2511]/18'}`} />
                <span
                  className={`text-[11px] font-bold tracking-wide tabular-nums ${
                    isStarry ? 'text-[#F4C95D]' : 'text-[#7A3E22]'
                  }`}
                >
                  {formatDatePillLabel(dateKey, referenceYear)}
                </span>
                <div className={`h-px flex-1 ${isStarry ? 'bg-[#F4C95D]/22' : 'bg-[#4A2511]/18'}`} />
              </div>

              {items.map((item) => {
                if (item.recalled) {
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-center gap-2 text-[11px] py-1 ${
                        isStarry ? 'text-[#A9B7D4]' : 'text-[#7A5B44]'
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

                const primaryCat = normalizePrimaryCategory(item.category);
                const bubble = BUBBLE_STYLES[primaryCat];

                return (
                  <div key={item.id} className="flex flex-col items-start">
                    <div
                      className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed break-words whitespace-pre-line border shadow-2xs ${
                        isStarry ? bubble.starryBox : bubble.folkBox
                      }`}
                    >
                      <div
                        className={`text-[10px] font-bold mb-1 flex items-center gap-1.5 ${
                          isStarry ? bubble.starryHeader : bubble.folkHeader
                        }`}
                      >
                        <span>{bubble.label}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums opacity-85">{item.time}</span>
                        {item.edited && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="opacity-80">已編輯</span>
                          </>
                        )}
                      </div>
                      {item.stickerId && (
                        <div className={`${item.text ? 'mb-1.5' : ''} flex justify-start`}>
                          <StickerSvg
                            stickerId={item.stickerId}
                            className={item.text ? 'w-16 h-16' : 'w-20 h-20'}
                          />
                        </div>
                      )}
                      {item.text && <MemoText text={item.text} theme={theme} />}
                    </div>

                    <div
                      className={`flex items-center gap-3 mt-1 ml-1 text-[11px] font-medium ${
                        isStarry ? 'text-[#C4CEE3]' : 'text-[#6E4D36]'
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
          className={`mb-2 px-3 py-1.5 rounded-xl flex items-center justify-between text-xs font-bold shrink-0 ${
            isStarry ? 'bg-[#3A2E16] text-[#F4C95D]' : 'bg-[#FBF0D4] text-[#8C580A]'
          }`}
        >
          <span>正在編輯備忘錄...</span>
          <button
            type="button"
            onClick={() => {
              setEditingTarget(null);
              setInputText('');
              setSelectedStickerId(null);
              setStickerOpen(false);
            }}
            className="underline cursor-pointer"
          >
            取消
          </button>
        </div>
      )}

      {/* Selected Sticker Preview Chip */}
      {selectedStickerId && (
        <div
          className={`mb-2 px-2.5 py-1.5 rounded-xl border flex items-center gap-2 shrink-0 ${
            isStarry
              ? 'bg-[#1F2D59] border-[#F4C95D]/35 text-[#FAF3E8]'
              : 'bg-[#FCEAE6] border-[#B83A2D]/35 text-[#4A1812]'
          }`}
        >
          <StickerSvg stickerId={selectedStickerId} className="w-10 h-10 shrink-0" />
          <span className="text-[11px] font-bold truncate">
            已附加貼紙「{STICKER_MAP[selectedStickerId]?.label || '貼紙'}」
          </span>
          <button
            type="button"
            onClick={() => setSelectedStickerId(null)}
            aria-label="移除已附加的貼紙"
            className="ml-auto p-1 rounded-lg hover:bg-black/10 cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Collapsible Sticker Picker */}
      {stickerOpen && (
        <MemoStickerPicker
          theme={theme}
          selectedStickerId={selectedStickerId}
          onSelectSticker={setSelectedStickerId}
          onClose={() => setStickerOpen(false)}
        />
      )}

      {/* Input Dock with Category Color Selector & Sticker Button */}
      <div className="pt-2 border-t border-current/10 flex items-center gap-1.5 shrink-0">
        <select
          aria-label="選擇備忘錄泡泡分類"
          value={composeCategory}
          onChange={(e) => setComposeCategory(e.target.value as PrimaryCategory)}
          className={`h-10 px-2 rounded-xl border text-base sm:text-xs font-bold focus:outline-none cursor-pointer shrink-0 ${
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
          onClick={() => setStickerOpen((prev) => !prev)}
          aria-label="開啟貼紙選擇器"
          aria-pressed={stickerOpen}
          title="附加貼紙"
          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
            stickerOpen || selectedStickerId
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

        <div className="flex-1 relative min-w-0">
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
              selectedStickerId
                ? '可輸入說明或網址，或直接送出貼紙...'
                : `輸入「${BUBBLE_STYLES[composeCategory].label}」內容或網址...`
            }
            className={`w-full h-10 px-3 text-base sm:text-xs rounded-xl border focus:outline-none ${
              isStarry
                ? 'bg-[#121B3A] border-[#F4C95D]/28 text-[#FAF3E8] placeholder:text-[#8E9DC4] focus:border-[#F4C95D]'
                : 'bg-[#FFFBF4] border-[#4A2511]/25 text-[#3B2114] placeholder:text-[#9A7B63] focus:border-[#B83A2D]'
            }`}
          />
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          aria-label={editingTarget ? '儲存編輯' : '送出備忘錄'}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform active:scale-95 shrink-0 cursor-pointer ${
            isStarry
              ? 'bg-[#F4C95D] text-[#2B1810] hover:bg-[#F7D77E]'
              : 'bg-[#B83A2D] text-[#FFFBF4] hover:bg-[#9E2F23]'
          }`}
        >
          {editingTarget ? <Check className="w-4 h-4" /> : <ArrowUp className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};
