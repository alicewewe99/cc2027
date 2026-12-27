import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { StickerThemeId, ThemeMode } from '../types/calendar';
import { STICKER_LIST, STICKER_THEMES, StickerSvg } from './StickerArt';

interface MemoStickerPickerProps {
  theme: ThemeMode;
  selectedStickerId: string | null;
  onSelectSticker: (stickerId: string | null) => void;
  onClose: () => void;
}

const SHORT_THEME_LABELS: Record<StickerThemeId, string> = {
  daily: '日常',
  valentine: '情人',
  christmas: '聖誕',
  newyear: '新年',
};

export const MemoStickerPicker: React.FC<MemoStickerPickerProps> = ({
  theme,
  selectedStickerId,
  onSelectSticker,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<StickerThemeId>('daily');
  const isStarry = theme === 'starry';
  const filtered = STICKER_LIST.filter((s) => s.theme === activeTab);

  return (
    <div
      className={`mb-2 rounded-2xl border-2 p-2.5 pr-2 shadow-sm shrink-0 max-h-[190px] overflow-y-auto overscroll-contain ${
        isStarry
          ? 'bg-[#121B3A] border-[#F4C95D]/30 text-[#FAF3E8]'
          : 'bg-[#FBF3E4] border-[#4A2511]/25 text-[#3B2114]'
      }`}
    >
      <div className="flex items-center justify-between gap-1 mb-2">
        <div className="flex items-center gap-1 overflow-x-auto">
          {STICKER_THEMES.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? isStarry
                      ? 'bg-[#F4C95D] border-[#F4C95D] text-[#2B1810]'
                      : 'bg-[#B83A2D] border-[#4A2511]/50 text-[#FFFBF4]'
                    : isStarry
                      ? 'bg-[#1F2D59] border-[#F4C95D]/20 text-[#E5E9F4] hover:bg-[#283970]'
                      : 'bg-[#FFFBF4] border-[#4A2511]/18 text-[#5C3A1E] hover:bg-[#F5EBD9]'
                }`}
              >
                <span className="mr-0.5">{t.badge}</span>
                <span>{SHORT_THEME_LABELS[t.id]}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="收合貼紙面板"
          className={`p-1 rounded-lg cursor-pointer shrink-0 ${
            isStarry ? 'hover:bg-[#283970]' : 'hover:bg-[#EADBC3]'
          }`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {filtered.map((sticker) => {
          const active = selectedStickerId === sticker.id;
          return (
            <button
              key={sticker.id}
              type="button"
              title={sticker.label}
              aria-label={`附加「${sticker.label}」貼紙`}
              aria-pressed={active}
              onClick={() => onSelectSticker(active ? null : sticker.id)}
              className={`p-1 rounded-xl border flex items-center justify-center transition-transform active:scale-90 cursor-pointer ${
                active
                  ? isStarry
                    ? 'bg-[#283970] border-[#F4C95D] ring-1 ring-[#F4C95D]'
                    : 'bg-[#FCEAE6] border-[#B83A2D] ring-1 ring-[#B83A2D]'
                  : isStarry
                    ? 'bg-[#1F2D59]/80 border-[#F4C95D]/15 hover:bg-[#283970]'
                    : 'bg-[#FFFBF4]/80 border-[#4A2511]/15 hover:bg-[#F5EBD9]'
              }`}
            >
              <StickerSvg stickerId={sticker.id} className="w-full h-11 sm:h-12" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
