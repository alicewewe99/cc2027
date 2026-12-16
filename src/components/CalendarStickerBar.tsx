import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sticker, X } from 'lucide-react';
import type { StickerThemeId, ThemeMode } from '../types/calendar';
import { STICKER_LIST, STICKER_MAP, STICKER_THEMES, StickerSvg } from './StickerArt';
import { FolkCornerFloral } from './FolkArtwork';

interface CalendarStickerBarProps {
  theme: ThemeMode;
  activeStickerId: string | null;
  onSelectSticker: (stickerId: string | null) => void;
}

export const CalendarStickerBar: React.FC<CalendarStickerBarProps> = ({
  theme,
  activeStickerId,
  onSelectSticker,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<StickerThemeId>('daily');
  const [expanded, setExpanded] = useState(true);
  const isStarry = theme === 'starry';

  const currentStickers = STICKER_LIST.filter((s) => s.theme === selectedTheme);
  const activeDef = activeStickerId ? STICKER_MAP[activeStickerId] : null;

  return (
    <div
      className={`relative mt-3 rounded-2xl border p-2.5 sm:p-3 transition-colors overflow-hidden ${
        isStarry
          ? 'bg-[#121B3A]/90 border-[#F4C95D]/25 text-[#F8F4EC]'
          : 'bg-[#F6EBD6]/85 border-[#B83A2D]/20 text-[#2B1810]'
      }`}
    >
      <FolkCornerFloral
        theme={theme}
        className="w-10 h-10 absolute -bottom-1.5 -right-1.5 opacity-40"
      />
      {/* Top Bar: Title + Theme Tabs + Collapse */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="inline-flex items-center gap-1 text-xs font-bold mr-1">
            <Sticker className={`w-3.5 h-3.5 ${isStarry ? 'text-[#F4C95D]' : 'text-[#B83A2D]'}`} />
            <span>貼紙系列</span>
          </span>

          <div className="flex items-center gap-1 flex-wrap">
            {STICKER_THEMES.map((t) => {
              const active = selectedTheme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedTheme(t.id);
                    if (!expanded) setExpanded(true);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? isStarry
                        ? 'bg-[#F4C95D] border-[#F4C95D] text-[#111936]'
                        : 'bg-[#B83A2D] border-[#B83A2D] text-[#FFFBF4]'
                      : isStarry
                        ? 'bg-[#1D2A54] border-[#F4C95D]/15 text-[#D8DEC8] hover:bg-[#253568]'
                        : 'bg-white border-[#7A3E22]/15 text-[#5C3A1E] hover:bg-[#EFE3D0]'
                  }`}
                >
                  <span className="mr-1">{t.badge}</span>
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          {activeDef && (
            <button
              type="button"
              onClick={() => onSelectSticker(null)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold cursor-pointer transition-colors ${
                isStarry
                  ? 'bg-[#E05347] text-[#FFFBF4] hover:bg-[#C94338]'
                  : 'bg-[#2B1810] text-[#FAF3E8] hover:bg-[#42261A]'
              }`}
            >
              <X className="w-3 h-3" />
              <span>結束貼紙</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? '收合貼紙系列' : '展開貼紙系列'}
            className={`p-1.5 rounded-xl border text-[11px] font-bold inline-flex items-center gap-0.5 cursor-pointer ${
              isStarry
                ? 'border-[#F4C95D]/20 hover:bg-[#1D2A54]'
                : 'border-[#7A3E22]/15 hover:bg-white'
            }`}
          >
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Sticker Grid */}
      {expanded && (
        <div className="mt-2.5">
          <div
            className={`grid gap-1.5 ${
              currentStickers.length === 6
                ? 'grid-cols-3 sm:grid-cols-6'
                : 'grid-cols-4 sm:grid-cols-8'
            }`}
          >
            {currentStickers.map((sticker) => {
              const isSelected = activeStickerId === sticker.id;
              return (
                <button
                  key={sticker.id}
                  type="button"
                  onClick={() => onSelectSticker(isSelected ? null : sticker.id)}
                  aria-pressed={isSelected}
                  title={`選擇「${sticker.label}」貼紙`}
                  className={`py-1.5 px-1 rounded-xl border flex flex-col items-center justify-center gap-0.5 transition-transform active:scale-95 cursor-pointer ${
                    isSelected
                      ? isStarry
                        ? 'bg-[#283B73] border-[#F4C95D] ring-2 ring-[#F4C95D]/60 scale-[1.03]'
                        : 'bg-[#FCEAE6] border-[#B83A2D] ring-2 ring-[#B83A2D]/40 scale-[1.03]'
                      : isStarry
                        ? 'bg-[#1D2A54]/85 border-[#F4C95D]/20 hover:bg-[#243466]'
                        : 'bg-[#FFF9EE] border-[#D99B26]/25 hover:bg-[#FFFDF8]'
                  }`}
                >
                  <StickerSvg stickerId={sticker.id} className="w-8 h-8 sm:w-9 sm:h-9" />
                  <span className="text-[10px] font-bold leading-tight truncate max-w-full">
                    {sticker.label}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-2 text-[11px] opacity-80 leading-snug">
            {activeDef ? (
              <span className="font-bold">
                貼紙模式開啟中：點選上方日曆任意日期即可貼上「{activeDef.label}」（再點一次可撕下）。
              </span>
            ) : (
              <span>
                點選上方任一款貼紙，即可直接點擊月曆日期貼上裝飾；或直接點選日期開啟詳情管理。
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  );
};
