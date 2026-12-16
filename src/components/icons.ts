import type { DeviceGuide } from '../types';

export function renderDeviceIllustration(key: DeviceGuide['iconKey']): string {
  switch (key) {
    case 'handheld':
      return `<svg viewBox="0 0 120 84" class="device-svg" aria-hidden="true">
        <rect x="34" y="8" width="52" height="68" rx="9" fill="#0B2545"/>
        <rect x="40" y="16" width="40" height="32" rx="4" fill="#E0F2FE"/>
        <rect x="44" y="21" width="22" height="4" rx="2" fill="#0F766E"/>
        <rect x="44" y="29" width="32" height="5" rx="2" fill="#0B2545"/>
        <rect x="44" y="38" width="18" height="5" rx="2" fill="#D97706"/>
        <circle cx="48" cy="57" r="3" fill="#94A3B8"/>
        <circle cx="60" cy="57" r="3" fill="#94A3B8"/>
        <circle cx="72" cy="57" r="3" fill="#94A3B8"/>
        <rect x="48" y="64" width="24" height="5" rx="2.5" fill="#10B981"/>
        <path d="M92 22 C98 28 98 36 92 42" stroke="#0F766E" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M98 16 C107 25 107 39 98 48" stroke="#0F766E" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>
      </svg>`;
    case 'container':
      return `<svg viewBox="0 0 120 84" class="device-svg" aria-hidden="true">
        <rect x="12" y="20" width="96" height="48" rx="4" fill="#0F766E"/>
        <rect x="12" y="20" width="9" height="9" fill="#0B2545"/>
        <rect x="99" y="20" width="9" height="9" fill="#0B2545"/>
        <rect x="12" y="59" width="9" height="9" fill="#0B2545"/>
        <rect x="99" y="59" width="9" height="9" fill="#0B2545"/>
        <line x1="28" y1="26" x2="28" y2="62" stroke="#115E59" stroke-width="3"/>
        <line x1="40" y1="26" x2="40" y2="62" stroke="#115E59" stroke-width="3"/>
        <line x1="52" y1="26" x2="52" y2="62" stroke="#115E59" stroke-width="3"/>
        <line x1="64" y1="26" x2="64" y2="62" stroke="#115E59" stroke-width="3"/>
        <line x1="76" y1="26" x2="76" y2="62" stroke="#115E59" stroke-width="3"/>
        <rect x="82" y="29" width="18" height="30" rx="2" fill="#0B2545" opacity="0.25"/>
        <rect x="88" y="42" width="6" height="12" rx="2" fill="#F59E0B"/>
      </svg>`;
    case 'scanner':
      return `<svg viewBox="0 0 120 84" class="device-svg" aria-hidden="true">
        <path d="M22 68 L22 18 L98 18 L98 68" stroke="#0B2545" stroke-width="8" fill="none" stroke-linejoin="round"/>
        <rect x="44" y="22" width="32" height="46" fill="#0EA5E9" opacity="0.22"/>
        <rect x="34" y="42" width="46" height="20" rx="2" fill="#0F766E"/>
        <rect x="80" y="48" width="12" height="14" rx="2" fill="#D97706"/>
        <circle cx="44" cy="66" r="5" fill="#1E293B"/>
        <circle cx="72" cy="66" r="5" fill="#1E293B"/>
        <circle cx="86" cy="66" r="5" fill="#1E293B"/>
        <line x1="60" y1="22" x2="60" y2="68" stroke="#0284C7" stroke-width="2" stroke-dasharray="4 3"/>
      </svg>`;
    case 'reachstacker':
      return `<svg viewBox="0 0 120 84" class="device-svg" aria-hidden="true">
        <rect x="14" y="46" width="42" height="18" rx="4" fill="#D97706"/>
        <rect x="24" y="34" width="18" height="14" rx="3" fill="#0B2545"/>
        <line x1="34" y1="48" x2="84" y2="20" stroke="#0B2545" stroke-width="7" stroke-linecap="round"/>
        <rect x="68" y="24" width="38" height="6" rx="2" fill="#334155"/>
        <rect x="70" y="30" width="34" height="22" rx="2" fill="#0F766E"/>
        <circle cx="24" cy="66" r="8" fill="#1E293B"/>
        <circle cx="48" cy="66" r="8" fill="#1E293B"/>
        <circle cx="24" cy="66" r="3" fill="#94A3B8"/>
        <circle cx="48" cy="66" r="3" fill="#94A3B8"/>
      </svg>`;
    case 'crane':
      return `<svg viewBox="0 0 120 84" class="device-svg" aria-hidden="true">
        <line x1="12" y1="22" x2="108" y2="22" stroke="#0B2545" stroke-width="5" stroke-linecap="round"/>
        <line x1="34" y1="22" x2="26" y2="70" stroke="#0B2545" stroke-width="5"/>
        <line x1="56" y1="22" x2="64" y2="70" stroke="#0B2545" stroke-width="5"/>
        <line x1="45" y1="10" x2="20" y2="22" stroke="#D97706" stroke-width="2.5"/>
        <line x1="45" y1="10" x2="96" y2="22" stroke="#D97706" stroke-width="2.5"/>
        <rect x="76" y="22" width="14" height="7" fill="#D97706"/>
        <line x1="80" y1="29" x2="80" y2="44" stroke="#334155" stroke-width="2"/>
        <line x1="86" y1="29" x2="86" y2="44" stroke="#334155" stroke-width="2"/>
        <rect x="70" y="44" width="26" height="15" rx="2" fill="#0F766E"/>
        <line x1="10" y1="70" x2="110" y2="70" stroke="#94A3B8" stroke-width="3"/>
      </svg>`;
  }
}

export const PLAY_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;
export const CHECK_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
export const CHEVRON_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;
