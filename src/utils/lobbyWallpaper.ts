/**
 * Lobby Wallpaper Manager & Mobile-Friendly Image Compressor
 * Supports 6 curated 9:16 themed presets + standalone custom upload + per-slot overrides + dark overlay opacity (0-80%).
 */

export type LobbyWallpaperSlotId =
  | 'default'
  | 'one_piece'
  | 'pokemon'
  | 'showbiz'
  | 'cuu_am'
  | 'tien_hiep'
  | 'custom';

export interface LobbyWallpaperPreset {
  id: Exclude<LobbyWallpaperSlotId, 'custom'>;
  label: string;
  subtitle: string;
  defaultSrc: string;
  badgeText?: string;
}

export interface LobbyWallpaperSettings {
  activeSlotId: LobbyWallpaperSlotId;
  overlayOpacity: number; // 0..80 (%)
  customSlots: Partial<Record<LobbyWallpaperSlotId, string>>;
}

export const LOBBY_WALLPAPER_STORAGE_KEY = 'ark_lite_lobby_wallpaper_v1';
export const DEFAULT_LOBBY_OVERLAY_OPACITY = 42;
export const MIN_LOBBY_OVERLAY_OPACITY = 0;
export const MAX_LOBBY_OVERLAY_OPACITY = 80;

export const THEMED_LOBBY_WALLPAPERS: LobbyWallpaperPreset[] = [
  {
    id: 'default',
    label: 'Mặc định',
    subtitle: 'Hội họa cổ điển',
    defaultSrc:
      '/assets/aistudio/b05853c8-40e5-45fc-acea-a3a925c12543-3_4b6e2be6.jpg',
    badgeText: 'Classic',
  },
  {
    id: 'one_piece',
    label: 'One Piece',
    subtitle: 'Đại Hải Trình',
    defaultSrc:
      '/assets/aistudio/518fd3d4-82e8-43c4-bfc4-70b8b54f390f_77ad00ee.webp',
    badgeText: 'Hải Tặc',
  },
  {
    id: 'pokemon',
    label: 'Pokémon',
    subtitle: 'Cực quang & Đấu trường',
    defaultSrc:
      '/assets/aistudio/a02691f7-bcb9-4ff9-bdee-521370f25e82_2179fe6b.webp',
    badgeText: 'Huấn luyện',
  },
  {
    id: 'showbiz',
    label: 'Showbiz',
    subtitle: 'Đô thị đêm mưa',
    defaultSrc:
      '/assets/aistudio/4781970d-6085-4d2b-bca5-5c3f2ac4e4be_f265e07d.webp',
    badgeText: 'Giải trí',
  },
  {
    id: 'cuu_am',
    label: 'Cửu Âm',
    subtitle: 'Kiếm hiệp sơn trang',
    defaultSrc:
      '/assets/aistudio/b73ad098-5eb8-4ba8-b0d9-8863c42933ef_0c8b8ad4.webp',
    badgeText: 'Võ lâm',
  },
  {
    id: 'tien_hiep',
    label: 'Tiên Hiệp',
    subtitle: 'Tiên sơn vân hải',
    defaultSrc:
      '/assets/aistudio/3fb0c4d0-4b07-425f-a32d-2d7bd547e312_994d00ef.webp',
    badgeText: 'Tu tiên',
  },
];

const VALID_SLOT_IDS = new Set<LobbyWallpaperSlotId>([
  'default',
  'one_piece',
  'pokemon',
  'showbiz',
  'cuu_am',
  'tien_hiep',
  'custom',
]);

export function clampOverlayOpacity(value: unknown): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return DEFAULT_LOBBY_OVERLAY_OPACITY;
  return Math.max(
    MIN_LOBBY_OVERLAY_OPACITY,
    Math.min(MAX_LOBBY_OVERLAY_OPACITY, Math.round(num)),
  );
}

export function createDefaultLobbyWallpaperSettings(): LobbyWallpaperSettings {
  return {
    activeSlotId: 'default',
    overlayOpacity: DEFAULT_LOBBY_OVERLAY_OPACITY,
    customSlots: {},
  };
}

