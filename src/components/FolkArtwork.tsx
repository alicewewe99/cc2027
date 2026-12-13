import React, { useEffect, useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import type { ThemeMode } from '../types/calendar';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const ASSET_PATHS = {
  desktopIcon: '/src/assets/images/panda_chipmunk_icon_1797148670033.jpg',
  bangkokFolk: '/src/assets/images/bangkok_folk_gouache_1797148670558.jpg',
  starryNight: '/src/assets/images/starry_night_whimsy_1797148670893.jpg',
} as const;

export const ArtworkImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}> = ({ src, alt, className = '', fallbackLabel = '花栗鼠・貓熊 007 曼谷名畫大冒險' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#B83A2D]/15 via-[#D99B26]/20 to-[#3D6B52]/15 text-center p-4 ${className}`}
      >
        <span className="font-display text-xs font-semibold text-[#5C3A1E]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const FolkCornerFloral: React.FC<{
  theme: ThemeMode;
  className?: string;
}> = ({ theme, className = '' }) => {
  const petal = theme === 'starry' ? '#F4C95D' : '#B83A2D';
  const leaf = theme === 'starry' ? '#6B9AC4' : '#3D6B52';
  const center = theme === 'starry' ? '#E06D53' : '#D99B26';

  return (
    <svg
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M12 68 C20 44, 38 28, 66 16"
        fill="none"
        stroke={leaf}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse cx="26" cy="48" rx="9" ry="4" transform="rotate(-35 26 48)" fill={leaf} opacity="0.85" />
      <ellipse cx="44" cy="34" rx="8" ry="3.5" transform="rotate(-25 44 34)" fill={leaf} opacity="0.85" />
      <ellipse cx="20" cy="34" rx="7" ry="3.5" transform="rotate(20 20 34)" fill={leaf} opacity="0.7" />
      <g transform="translate(56, 20)">
        <circle cx="0" cy="-7" r="5" fill={petal} opacity="0.92" />
        <circle cx="7" cy="-2" r="5" fill={petal} opacity="0.92" />
        <circle cx="4" cy="6" r="5" fill={petal} opacity="0.92" />
        <circle cx="-4" cy="6" r="5" fill={petal} opacity="0.92" />
        <circle cx="-7" cy="-2" r="5" fill={petal} opacity="0.92" />
        <circle cx="0" cy="0" r="4" fill={center} />
      </g>
      <circle cx="14" cy="60" r="2.8" fill={petal} opacity="0.85" />
      <circle cx="34" cy="54" r="2.2" fill={center} opacity="0.9" />
    </svg>
  );
};

export const PWAInstallButton: React.FC<{
  theme: ThemeMode;
  onOpenIconPreview?: () => void;
}> = ({ theme, onOpenIconPreview }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const btnStyle =
    theme === 'starry'
      ? 'bg-[#F4C95D] text-[#111936] hover:bg-[#F7D77E]'
      : 'bg-[#B83A2D] text-[#FFFBF4] hover:bg-[#9E2F23]';

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    if (isIOS || onOpenIconPreview) {
      if (onOpenIconPreview) {
        onOpenIconPreview();
      } else {
        setShowGuide(true);
      }
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer ${btnStyle}`}
      >
        {isInstallable ? <Download className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
        <span>{isInstallable ? '安裝桌面版' : '加到桌面'}</span>
      </button>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4">
          <div
            className={`w-full max-w-sm rounded-2xl p-5 shadow-2xl border ${
              theme === 'starry'
                ? 'bg-[#182348] border-[#F4C95D]/30 text-[#F8F4EC]'
                : 'bg-[#FFFBF4] border-[#7A3E22]/20 text-[#2B1810]'
            }`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-current/10">
              <h3 className="font-display text-base font-bold">安裝花栗鼠貓熊月曆 PWA</h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-lg hover:bg-black/5 cursor-pointer"
                aria-label="關閉"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <img
                src="/pwa-192x192.png"
                alt="貓熊花栗鼠桌面圖示"
                className="w-16 h-16 rounded-2xl object-cover shadow-md border border-black/10 shrink-0"
              />
              <p className="text-xs leading-relaxed opacity-85">
                {isIOS
                  ? '在 Safari 瀏覽器底部點選「分享」按鈕，再選擇「加入主畫面」，即可擁有貓熊與花栗鼠桌面圖示並支援離線瀏覽。'
                  : '在 Chrome / Edge 網址列右側點選「安裝應用程式」圖示，或透過瀏覽器選單選擇「將此頁面安裝為應用程式」。'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className={`mt-4 w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer ${btnStyle}`}
            >
              知道了
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC<{ theme: ThemeMode }> = ({ theme }) => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      className={`fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold shadow-lg ${
        theme === 'starry'
          ? 'bg-[#1F2D5A] text-[#F4C95D] border border-[#F4C95D]/30'
          : 'bg-[#2B1810] text-[#FAF3E8]'
      }`}
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>離線模式 — 已載入本機快取日曆</span>
    </div>
  );
};
