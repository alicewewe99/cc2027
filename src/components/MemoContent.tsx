import React from 'react';
import type { ThemeMode } from '../types/calendar';

const URL_TOKEN_REGEX = /(https?:\/\/[^\s<>"'`]+|www\.[^\s<>"'`]+)/gi;
const TRAILING_PUNCT_REGEX = /[.,!?;:)\]}。，、；：！？）」』】》〉〕］｝]+$/;

function sanitizeSafeUrl(raw: string): { href: string; display: string; trailing: string } | null {
  const trailingMatch = raw.match(TRAILING_PUNCT_REGEX);
  const trailing = trailingMatch ? trailingMatch[0] : '';
  const display = trailing ? raw.slice(0, -trailing.length) : raw;
  if (!display) return null;

  const candidate = /^https?:\/\//i.test(display) ? display : `https://${display}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return { href: parsed.href, display, trailing };
  } catch {
    return null;
  }
}

interface MemoTextProps {
  text: string;
  theme: ThemeMode;
  className?: string;
}

export const MemoText: React.FC<MemoTextProps> = ({ text, theme, className = '' }) => {
  if (!text) return null;
  const isStarry = theme === 'starry';
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;

  URL_TOKEN_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = URL_TOKEN_REGEX.exec(text)) !== null) {
    const start = match.index;
    const rawToken = match[0];

    if (start > lastIndex) {
      nodes.push(<React.Fragment key={`t_${keyIdx++}`}>{text.slice(lastIndex, start)}</React.Fragment>);
    }

    const safe = sanitizeSafeUrl(rawToken);
    if (safe) {
      nodes.push(
        <a
          key={`a_${keyIdx++}`}
          href={safe.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`underline underline-offset-2 font-medium break-all transition-colors ${
            isStarry
              ? 'text-[#F4C95D] decoration-[#F4C95D]/70 hover:text-[#FFE396]'
              : 'text-[#9E2F23] decoration-[#B83A2D]/70 hover:text-[#B83A2D]'
          }`}
        >
          {safe.display}
        </a>
      );
      if (safe.trailing) {
        nodes.push(<React.Fragment key={`p_${keyIdx++}`}>{safe.trailing}</React.Fragment>);
      }
    } else {
      nodes.push(<React.Fragment key={`u_${keyIdx++}`}>{rawToken}</React.Fragment>);
    }

    lastIndex = start + rawToken.length;
  }

  if (lastIndex < text.length) {
    nodes.push(<React.Fragment key={`e_${keyIdx++}`}>{text.slice(lastIndex)}</React.Fragment>);
  }

  return <div className={className}>{nodes}</div>;
};