export function normalizeLobbyWallpaperSettings(
  raw: unknown,
): LobbyWallpaperSettings {
  const fallback = createDefaultLobbyWallpaperSettings();
  if (!raw || typeof raw !== 'object') return fallback;
  const obj = raw as Record<string, unknown>;
  const rawSlot =
    typeof obj.activeSlotId === 'string' &&
    VALID_SLOT_IDS.has(obj.activeSlotId as LobbyWallpaperSlotId)
      ? (obj.activeSlotId as LobbyWallpaperSlotId)
      : 'default';

  const customSlots: Partial<Record<LobbyWallpaperSlotId, string>> = {};
  if (obj.customSlots && typeof obj.customSlots === 'object') {
    for (const [k, v] of Object.entries(
      obj.customSlots as Record<string, unknown>,
    )) {
      if (
        VALID_SLOT_IDS.has(k as LobbyWallpaperSlotId) &&
        typeof v === 'string' &&
        v.trim()
      ) {
        customSlots[k as LobbyWallpaperSlotId] = v.trim();
      }
    }
  }

  // If active slot is 'custom' without any custom image, fall back cleanly to 'default'
  const activeSlotId =
    rawSlot === 'custom' && !customSlots.custom ? 'default' : rawSlot;

  return {
    activeSlotId,
    overlayOpacity: clampOverlayOpacity(obj.overlayOpacity),
    customSlots,
  };
}

export function loadLobbyWallpaperSettings(): LobbyWallpaperSettings {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createDefaultLobbyWallpaperSettings();
    }
    const raw = window.localStorage.getItem(LOBBY_WALLPAPER_STORAGE_KEY);
    if (!raw) return createDefaultLobbyWallpaperSettings();
    return normalizeLobbyWallpaperSettings(JSON.parse(raw));
  } catch {
    return createDefaultLobbyWallpaperSettings();
  }
}

export function saveLobbyWallpaperSettings(
  settings: LobbyWallpaperSettings,
): LobbyWallpaperSettings {
  const normalized = normalizeLobbyWallpaperSettings(settings);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(
        LOBBY_WALLPAPER_STORAGE_KEY,
        JSON.stringify(normalized),
      );
    }
  } catch {
    // Ignore storage quota / private mode failures; in-memory state stays valid
  }
  return normalized;
}

export function hasPersistedLobbyWallpaperSettings(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    return Boolean(window.localStorage.getItem(LOBBY_WALLPAPER_STORAGE_KEY));
  } catch {
    return false;
  }
}

export function findPresetById(
  slotId: LobbyWallpaperSlotId,
): LobbyWallpaperPreset | undefined {
  return THEMED_LOBBY_WALLPAPERS.find((item) => item.id === slotId);
}

export function resolveSlotSource(
  settings: LobbyWallpaperSettings,
  slotId: LobbyWallpaperSlotId,
  legacyLobbyBgDataUrl?: string,
): string {
  const customOverride = settings.customSlots[slotId];
  if (customOverride && customOverride.trim()) {
    return customOverride.trim();
  }
  if (slotId === 'custom') {
    return (legacyLobbyBgDataUrl || '').trim();
  }
  const preset = findPresetById(slotId);
  return preset?.defaultSrc || THEMED_LOBBY_WALLPAPERS[0].defaultSrc;
}

