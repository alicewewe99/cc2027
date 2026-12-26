import React, { useState } from 'react';
import { Copy, Download, Upload, X, CalendarPlus, Smartphone, List } from 'lucide-react';
import type {
  GuardianAngelCard,
  RainbowCard,
  ThemeMode,
  ZhenhaiStick,
} from '../types/calendar';
import { TAIWAN_HOLIDAYS } from '../data/calendarData';
import { GUARDIAN_ANGEL_CARDS } from '../data/oracleData';
import { ASSET_PATHS, ArtworkImage } from './FolkArtwork';
import { usePWAInstall } from '../hooks/usePWAInstall';

export type ActiveModalType =
  | null
  | 'holidays'
  | 'rainbow'
  | 'zhenhai'
  | 'guardian'
  | 'export'
  | 'desktopIcon';

interface OracleModalsProps {
  activeModal: ActiveModalType;
  onClose: () => void;
  theme: ThemeMode;
  currentYear: number;
  onJumpToDate: (year: number, month: number) => void;
  rainbowCard: RainbowCard;
  onRedrawRainbow: () => void;
  zhenhaiStick: ZhenhaiStick;
  onRedrawZhenhai: () => void;
  onCopyZhenhai: () => void;
  guardianCard: GuardianAngelCard;
  onRedrawGuardian: () => void;
  onSelectGuardian: (card: GuardianAngelCard) => void;
  onCopyGuardian: () => void;
  onExportICS: () => void;
  onExportJSON: () => void;
  onImportJSON: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const OracleModals: React.FC<OracleModalsProps> = ({
  activeModal,
  onClose,
  theme,
  currentYear,
  onJumpToDate,
  rainbowCard,
  onRedrawRainbow,
  zhenhaiStick,
  onRedrawZhenhai,
  onCopyZhenhai,
  guardianCard,
  onRedrawGuardian,
  onSelectGuardian,
  onCopyGuardian,
  onExportICS,
  onExportJSON,
  onImportJSON,
}) => {
  const { isInstallable, isIOS, install } = usePWAInstall();
  const [showAllGuardian, setShowAllGuardian] = useState(false);

  if (!activeModal) return null;
  const isStarry = theme === 'starry';
  const rocYear = currentYear - 1911;

  const modalBoxClass = `w-full max-w-md rounded-3xl border-2 shadow-2xl p-5 max-h-[88dvh] flex flex-col ${
    isStarry
      ? 'bg-[#172247] border-[#F4C95D]/35 text-[#FAF3E8]'
      : 'bg-[#FFFBF4] border-[#4A2511]/30 text-[#3B2114]'
  }`;

  const yearHolidays = Object.entries(TAIWAN_HOLIDAYS)
    .filter(([k]) => k.startsWith(String(currentYear)))
    .sort(([a], [b]) => a.localeCompare(b));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div className={modalBoxClass} onClick={(e) => e.stopPropagation()}>
        {activeModal === 'holidays' && (
          <>
            <div className="flex items-center justify-between pb-3 border-b border-current/10 shrink-0">
              <h3 className="font-display text-base font-bold">
                民國 {rocYear} 年 ({currentYear}) 國定放假日
              </h3>
              <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-black/5 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="py-3 overflow-y-auto space-y-2 flex-1 min-h-0">
              {yearHolidays.map(([dateKey, h]) => (
                <button
                  key={dateKey}
                  type="button"
                  onClick={() => {
                    const [y, m] = dateKey.split('-').map(Number);
                    onJumpToDate(y, m - 1);
                    onClose();
                  }}
                  className={`w-full text-left p-3 rounded-2xl border flex items-center justify-between transition-colors cursor-pointer ${
                    isStarry
                      ? 'bg-[#1F2D59] border-[#F4C95D]/18 hover:bg-[#283970]'
                      : 'bg-[#F5EBD9]/75 border-[#4A2511]/20 hover:bg-[#EFE3D0]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold tabular-nums">{dateKey}</div>
                    <div className="text-xs opacity-80 mt-0.5">{h.name}</div>
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      isStarry ? 'text-[#F4C95D]' : 'text-[#B83A2D]'
                    }`}
                  >
                    {h.badge || '放假'}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {activeModal === 'rainbow' && (
          <>
            <div className="flex items-center justify-between pb-3 border-b border-current/10">
              <h3 className="font-display text-base font-bold">七脈輪彩虹指引卡</h3>
              <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-black/5 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div
              className="my-4 p-6 rounded-2xl text-white shadow-lg text-center"
              style={{ backgroundColor: rainbowCard.accentHex }}
            >
              <div className="text-xs font-bold tracking-wider opacity-90">{rainbowCard.chakra}</div>
              <div className="font-display text-lg font-bold leading-relaxed my-3">
                「{rainbowCard.text}」
              </div>
              <div className="text-xs opacity-90">{rainbowCard.desc}</div>
            </div>
            <button
              type="button"
              onClick={onRedrawRainbow}
              className={`w-full py-3 rounded-xl text-xs font-bold cursor-pointer transition-transform active:scale-95 ${
                isStarry ? 'bg-[#F4C95D] text-[#2B1810] hover:bg-[#F7D77E]' : 'bg-[#B83A2D] text-[#FFFBF4] hover:bg-[#9E2F23]'
              }`}
            >
              再抽一張彩虹卡
            </button>
          </>
        )}

        {activeModal === 'zhenhai' && (
          <>
            <div className="flex items-center justify-between pb-3 border-b border-current/10 shrink-0">
              <h3 className="font-display text-base font-bold">東港鎮海宮六十甲子靈籤</h3>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onCopyZhenhai}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    isStarry
                      ? 'border-[#F4C95D]/35 text-[#F4C95D] hover:bg-[#1F2D59]'
                      : 'border-[#B83A2D]/35 text-[#B83A2D] hover:bg-[#FCEAE6]'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>複製籤詩</span>
                </button>
                <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-black/5 cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="my-3 overflow-y-auto space-y-3 flex-1 min-h-0 text-xs">
              <div
                className={`p-3.5 rounded-2xl border ${
                  isStarry
                    ? 'bg-[#612124]/55 border-[#F28C7D]/35 text-[#FFE8E3]'
                    : 'bg-[#FCEAE6] border-[#B83A2D]/30 text-[#6E140B]'
                }`}
              >
                <div className="font-display text-base font-bold">{zhenhaiStick.num}</div>
                <div className="opacity-85 mt-0.5">典故：{zhenhaiStick.story}</div>
              </div>
              <div
                className={`p-4 rounded-2xl border font-bold leading-relaxed text-sm ${
                  isStarry
                    ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#F4C95D]'
                    : 'bg-[#F5EBD9] border-[#4A2511]/25 text-[#7A3E22]'
                }`}
              >
                {zhenhaiStick.poem}
              </div>
              <div className="p-3.5 rounded-2xl border border-current/10 leading-relaxed">
                <div className="font-bold mb-1">籤詩解說</div>
                <p className="opacity-85">{zhenhaiStick.explanation}</p>
              </div>
              <div className="p-3.5 rounded-2xl border border-current/10 grid grid-cols-2 gap-2">
                <div>功名：{zhenhaiStick.analysis.功名}</div>
                <div>求財：{zhenhaiStick.analysis.求財}</div>
                <div>婚姻：{zhenhaiStick.analysis.婚姻}</div>
                <div>疾病：{zhenhaiStick.analysis.疾病}</div>
                <div>家運：{zhenhaiStick.analysis.家運}</div>
                <div>遠行：{zhenhaiStick.analysis.遠行}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={onRedrawZhenhai}
              className={`w-full py-3 rounded-xl text-xs font-bold cursor-pointer transition-transform active:scale-95 shrink-0 ${
                isStarry ? 'bg-[#F4C95D] text-[#2B1810] hover:bg-[#F7D77E]' : 'bg-[#B83A2D] text-[#FFFBF4] hover:bg-[#9E2F23]'
              }`}
            >
              誠心再求一籤
            </button>
          </>
        )}

        {activeModal === 'guardian' && (
          <>
            <div className="flex items-start justify-between pb-3 border-b border-current/10 shrink-0 gap-2">
              <div>
                <h3 className="font-display text-base font-bold">守護天使神諭卡</h3>
                <p className="text-[11px] opacity-75 mt-0.5">
                  44張牌隨時與守護天使溝通，給你當下最需要的指引 · 作者：瑪麗蓮．庫隆布
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowAllGuardian((prev) => !prev)}
                  title="瀏覽全部 44 張牌"
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    isStarry
                      ? 'border-[#F4C95D]/35 text-[#F4C95D] hover:bg-[#1F2D59]'
                      : 'border-[#4A2511]/25 text-[#7A3E22] hover:bg-[#EFE3D0]'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>{showAllGuardian ? '回抽牌' : '44張總覽'}</span>
                </button>
                <button
                  type="button"
                  onClick={onCopyGuardian}
                  title="複製牌卡指引"
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    isStarry
                      ? 'border-[#F4C95D]/35 text-[#F4C95D] hover:bg-[#1F2D59]'
                      : 'border-[#B83A2D]/30 text-[#B83A2D] hover:bg-[#FCEAE6]'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAllGuardian(false);
                    onClose();
                  }}
                  aria-label="關閉視窗"
                  className="p-2 rounded-xl hover:bg-black/5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {showAllGuardian ? (
              <div className="my-3 overflow-y-auto space-y-1.5 flex-1 min-h-0 pr-1">
                {GUARDIAN_ANGEL_CARDS.map((card) => {
                  const isCurrent = card.num === guardianCard.num;
                  return (
                    <button
                      key={card.num}
                      type="button"
                      onClick={() => {
                        onSelectGuardian(card);
                        setShowAllGuardian(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-2xl border text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isCurrent
                          ? isStarry
                            ? 'bg-[#283970] border-[#F4C95D] text-[#FAF3E8]'
                            : 'bg-[#FCEAE6] border-[#B83A2D] text-[#3B2114]'
                          : isStarry
                            ? 'bg-[#1F2D59] border-[#F4C95D]/18 hover:bg-[#283970]'
                            : 'bg-[#F5EBD9]/75 border-[#4A2511]/18 hover:bg-[#EFE3D0]'
                      }`}
                    >
                      <span className="font-bold">
                        <span className="tabular-nums opacity-70 mr-2">{card.num}</span>
                        {card.title}
                      </span>
                      {isCurrent && (
                        <span className={`text-[10px] font-bold ${isStarry ? 'text-[#F4C95D]' : 'text-[#B83A2D]'}`}>
                          目前抽中
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <>
                <div
                  className={`my-4 p-6 rounded-2xl border-2 text-center shadow-sm ${
                    isStarry
                      ? 'bg-gradient-to-b from-[#1F2D59] to-[#121B3A] border-[#F4C95D]/35'
                      : 'bg-gradient-to-b from-[#FFFDF8] via-[#FAF3E8] to-[#F5EBD9] border-[#D99B26]/45'
                  }`}
                >
                  <div
                    className={`inline-block px-2.5 py-0.5 rounded-lg text-[11px] font-bold tracking-widest tabular-nums mb-2 ${
                      isStarry
                        ? 'bg-[#F4C95D]/20 text-[#F4C95D]'
                        : 'bg-[#D99B26]/22 text-[#8C580A]'
                    }`}
                  >
                    CARD {guardianCard.num} / 44
                  </div>
                  <div className="font-display text-xl font-bold mb-3">{guardianCard.title}</div>
                  <p className="text-xs leading-relaxed opacity-90">「{guardianCard.msg}」</p>
                  <div className="text-[11px] opacity-65 mt-4">守護天使神諭卡 · 瑪麗蓮．庫隆布</div>
                </div>
                <button
                  type="button"
                  onClick={onRedrawGuardian}
                  className={`w-full py-3 rounded-xl text-xs font-bold cursor-pointer transition-transform active:scale-95 shrink-0 ${
                    isStarry ? 'bg-[#86DFB2] text-[#173324] hover:bg-[#9BE6C0]' : 'bg-[#3D6B52] text-[#FFFBF4] hover:bg-[#2F5540]'
                  }`}
                >
                  再抽一張守護天使指引
                </button>
              </>
            )}
          </>
        )}

        {activeModal === 'export' && (
          <>
            <div className="flex items-center justify-between pb-3 border-b border-current/10">
              <h3 className="font-display text-base font-bold">匯出與備份日曆資料</h3>
              <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-black/5 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs opacity-80 leading-relaxed mt-3">
              匯出國定假日與備忘至系統行事曆（.ics），或下載 JSON 備份檔案跨裝置還原。
            </p>
            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={onExportICS}
                className={`w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer ${
                  isStarry ? 'bg-[#F4C95D] text-[#2B1810] hover:bg-[#F7D77E]' : 'bg-[#B83A2D] text-[#FFFBF4] hover:bg-[#9E2F23]'
                }`}
              >
                <CalendarPlus className="w-4 h-4" />
                <span>下載 .ics 行事曆檔</span>
              </button>
              <button
                type="button"
                onClick={onExportJSON}
                className={`w-full py-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 cursor-pointer ${
                  isStarry
                    ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8] hover:bg-[#283970]'
                    : 'bg-[#F5EBD9] border-[#4A2511]/22 text-[#3B2114] hover:bg-[#EADBC3]'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>匯出備份 JSON 檔</span>
              </button>
              <label
                className={`w-full py-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 cursor-pointer ${
                  isStarry
                    ? 'bg-[#1B382C] border-[#86DFB2]/40 text-[#86DFB2] hover:bg-[#224738]'
                    : 'bg-[#E5EFE9] border-[#3D6B52]/32 text-[#244734] hover:bg-[#D5E6DC]'
                }`}
              >
                <Upload className="w-4 h-4" />
                <span>匯入還原 JSON 檔</span>
                <input type="file" accept=".json" onChange={onImportJSON} className="hidden" />
              </label>
            </div>
          </>
        )}

        {activeModal === 'desktopIcon' && (
          <>
            <div className="flex items-center justify-between pb-3 border-b border-current/10">
              <h3 className="font-display text-base font-bold">桌面圖示與 PWA 安裝</h3>
              <button type="button" onClick={onClose} className="p-2 rounded-xl hover:bg-black/5 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="my-4 flex flex-col items-center text-center">
              <div className="w-36 h-36 rounded-[28px] overflow-hidden shadow-xl border-2 border-[#4A2511]/55 dark:border-[#F4C95D]/55">
                <ArtworkImage
                  src={ASSET_PATHS.desktopIcon}
                  alt="溫暖復古水粉童話風 花栗鼠和男生帥氣貓熊一起跨年看煙花桌面圖示"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-display text-sm font-bold mt-3">栗熊月曆 · 跨年看煙花圖示</p>
              <p className="text-xs opacity-80 mt-1 leading-relaxed">
                溫暖復古水粉童話風（Vintage Kawaii Gouache Watercolor），粗咖啡色繪本描邊的花栗鼠與身穿森林綠背心、磚紅領結的帥氣男貓熊一起跨年看煙花，支援 PWA 離線使用。
              </p>
            </div>
            <div className="space-y-2.5">
              {isInstallable ? (
                <button
                  type="button"
                  onClick={async () => {
                    await install();
                    onClose();
                  }}
                  className={`w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer ${
                    isStarry ? 'bg-[#F4C95D] text-[#2B1810] hover:bg-[#F7D77E]' : 'bg-[#B83A2D] text-[#FFFBF4] hover:bg-[#9E2F23]'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>立即安裝網路 PWA 到桌面</span>
                </button>
              ) : (
                <div
                  className={`p-3 rounded-xl text-xs leading-relaxed border ${
                    isStarry
                      ? 'bg-[#1F2D59] border-[#F4C95D]/20 text-[#D8DEC8]'
                      : 'bg-[#F5EBD9] border-[#4A2511]/20 text-[#5C3A1E]'
                  }`}
                >
                  {isIOS
                    ? 'iPhone / iPad：請在 Safari 底部點選「分享」按鈕，並選擇「加入主畫面」，桌面即會出現上方貓熊花栗鼠圖示。'
                    : '電腦或 Android 瀏覽器：點擊網址列右側的「安裝」圖示（或選單中的「安裝應用程式」），即可將月曆釘選為獨立桌面 App。'}
                </div>
              )}

              <a
                href="/pwa-512x512.png"
                download="panda_chipmunk_calendar_icon.png"
                className={`w-full py-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 cursor-pointer ${
                  isStarry
                    ? 'bg-[#1F2D59] border-[#F4C95D]/25 text-[#FAF3E8] hover:bg-[#283970]'
                    : 'bg-[#FFFBF4] border-[#4A2511]/22 text-[#3B2114] hover:bg-[#F5EBD9]'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>下載 512×512 PNG 桌面圖示</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
