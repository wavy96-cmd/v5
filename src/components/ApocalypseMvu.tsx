import { useState } from 'react';
import {
  AlertTriangle,
  Box,
  Crosshair,
  Droplets,
  Flame,
  Fuel,
  Gem,
  HeartPulse,
  Package,
  Radio,
  Shield,
  Sparkles,
  Sprout,
  Truck,
  Users,
  Utensils,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import type { ApocalypseSubMode, MvuSnapshot } from '../types/ark';
import { getApocalypseSubModeMeta } from '../data/apocalypseBuiltInLorebook';
import { ResolvedAvatarImage } from './ResolvedAvatarImage';

interface ApocalypseMvuProps {
  snapshot: MvuSnapshot | null;
  mcName: string;
  mcAvatarData?: string;
  storyDateLabel?: string;
  apocalypseSubMode?: ApocalypseSubMode;
  currentPageIndex: number;
  sourcePageIndex: number;
  isLiveStream?: boolean;
  onClose: () => void;
  onInjectAction?: (text: string) => void;
}

type ApocalypseTabKey = 'ability' | 'base' | 'disaster';

function getTierBadgeTone(tier: string): string {
  if (/cấp\s*7/i.test(tier)) {
    return 'bg-rose-500/20 text-rose-200 ring-rose-400/45';
  }
  if (/cấp\s*[56]/i.test(tier)) {
    return 'bg-amber-500/20 text-amber-200 ring-amber-400/45';
  }
  if (/cấp\s*[34]/i.test(tier)) {
    return 'bg-violet-500/20 text-violet-200 ring-violet-400/40';
  }
  if (/cấp\s*[12]/i.test(tier)) {
    return 'bg-emerald-500/20 text-emerald-200 ring-emerald-400/40';
  }
  return 'bg-slate-500/20 text-slate-200 ring-slate-400/35';
}

function getDisasterTone(label: string, severity?: string): {
  card: string;
  badge: string;
  bar: string;
} {
  const combined = `${label} ${severity || ''}`.toLowerCase();
  if (/sương\s*đỏ|red\s*mist|cực\s*nguy|báo\s*động\s*đỏ|thi\s*triều/i.test(combined)) {
    return {
      card: 'border-rose-500/40 bg-rose-950/35',
      badge: 'bg-rose-500/25 text-rose-100 ring-rose-400/50',
      bar: 'bg-rose-400',
    };
  }
  if (/mưa\s*axit|acid|bão\s*bụi|nắng\s*nóng/i.test(combined)) {
    return {
      card: 'border-amber-500/40 bg-amber-950/30',
      badge: 'bg-amber-500/22 text-amber-100 ring-amber-400/45',
      bar: 'bg-amber-400',
    };
  }
  if (/mùa\s*đông|băng\s*giá|-40/i.test(combined)) {
    return {
      card: 'border-sky-500/40 bg-sky-950/30',
      badge: 'bg-sky-500/22 text-sky-100 ring-sky-400/45',
      bar: 'bg-sky-400',
    };
  }
  return {
    card: 'border-emerald-500/30 bg-emerald-950/20',
    badge: 'bg-emerald-500/20 text-emerald-100 ring-emerald-400/40',
    bar: 'bg-emerald-400',
  };
}

function getLoyaltyBarColor(loyalty: number): string {
  if (loyalty >= 80) return 'bg-emerald-400';
  if (loyalty >= 55) return 'bg-amber-400';
  return 'bg-rose-400';
}

export function ApocalypseMvu({
  snapshot,
  mcName,
  mcAvatarData,
  storyDateLabel,
  apocalypseSubMode,
  currentPageIndex,
  sourcePageIndex,
  isLiveStream = false,
  onClose,
  onInjectAction,
}: ApocalypseMvuProps) {
  const effectiveSubMode: ApocalypseSubMode =
    snapshot?.apocalypse?.subMode || apocalypseSubMode || 'hybrid_base';
  const modeMeta = getApocalypseSubModeMeta(effectiveSubMode);
  const isHardcoreMode = effectiveSubMode === 'hardcore_survival';

  const [activeTab, setActiveTab] = useState<ApocalypseTabKey>(
    isHardcoreMode ? 'base' : 'ability',
  );

  const apoc = snapshot?.apocalypse;
  const displayName = snapshot?.destiny?.name || mcName || 'Người Sống Sót';
  const displayTitle =
    snapshot?.destiny?.title ||
    (isHardcoreMode
      ? 'Người Sống Sót · Pháo Đài Di Động'
      : 'Người Thức Tỉnh · Mạt Thế Sinh Tồn');
  const displayLocation = snapshot?.destiny?.location || 'Khu đổ nát ngoại ô';
  const displayCondition =
    snapshot?.vitals?.condition ||
    snapshot?.destiny?.bodyStatus ||
    'Ổn định · Đang cảnh giới';

  const evolutionTier =
    apoc?.evolutionTier || (isHardcoreMode ? 'Người thường' : 'Cấp 1');
  const abilities = apoc?.abilities || [];
  const spaceStorage = apoc?.spaceStorage;
  const crystalCores = apoc?.crystalCores;
  const base = apoc?.base;
  const vehicle = apoc?.vehicle;
  const supplies = apoc?.supplies;
  const disaster = apoc?.disaster;
  const members = apoc?.members || [];
  const objectives = snapshot?.objectives || [];

  const disasterTone = getDisasterTone(
    disaster?.currentOrNext || '',
    disaster?.severity,
  );

  const handleQuickAction = (promptText: string) => {
    if (!onInjectAction) return;
    onInjectAction(promptText);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[94] flex items-end justify-center bg-black/78 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Hồ Sơ Mạt Thế Sinh Tồn MVU"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-amber-500/25 bg-[#0c1014] text-slate-100 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.92)] sm:rounded-2xl"
      >
        {/* Mobile grab handle */}
        <div className="flex justify-center bg-[#121820] pt-2.5 pb-1 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-amber-300/25" />
        </div>

        {/* Header */}
        <div className="relative border-b border-amber-500/20 bg-gradient-to-r from-[#141a21] via-[#191512] to-[#121920] px-4 py-3.5 sm:px-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-amber-400/35 bg-[#1b222c] shadow-inner">
                {mcAvatarData ? (
                  <ResolvedAvatarImage
                    src={mcAvatarData}
                    alt={displayName}
                    keyHint={`apocalypse_mc_${displayName}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-500/25 to-rose-600/25 text-amber-200">
                    <Radio className="h-5 w-5" />
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/18 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200 ring-1 ring-inset ring-amber-400/35">
                    {modeMeta.shortLabel}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold ring-1 ring-inset ${getTierBadgeTone(evolutionTier)}`}
                  >
                    <Zap className="h-2.5 w-2.5" />
                    {evolutionTier}
                  </span>
                  {isLiveStream && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/18 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-200 ring-1 ring-inset ring-emerald-400/35">
                      Đang đồng bộ
                    </span>
                  )}
                </div>
                <h2 className="mt-1 truncate text-base font-bold tracking-tight text-slate-50">
                  {displayName}
                </h2>
                <p className="truncate text-[11px] text-slate-400">
                  {displayTitle} · {displayLocation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bảng Mạt Thế MVU"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-slate-300 ring-1 ring-inset ring-white/[0.1] transition-colors hover:bg-white/[0.12] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Sub-mode + Story Date Strip */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-black/35 px-3 py-2 text-[11px] ring-1 ring-inset ring-white/[0.06]">
            <div className="min-w-0 truncate font-medium text-amber-100/90">
              {modeMeta.title}
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <span>{apoc?.storyDate || storyDateLabel || 'Ngày Mạt Thế'}</span>
              {sourcePageIndex >= 0 && (
                <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[10px] text-slate-300 tabular-nums">
                  Tr. {sourcePageIndex + 1}/{Math.max(currentPageIndex + 1, sourcePageIndex + 1)}
                </span>
              )}
            </div>
          </div>

          {apoc?.headline && (
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-amber-100/80">
              {apoc.headline}
            </p>
          )}
        </div>

        {/* Navigation Tabs (3 Core Groups) */}
        <div className="grid grid-cols-3 gap-1 border-b border-white/[0.08] bg-[#11161d] p-2">
          <button
            type="button"
            onClick={() => setActiveTab('ability')}
            className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
              activeTab === 'ability'
                ? 'bg-amber-500/20 text-amber-100 ring-1 ring-inset ring-amber-400/45'
                : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Thức Tỉnh &amp; Dị Năng</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('base')}
            className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
              activeTab === 'base'
                ? 'bg-emerald-500/20 text-emerald-100 ring-1 ring-inset ring-emerald-400/45'
                : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
            }`}
          >
            <Shield className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Căn Cứ &amp; Xe</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('disaster')}
            className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
              activeTab === 'disaster'
                ? 'bg-rose-500/20 text-rose-100 ring-1 ring-inset ring-rose-400/45'
                : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Thiên Tai &amp; Nhân Lực</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 space-y-3.5 overflow-y-auto overscroll-contain p-4 sm:p-5">
          {!snapshot && (
            <div className="rounded-2xl border border-amber-500/25 bg-amber-950/20 p-4 text-xs leading-relaxed text-amber-100/90">
              Chưa có dữ liệu MVU Mạt Thế ở lượt hiện tại. Hãy tiếp tục diễn biến hoặc bấm nút đồng bộ nhanh bên dưới để AI cập nhật đầy đủ Thức tỉnh/Dị năng, Căn cứ/Xe bọc thép, Vật tư, Chu kỳ Thiên tai và Nhân lực.
            </div>
          )}

          {/* TAB 1: THỨC TỈNH & DỊ NĂNG */}
          {activeTab === 'ability' && (
            <>
              {/* Vitals & Evolution Tier Card */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.08] bg-[#141b23] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Cấp Tiến Hóa &amp; Trạng Thái
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-bold ring-1 ring-inset ${getTierBadgeTone(evolutionTier)}`}
                    >
                      {evolutionTier}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-slate-200">
                    {apoc?.evolutionNote ||
                      (isHardcoreMode
                        ? 'Chế độ Sinh Tồn Khắc Nghiệt: dựa vào bản lĩnh, trang bị và chiến thuật thực tế.'
                        : 'Săn tang thi biến dị & hấp thụ Tinh Hạch để đột phá cấp tiến hóa (Cấp 1 → Cấp 7).')}
                  </p>
                  <div className="mt-2.5 flex items-center gap-2 text-[11px] text-slate-400">
                    <HeartPulse className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span className="truncate">{displayCondition}</span>
                  </div>
                </div>

                {/* Crystal Cores Stockpile */}
                <div className="rounded-2xl border border-amber-400/25 bg-gradient-to-br from-[#1b1812] to-[#131922] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-200/90">
                      <Gem className="h-3.5 w-3.5 text-amber-300" />
                      Kho Tinh Hạch
                    </span>
                    {crystalCores?.totalCount !== undefined && (
                      <span className="rounded-md bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-100 tabular-nums ring-1 ring-inset ring-amber-400/35">
                        {crystalCores.totalCount} viên
                      </span>
                    )}
                  </div>
                  <div className="mt-2 text-sm font-bold text-amber-100">
                    {crystalCores?.summary ||
                      (isHardcoreMode ? 'Không sử dụng (Chế độ Thực tế)' : '0 Tinh Hạch')}
                  </div>
                  {crystalCores?.breakdown && (
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-300/90">
                      {crystalCores.breakdown}
                    </p>
                  )}
                </div>
              </div>

              {/* Multi-Element Abilities List */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#141b23] p-4">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-amber-300" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                      Hệ Thống Dị Năng Đa Hệ ({abilities.length})
                    </h3>
                  </div>
                </div>
                {abilities.length > 0 ? (
                  <div className="space-y-2">
                    {abilities.map((ab, idx) => (
                      <div
                        key={`${ab.name}_${idx}`}
                        className="rounded-xl border border-white/[0.07] bg-black/30 p-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-xs font-bold text-amber-100">
                            {ab.name}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="rounded-md bg-sky-500/18 px-2 py-0.5 text-[10px] font-semibold text-sky-200 ring-1 ring-inset ring-sky-400/30">
                              {ab.element}
                            </span>
                            {ab.tier && (
                              <span className="rounded-md bg-amber-500/18 px-2 py-0.5 text-[10px] font-semibold text-amber-200 ring-1 ring-inset ring-amber-400/30">
                                {ab.tier}
                              </span>
                            )}
                          </div>
                        </div>
                        {ab.note && (
                          <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                            {ab.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">
                    {isHardcoreMode
                      ? 'Chế độ 2 (Sinh Tồn Khắc Nghiệt): Nhân vật chính hiện là Người thường, tập trung kỹ năng sinh tồn, chiến thuật và trang bị thực tế.'
                      : 'Chưa ghi nhận dị năng đã thức tỉnh trong chính văn.'}
                  </p>
                )}
              </div>

              {/* Space Storage */}
              <div className="rounded-2xl border border-cyan-500/25 bg-[#101a24] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Box className="h-4 w-4 text-cyan-300" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-100">
                      Không Gian Trữ Vật
                    </h3>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold ring-1 ring-inset ${
                      spaceStorage?.active
                        ? 'bg-cyan-500/20 text-cyan-100 ring-cyan-400/40'
                        : 'bg-slate-500/20 text-slate-300 ring-slate-400/30'
                    }`}
                  >
                    {spaceStorage?.active
                      ? spaceStorage.capacityLabel || 'Đã mở khóa'
                      : 'Chưa thức tỉnh'}
                  </span>
                </div>
                {spaceStorage?.summary && (
                  <p className="mt-1.5 text-xs text-slate-300">
                    {spaceStorage.summary}
                  </p>
                )}
                {spaceStorage?.items && spaceStorage.items.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {spaceStorage.items.map((item, idx) => (
                      <span
                        key={`${item}_${idx}`}
                        className="rounded-lg bg-cyan-500/12 px-2.5 py-1 text-[11px] text-cyan-100 ring-1 ring-inset ring-cyan-400/25"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Objectives */}
              {objectives.length > 0 && (
                <div className="rounded-2xl border border-white/[0.08] bg-[#141b23] p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <Crosshair className="h-4 w-4 text-emerald-300" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                      Mục Tiêu Sinh Tồn Hiện Tại
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {objectives.slice(0, 4).map((obj, idx) => (
                      <div
                        key={`${obj.title}_${idx}`}
                        className="rounded-xl bg-black/30 px-3 py-2 text-xs ring-1 ring-inset ring-white/[0.06]"
                      >
                        <div className="font-semibold text-slate-100">
                          {obj.title}
                        </div>
                        {obj.progress && (
                          <div className="mt-0.5 text-[11px] text-slate-400">
                            {obj.progress}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* TAB 2: CĂN CỨ & XE BỌC THÉP & VẬT TƯ */}
          {activeTab === 'base' && (
            <>
              {/* Base Level & 4 Core Facilities */}
              <div className="rounded-2xl border border-emerald-500/25 bg-[#111b19] p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-emerald-300" />
                      <h3 className="text-sm font-bold text-emerald-100">
                        {base?.name || 'Chưa Thiết Lập Căn Cứ Cố Định'}
                      </h3>
                    </div>
                    {base?.location && (
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        Vị trí: {base.location}
                      </p>
                    )}
                  </div>
                  <span className="rounded-md bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-100 ring-1 ring-inset ring-emerald-400/40">
                    {base?.levelLabel || 'Cấp 0 · Lưu động'}
                  </span>
                </div>

                {base?.defenseScore !== undefined && (
                  <div className="mt-3">
                    <div className="mb-1 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Độ kiên cố phòng thủ</span>
                      <span className="font-bold text-emerald-200 tabular-nums">
                        {base.defenseScore}/100
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-black/45">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-300 transition-all"
                        style={{ width: `${Math.min(100, Math.max(0, base.defenseScore))}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="rounded-xl bg-black/35 p-2.5 ring-1 ring-inset ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <Shield className="h-3 w-3 text-amber-300" />
                      1. Tường Rào &amp; Bẫy
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-100">
                      {base?.wallLevel || 'Chưa gia cố'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/35 p-2.5 ring-1 ring-inset ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <Zap className="h-3 w-3 text-sky-300" />
                      2. Điện Mặt Trời &amp; Lọc Nước
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-100">
                      {base?.powerWaterLevel || 'Dự phòng thủ công'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/35 p-2.5 ring-1 ring-inset ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <Sprout className="h-3 w-3 text-emerald-300" />
                      3. Vườn Thủy Canh
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-100">
                      {base?.hydroponicsLevel || 'Chưa triển khai'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/35 p-2.5 ring-1 ring-inset ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <Wrench className="h-3 w-3 text-orange-300" />
                      4. Kho Vũ Khí &amp; Xưởng
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-100">
                      {base?.armoryWorkshopLevel || 'Bàn sửa chữa cơ bản'}
                    </div>
                  </div>
                </div>

                {base?.note && (
                  <p className="mt-2.5 text-[11px] leading-relaxed text-slate-300">
                    {base.note}
                  </p>
                )}
              </div>

              {/* Armored Vehicle Card */}
              <div className="rounded-2xl border border-amber-500/25 bg-[#171612] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-amber-300" />
                    <h3 className="text-sm font-bold text-amber-100">
                      {vehicle?.name || 'Phương Tiện / Xe Bọc Thép'}
                    </h3>
                  </div>
                  {vehicle?.armorLevel && (
                    <span className="rounded-md bg-amber-500/18 px-2 py-0.5 text-[11px] font-semibold text-amber-200 ring-1 ring-inset ring-amber-400/35">
                      {vehicle.armorLevel}
                    </span>
                  )}
                </div>

                {vehicle ? (
                  <>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      {vehicle.durabilityPct !== undefined && (
                        <div>
                          <div className="mb-1 flex justify-between text-[11px]">
                            <span className="text-slate-400">Độ bền giáp</span>
                            <span className="font-bold text-slate-100 tabular-nums">
                              {vehicle.durabilityPct}%
                            </span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-black/50">
                            <div
                              className="h-full rounded-full bg-amber-400"
                              style={{ width: `${vehicle.durabilityPct}%` }}
                            />
                          </div>
                        </div>
                      )}
                      {vehicle.fuelPct !== undefined && (
                        <div>
                          <div className="mb-1 flex justify-between text-[11px]">
                            <span className="text-slate-400">Nhiên liệu</span>
                            <span className="font-bold text-slate-100 tabular-nums">
                              {vehicle.fuelPct}%
                            </span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-black/50">
                            <div
                              className="h-full rounded-full bg-emerald-400"
                              style={{ width: `${vehicle.fuelPct}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {vehicle.upgrades && vehicle.upgrades.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {vehicle.upgrades.map((u, idx) => (
                          <span
                            key={`${u}_${idx}`}
                            className="rounded-lg bg-amber-500/12 px-2 py-0.5 text-[11px] text-amber-100 ring-1 ring-inset ring-amber-400/25"
                          >
                            {u}
                          </span>
                        ))}
                      </div>
                    )}
                    {(vehicle.status || vehicle.note) && (
                      <p className="mt-2 text-[11px] leading-relaxed text-slate-300">
                        {[vehicle.status, vehicle.note].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="mt-1.5 text-xs text-slate-400">
                    Chưa sở hữu xe bọc thép — có thể tìm xe bán tải/xe tải và hàn giáp thép, lưỡi ủi phá chướng ngại vật.
                  </p>
                )}
              </div>

              {/* Essential Supplies Stockpile (5 Core Resources) */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#141b23] p-4">
                <div className="mb-2.5 flex items-center gap-2">
                  <Package className="h-4 w-4 text-sky-300" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    Kho Vật Tư Sinh Tử
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  <div className="rounded-xl bg-black/35 p-2.5 ring-1 ring-inset ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase text-amber-300">
                      <Utensils className="h-3 w-3" />
                      Lương thực
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-100">
                      {supplies?.food || 'Chưa kiểm kê'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/35 p-2.5 ring-1 ring-inset ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase text-sky-300">
                      <Droplets className="h-3 w-3" />
                      Nước sạch
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-100">
                      {supplies?.water || 'Chưa kiểm kê'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/35 p-2.5 ring-1 ring-inset ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase text-orange-300">
                      <Fuel className="h-3 w-3" />
                      Xăng dầu
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-100">
                      {supplies?.fuel || 'Chưa kiểm kê'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/35 p-2.5 ring-1 ring-inset ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase text-emerald-300">
                      <HeartPulse className="h-3 w-3" />
                      Thuốc kháng sinh
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-100">
                      {supplies?.medicine || 'Chưa kiểm kê'}
                    </div>
                  </div>
                  <div className="col-span-2 rounded-xl bg-black/35 p-2.5 ring-1 ring-inset ring-white/[0.06] sm:col-span-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase text-rose-300">
                      <Crosshair className="h-3 w-3" />
                      Đạn dược &amp; Vũ khí
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-100">
                      {supplies?.ammo || 'Chưa kiểm kê'}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 3: THIÊN TAI & NHÂN LỰC */}
          {activeTab === 'disaster' && (
            <>
              {/* Disaster Cycle Alert */}
              <div className={`rounded-2xl border p-4 ${disasterTone.card}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" />
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                        Cảnh Báo Chu Kỳ Thiên Tai Kép
                      </div>
                      <h3 className="mt-0.5 text-sm font-bold text-white">
                        {disaster?.currentOrNext ||
                          'Chưa ghi nhận thiên tai sắp đổ bộ'}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {disaster?.countdown && (
                      <span className="rounded-md bg-black/45 px-2 py-0.5 text-[11px] font-bold text-amber-200 ring-1 ring-inset ring-white/15">
                        {disaster.countdown}
                      </span>
                    )}
                    {disaster?.severity && (
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold ring-1 ring-inset ${disasterTone.badge}`}
                      >
                        {disaster.severity}
                      </span>
                    )}
                  </div>
                </div>

                {disaster?.preparednessPct !== undefined && (
                  <div className="mt-3">
                    <div className="mb-1 flex items-center justify-between text-[11px]">
                      <span className="text-slate-300">Mức độ sẵn sàng ứng phó</span>
                      <span className="font-bold text-white tabular-nums">
                        {disaster.preparednessPct}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-black/45">
                      <div
                        className={`h-full rounded-full transition-all ${disasterTone.bar}`}
                        style={{
                          width: `${Math.min(100, Math.max(0, disaster.preparednessPct))}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {disaster?.note && (
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-200/90">
                    {disaster.note}
                  </p>
                )}
              </div>

              {/* Base Member Roster */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#141b23] p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-emerald-300" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                      Nhân Lực Căn Cứ &amp; Đồng Đội ({members.length})
                    </h3>
                  </div>
                </div>

                {members.length > 0 ? (
                  <div className="space-y-2.5">
                    {members.map((m, idx) => (
                      <div
                        key={`${m.name}_${idx}`}
                        className="rounded-xl border border-white/[0.07] bg-black/35 p-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-slate-100">
                              {m.name}
                            </span>
                            <span className="ml-2 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-200 ring-1 ring-inset ring-emerald-400/30">
                              {m.profession}
                            </span>
                          </div>
                          <span className="text-[11px] font-bold text-slate-200 tabular-nums">
                            Trung thành {m.loyalty}%
                          </span>
                        </div>

                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                          <div
                            className={`h-full rounded-full ${getLoyaltyBarColor(m.loyalty)}`}
                            style={{ width: `${Math.min(100, Math.max(0, m.loyalty))}%` }}
                          />
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
                          {m.ability && (
                            <span className="rounded bg-amber-500/14 px-2 py-0.5 text-amber-200">
                              Dị năng: {m.ability}
                            </span>
                          )}
                          {m.status && (
                            <span className="text-slate-400">{m.status}</span>
                          )}
                        </div>
                        {m.note && (
                          <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                            {m.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed text-slate-400">
                    Chưa chiêu mộ nhân lực nào. Hãy tìm kiếm Bác sĩ phẫu thuật, Kỹ sư cơ khí, Xạ thủ bắn tỉa, Đầu bếp hoặc Dị năng giả hỗ trợ để củng cố căn cứ.
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer Quick Actions */}
        {onInjectAction && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] bg-[#10151c] px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {!isHardcoreMode && (
                <button
                  type="button"
                  onClick={() =>
                    handleQuickAction(
                      'Kiểm tra kho Tinh Hạch hiện có, hấp thụ năng lượng rèn luyện dị năng và đánh giá tiến độ đột phá cấp tiếp theo.',
                    )
                  }
                  className="rounded-lg bg-amber-500/16 px-2.5 py-1.5 text-[11px] font-semibold text-amber-100 ring-1 ring-inset ring-amber-400/30 transition-colors hover:bg-amber-500/25"
                >
                  Hấp thụ Tinh Hạch
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  handleQuickAction(
                    'Kiểm kê toàn bộ lương thực, nước sạch, xăng dầu, thuốc kháng sinh, đạn dược và rà soát 4 hạng mục phòng thủ căn cứ cùng tình trạng xe bọc thép trước chu kỳ thiên tai kế tiếp.',
                  )
                }
                className="rounded-lg bg-emerald-500/16 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-100 ring-1 ring-inset ring-emerald-400/30 transition-colors hover:bg-emerald-500/25"
              >
                Kiểm kê Căn cứ &amp; Vật tư
              </button>
              <button
                type="button"
                onClick={() =>
                  handleQuickAction(
                    'Tổ chức đội trinh sát ra ngoài vơ vét vật tư khan hiếm, săn tang thi biến dị hoặc tìm chiêu mộ nhân tài chuyên môn về căn cứ.',
                  )
                }
                className="rounded-lg bg-sky-500/16 px-2.5 py-1.5 text-[11px] font-semibold text-sky-100 ring-1 ring-inset ring-sky-400/30 transition-colors hover:bg-sky-500/25"
              >
                Trinh sát &amp; Vơ vét
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-slate-300 hover:bg-white/[0.12] hover:text-white"
            >
              Đóng
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