export function resolveActiveLobbyWallpaper(
  settings: LobbyWallpaperSettings,
  legacyLobbyBgDataUrl?: string,
): {
  slotId: LobbyWallpaperSlotId;
  label: string;
  src: string;
  isCustomOverride: boolean;
  overlayOpacity: number;
} {
  const trimmedLegacy = (legacyLobbyBgDataUrl || '').trim();
  // Backward compatibility: if user has a legacy uploaded lobbyBgDataUrl and hasn't explicitly configured new presets yet
  if (
    trimmedLegacy &&
    !hasPersistedLobbyWallpaperSettings() &&
    !THEMED_LOBBY_WALLPAPERS.some((p) => p.defaultSrc === trimmedLegacy)
  ) {
    return {
      slotId: 'custom',
      label: 'Tùy chỉnh',
      src: trimmedLegacy,
      isCustomOverride: true,
      overlayOpacity: settings.overlayOpacity,
    };
  }

  const slotId = settings.activeSlotId;
  const customOverride = settings.customSlots[slotId];
  if (customOverride && customOverride.trim()) {
    const preset = findPresetById(slotId);
    return {
      slotId,
      label: preset ? `${preset.label} (Riêng)` : 'Ảnh tùy chỉnh',
      src: customOverride.trim(),
      isCustomOverride: true,
      overlayOpacity: settings.overlayOpacity,
    };
  }

  if (slotId === 'custom' && trimmedLegacy) {
    return {
      slotId: 'custom',
      label: 'Ảnh tùy chỉnh',
      src: trimmedLegacy,
      isCustomOverride: true,
      overlayOpacity: settings.overlayOpacity,
    };
  }

  const preset = findPresetById(slotId) || THEMED_LOBBY_WALLPAPERS[0];
  return {
    slotId: preset.id,
    label: preset.label,
    src: preset.defaultSrc,
    isCustomOverride: false,
    overlayOpacity: settings.overlayOpacity,
  };
}

/**
 * Returns every `lobby_wp:...` IndexedDB media key currently saved in settings
 * so media memory garbage collection keeps all user wallpaper slots intact.
 */
export function getPersistedLobbyWallpaperMediaKeys(): string[] {
  const settings = loadLobbyWallpaperSettings();
  const keys: string[] = [];
  for (const val of Object.values(settings.customSlots)) {
    if (typeof val === 'string' && val.startsWith('idb-media://')) {
      keys.push(val.slice('idb-media://'.length));
    }
  }
  return keys;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Không thể đọc dữ liệu ảnh.'));
      }
    };
    reader.onerror = () =>
      reject(new Error('Không thể đọc tệp ảnh từ thiết bị.'));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error('Định dạng ảnh không hợp lệ hoặc bị hỏng.'));
    img.src = src;
  });
}

/**
 * Compresses a device image into a sharp mobile-friendly wallpaper DataURL
 * (max 1080px width / 1920px height, <= ~320KB) for responsive storage & fast loading.
 */
export async function compressLobbyWallpaperFile(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WEBP...).');
  }
  if (file.size > 25 * 1024 * 1024) {
    throw new Error('Ảnh quá lớn (vượt quá 25MB). Vui lòng chọn ảnh nhẹ hơn.');
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await loadImageElement(rawDataUrl);

  const naturalW = img.naturalWidth || img.width || 1080;
  const naturalH = img.naturalHeight || img.height || 1920;

  // Scale down proportionally to fit within 1280x1920 (portrait) or 1920x1280 (landscape)
  const maxW = naturalH >= naturalW ? 1080 : 1600;
  const maxH = naturalH >= naturalW ? 1920 : 1080;
  const scale = Math.min(1, maxW / naturalW, maxH / naturalH);

  const outW = Math.max(320, Math.round(naturalW * scale));
  const outH = Math.max(320, Math.round(naturalH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Trình duyệt không hỗ trợ xử lý nén ảnh Canvas.');
  }

  ctx.fillStyle = '#070b14';
  ctx.fillRect(0, 0, outW, outH);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, outW, outH);

  // Prefer WebP if supported & smaller, otherwise JPEG
  let quality = 0.84;
  let result = canvas.toDataURL('image/webp', quality);
  if (!result.startsWith('data:image/webp')) {
    result = canvas.toDataURL('image/jpeg', quality);
  }
  const mime = result.startsWith('data:image/webp') ? 'image/webp' : 'image/jpeg';

  while (result.length > 340_000 && quality > 0.52) {
    quality -= 0.08;
    result = canvas.toDataURL(mime, quality);
  }

  return result;
}
