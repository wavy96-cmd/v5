import type {
  ApocalypseSubMode,
  MvuApocalypseAbilityItem,
  MvuApocalypseBase,
  MvuApocalypseCrystalCores,
  MvuApocalypseDisaster,
  MvuApocalypseEvolutionTier,
  MvuApocalypseMember,
  MvuApocalypseMeta,
  MvuApocalypseSpaceStorage,
  MvuApocalypseSupplies,
  MvuApocalypseVehicle,
} from '../types/ark';

function cleanStr(val: unknown, maxLen = 220): string {
  if (typeof val !== 'string') {
    if (typeof val === 'number' && Number.isFinite(val)) return String(val);
    return '';
  }
  const s = val.replace(/\s+/g, ' ').trim();
  return s.length > maxLen ? `${s.slice(0, maxLen - 1)}…` : s;
}

function clampNum(val: unknown, fallback: number, min = 0, max = 100): number {
  const n =
    typeof val === 'number'
      ? val
      : typeof val === 'string'
        ? Number(val.replace(/[^\d.-]/g, ''))
        : NaN;
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function normalizeKey(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function normalizeApocalypseSubMode(
  raw: unknown,
): ApocalypseSubMode | undefined {
  const s = cleanStr(raw, 60).toLowerCase();
  if (!s) return undefined;
  if (
    s === 'ability_evolution' ||
    /(?:chế\s*độ\s*1|che\s*do\s*1|mode\s*1|dị\s*năng\s*đa\s*hệ|săn\s*tinh\s*hạch|ability)/i.test(
      s,
    )
  ) {
    return 'ability_evolution';
  }
  if (
    s === 'hardcore_survival' ||
    /(?:chế\s*độ\s*2|che\s*do\s*2|mode\s*2|sinh\s*tồn\s*khắc\s*nghiệt|thiên\s*tai\s*kép|hardcore|survival)/i.test(
      s,
    )
  ) {
    return 'hardcore_survival';
  }
  if (
    s === 'hybrid_base' ||
    /(?:chế\s*độ\s*3|che\s*do\s*3|mode\s*3|tổng\s*hợp|xây\s*dựng\s*căn\s*cứ|hybrid)/i.test(
      s,
    )
  ) {
    return 'hybrid_base';
  }
  return undefined;
}

export function normalizeApocalypseTier(
  raw: unknown,
  subMode?: ApocalypseSubMode,
): MvuApocalypseEvolutionTier {
  const s = cleanStr(raw, 60);
  if (/(?:người\s*thường|nguoi\s*thuong|phàm\s*nhân|chưa\s*thức\s*tỉnh|không\s*dị\s*năng|human|normal)/i.test(s)) {
    return 'Người thường';
  }
  if (/(?:cấp\s*7|cap\s*7|thất\s*giai|bán\s*thần|\btier\s*7\b|\blv\.?\s*7\b)/i.test(s)) {
    return 'Cấp 7';
  }
  if (/(?:cấp\s*6|cap\s*6|lục\s*giai|\btier\s*6\b|\blv\.?\s*6\b)/i.test(s)) {
    return 'Cấp 6';
  }
  if (/(?:cấp\s*5|cap\s*5|ngũ\s*giai|\btier\s*5\b|\blv\.?\s*5\b)/i.test(s)) {
    return 'Cấp 5';
  }
  if (/(?:cấp\s*4|cap\s*4|tứ\s*giai|\btier\s*4\b|\blv\.?\s*4\b)/i.test(s)) {
    return 'Cấp 4';
  }
  if (/(?:cấp\s*3|cap\s*3|tam\s*giai|\btier\s*3\b|\blv\.?\s*3\b)/i.test(s)) {
    return 'Cấp 3';
  }
  if (/(?:cấp\s*2|cap\s*2|nhị\s*giai|\btier\s*2\b|\blv\.?\s*2\b)/i.test(s)) {
    return 'Cấp 2';
  }
  if (/(?:cấp\s*1|cap\s*1|nhất\s*giai|sơ\s*cấp|\btier\s*1\b|\blv\.?\s*1\b)/i.test(s)) {
    return 'Cấp 1';
  }
  return subMode === 'hardcore_survival' ? 'Người thường' : 'Cấp 1';
}

function sanitizeStringArray(raw: unknown, maxItems = 12, maxLen = 80): string[] {
  if (!Array.isArray(raw)) {
    if (typeof raw === 'string' && raw.trim()) {
      return raw
        .split(/[,;·•\n]+/)
        .map((s) => cleanStr(s, maxLen))
        .filter(Boolean)
        .slice(0, maxItems);
    }
    return [];
  }
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    const s = cleanStr(item, maxLen);
    if (!s) continue;
    const k = normalizeKey(s);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(s);
    if (out.length >= maxItems) break;
  }
  return out;
}

function sanitizeAbilities(raw: unknown): MvuApocalypseAbilityItem[] {
  if (!Array.isArray(raw)) return [];
  const out: MvuApocalypseAbilityItem[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (typeof item === 'string') {
      const name = cleanStr(item, 90);
      if (!name) continue;
      const key = normalizeKey(name);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      out.push({ name, element: 'Dị năng' });
      continue;
    }
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const name = cleanStr(rec.name ?? rec.title ?? rec.ability, 90);
    if (!name) continue;
    const key = normalizeKey(name);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const element =
      cleanStr(rec.element ?? rec.category ?? rec.type ?? rec.system, 60) ||
      'Dị năng';
    const tier = cleanStr(rec.tier ?? rec.level ?? rec.rank, 40);
    const note = cleanStr(rec.note ?? rec.effect ?? rec.description, 200);
    out.push({
      name,
      element,
      ...(tier ? { tier } : {}),
      ...(note ? { note } : {}),
    });
    if (out.length >= 12) break;
  }
  return out;
}

function sanitizeSpaceStorage(
  raw: unknown,
): MvuApocalypseSpaceStorage | undefined {
  if (!raw || typeof raw !== 'object') {
    if (typeof raw === 'string' && raw.trim()) {
      return {
        active: !/(?:chưa\s*có|không\s*có|none|false)/i.test(raw),
        summary: cleanStr(raw, 180),
      };
    }
    return undefined;
  }
  const rec = raw as Record<string, unknown>;
  const capacityLabel = cleanStr(
    rec.capacityLabel ?? rec.capacity ?? rec.volume ?? rec.size,
    80,
  );
  const summary = cleanStr(rec.summary ?? rec.note ?? rec.status, 180);
  const items = sanitizeStringArray(rec.items ?? rec.storedItems ?? rec.contents, 14, 70);
  const active =
    typeof rec.active === 'boolean'
      ? rec.active
      : Boolean(capacityLabel || items.length > 0 || (summary && !/chưa|không/i.test(summary)));
  if (!active && !capacityLabel && !summary && items.length === 0) {
    return undefined;
  }
  return {
    active,
    ...(capacityLabel ? { capacityLabel } : {}),
    ...(summary ? { summary } : {}),
    ...(items.length > 0 ? { items } : {}),
  };
}

function sanitizeCrystalCores(
  raw: unknown,
): MvuApocalypseCrystalCores | undefined {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    const count = Math.max(0, Math.round(raw));
    return {
      totalCount: count,
      summary: `${count} Tinh Hạch`,
    };
  }
  if (typeof raw === 'string' && raw.trim()) {
    const s = cleanStr(raw, 160);
    const match = s.match(/\d+/);
    return {
      ...(match ? { totalCount: Number(match[0]) } : {}),
      summary: s,
    };
  }
  if (!raw || typeof raw !== 'object') return undefined;
  const rec = raw as Record<string, unknown>;
  const rawTotal =
    typeof rec.totalCount === 'number'
      ? rec.totalCount
      : typeof rec.count === 'number'
        ? rec.count
        : typeof rec.total === 'number'
          ? rec.total
          : undefined;
  const totalCount =
    rawTotal !== undefined && Number.isFinite(rawTotal)
      ? Math.max(0, Math.round(rawTotal))
      : undefined;
  const breakdown = cleanStr(rec.breakdown ?? rec.detail ?? rec.note, 180);
  const summary =
    cleanStr(rec.summary ?? rec.label, 120) ||
    (totalCount !== undefined ? `${totalCount} Tinh Hạch` : breakdown);
  if (!summary && totalCount === undefined && !breakdown) return undefined;
  return {
    ...(totalCount !== undefined ? { totalCount } : {}),
    summary: summary || '0 Tinh Hạch',
    ...(breakdown ? { breakdown } : {}),
  };
}

function sanitizeBase(raw: unknown): MvuApocalypseBase | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const rec = raw as Record<string, unknown>;
  const name = cleanStr(rec.name ?? rec.title ?? rec.baseName, 100);
  const location = cleanStr(rec.location ?? rec.area ?? rec.address, 100);
  const levelLabel = cleanStr(rec.levelLabel ?? rec.level ?? rec.tier, 60);
  const wallLevel = cleanStr(
    rec.wallLevel ?? rec.wall ?? rec.defenseWall ?? rec.tuongRao,
    90,
  );
  const powerWaterLevel = cleanStr(
    rec.powerWaterLevel ?? rec.powerWater ?? rec.utilities ?? rec.dienNuoc,
    90,
  );
  const hydroponicsLevel = cleanStr(
    rec.hydroponicsLevel ?? rec.hydroponics ?? rec.farm ?? rec.thuyCanh,
    90,
  );
  const armoryWorkshopLevel = cleanStr(
    rec.armoryWorkshopLevel ?? rec.armoryWorkshop ?? rec.armory ?? rec.workshop ?? rec.khoVuKhi,
    90,
  );
  const note = cleanStr(rec.note ?? rec.status ?? rec.summary, 200);
  const defenseScore =
    rec.defenseScore !== undefined || rec.defense !== undefined
      ? clampNum(rec.defenseScore ?? rec.defense, 50, 0, 100)
      : undefined;

  if (
    !name &&
    !levelLabel &&
    !wallLevel &&
    !powerWaterLevel &&
    !hydroponicsLevel &&
    !armoryWorkshopLevel &&
    !note
  ) {
    return undefined;
  }

  return {
    name: name || 'Điểm Trú Ẩn Tạm Thời',
    ...(location ? { location } : {}),
    levelLabel: levelLabel || 'Cấp 1 · Sơ Khởi',
    ...(defenseScore !== undefined ? { defenseScore } : {}),
    wallLevel: wallLevel || 'Chưa gia cố',
    powerWaterLevel: powerWaterLevel || 'Dự phòng thủ công',
    hydroponicsLevel: hydroponicsLevel || 'Chưa triển khai',
    armoryWorkshopLevel: armoryWorkshopLevel || 'Bàn sửa chữa cơ bản',
    ...(note ? { note } : {}),
  };
}

function sanitizeVehicle(raw: unknown): MvuApocalypseVehicle | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const rec = raw as Record<string, unknown>;
  const name = cleanStr(rec.name ?? rec.model ?? rec.vehicleName, 100);
  const kind = cleanStr(rec.kind ?? rec.type, 60);
  const armorLevel = cleanStr(rec.armorLevel ?? rec.armor ?? rec.grade, 80);
  const upgrades = sanitizeStringArray(rec.upgrades ?? rec.mods ?? rec.modules, 10, 70);
  const status = cleanStr(rec.status ?? rec.condition, 90);
  const note = cleanStr(rec.note ?? rec.summary, 180);
  const fuelPct =
    rec.fuelPct !== undefined || rec.fuel !== undefined
      ? clampNum(rec.fuelPct ?? rec.fuel, 60, 0, 100)
      : undefined;
  const durabilityPct =
    rec.durabilityPct !== undefined || rec.durability !== undefined
      ? clampNum(rec.durabilityPct ?? rec.durability, 80, 0, 100)
      : undefined;

  if (!name && !armorLevel && upgrades.length === 0 && !status && !note) {
    return undefined;
  }

  return {
    name: name || 'Xe Bọc Thép Cải Tiến',
    ...(kind ? { kind } : {}),
    ...(armorLevel ? { armorLevel } : {}),
    ...(fuelPct !== undefined ? { fuelPct } : {}),
    ...(durabilityPct !== undefined ? { durabilityPct } : {}),
    ...(upgrades.length > 0 ? { upgrades } : {}),
    ...(status ? { status } : {}),
    ...(note ? { note } : {}),
  };
}

function sanitizeSupplies(raw: unknown): MvuApocalypseSupplies | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const rec = raw as Record<string, unknown>;
  const food = cleanStr(rec.food ?? rec.luongThuc ?? rec.rations, 80);
  const water = cleanStr(rec.water ?? rec.nuocSach ?? rec.cleanWater, 80);
  const fuel = cleanStr(rec.fuel ?? rec.xangDau ?? rec.gasoline, 80);
  const medicine = cleanStr(
    rec.medicine ?? rec.thuoc ?? rec.antibiotics ?? rec.medical,
    80,
  );
  const ammo = cleanStr(rec.ammo ?? rec.danDuoc ?? rec.ammunition, 80);

  if (!food && !water && !fuel && !medicine && !ammo) return undefined;
  return {
    food: food || 'Chưa kiểm kê',
    water: water || 'Chưa kiểm kê',
    fuel: fuel || 'Chưa kiểm kê',
    medicine: medicine || 'Chưa kiểm kê',
    ammo: ammo || 'Chưa kiểm kê',
  };
}

function sanitizeDisaster(raw: unknown): MvuApocalypseDisaster | undefined {
  if (typeof raw === 'string' && raw.trim()) {
    return {
      currentOrNext: cleanStr(raw, 120),
    };
  }
  if (!raw || typeof raw !== 'object') return undefined;
  const rec = raw as Record<string, unknown>;
  const currentOrNext = cleanStr(
    rec.currentOrNext ?? rec.name ?? rec.event ?? rec.cycle ?? rec.active,
    120,
  );
  const countdown = cleanStr(rec.countdown ?? rec.eta ?? rec.timeLeft, 70);
  const severity = cleanStr(rec.severity ?? rec.level ?? rec.threat, 60);
  const note = cleanStr(rec.note ?? rec.effect ?? rec.warning, 220);
  const preparednessPct =
    rec.preparednessPct !== undefined || rec.preparedness !== undefined
      ? clampNum(rec.preparednessPct ?? rec.preparedness, 40, 0, 100)
      : undefined;

  if (!currentOrNext && !countdown && !note) return undefined;
  return {
    currentOrNext: currentOrNext || 'Chưa ghi nhận dị thường khí hậu',
    ...(countdown ? { countdown } : {}),
    ...(severity ? { severity } : {}),
    ...(preparednessPct !== undefined ? { preparednessPct } : {}),
    ...(note ? { note } : {}),
  };
}

function sanitizeMembers(raw: unknown): MvuApocalypseMember[] {
  if (!Array.isArray(raw)) return [];
  const out: MvuApocalypseMember[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const name = cleanStr(rec.name ?? rec.member ?? rec.npc, 80);
    if (!name) continue;
    const key = normalizeKey(name);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const profession =
      cleanStr(rec.profession ?? rec.role ?? rec.job ?? rec.specialty, 80) ||
      'Thành viên sinh tồn';
    const ability = cleanStr(rec.ability ?? rec.power ?? rec.skill, 90);
    const loyalty = clampNum(rec.loyalty ?? rec.trust ?? rec.trungThanh, 68, 0, 100);
    const status = cleanStr(rec.status ?? rec.condition ?? rec.task, 90);
    const note = cleanStr(rec.note ?? rec.summary, 180);

    out.push({
      name,
      profession,
      ...(ability ? { ability } : {}),
      loyalty,
      ...(status ? { status } : {}),
      ...(note ? { note } : {}),
    });
    if (out.length >= 16) break;
  }
  return out;
}

export function sanitizeMvuApocalypseMeta(
  raw: Record<string, unknown>,
): MvuApocalypseMeta | undefined {
  const subMode = normalizeApocalypseSubMode(
    raw.subMode ?? raw.mode ?? raw.cheDo,
  );
  const evolutionTier = normalizeApocalypseTier(
    raw.evolutionTier ?? raw.tier ?? raw.rank ?? raw.capBac,
    subMode,
  );
  const evolutionNote = cleanStr(
    raw.evolutionNote ?? raw.awakeningNote ?? raw.tierNote,
    180,
  );
  const abilities = sanitizeAbilities(
    raw.abilities ?? raw.powers ?? raw.diNang,
  );
  const spaceStorage = sanitizeSpaceStorage(
    raw.spaceStorage ?? raw.spatialStorage ?? raw.khongGianTruVat,
  );
  const crystalCores = sanitizeCrystalCores(
    raw.crystalCores ?? raw.cores ?? raw.tinhHach,
  );
  const base = sanitizeBase(raw.base ?? raw.shelter ?? raw.canCu);
  const vehicle = sanitizeVehicle(
    raw.vehicle ?? raw.armoredVehicle ?? raw.xeBocThep,
  );
  const supplies = sanitizeSupplies(raw.supplies ?? raw.stockpile ?? raw.vatTu);
  const disaster = sanitizeDisaster(
    raw.disaster ?? raw.disasterCycle ?? raw.thienTai,
  );
  const members = sanitizeMembers(
    raw.members ?? raw.roster ?? raw.squad ?? raw.nhanLuc,
  );
  const storyDate = cleanStr(raw.storyDate ?? raw.dayLabel ?? raw.date, 90);
  const headline = cleanStr(raw.headline ?? raw.statusNote ?? raw.news, 240);

  const hasContent =
    Boolean(
      subMode ||
        raw.evolutionTier ||
        raw.tier ||
        evolutionNote ||
        spaceStorage ||
        crystalCores ||
        base ||
        vehicle ||
        supplies ||
        disaster ||
        storyDate ||
        headline,
    ) ||
    abilities.length > 0 ||
    members.length > 0;

  if (!hasContent) return undefined;

  return {
    ...(subMode ? { subMode } : {}),
    evolutionTier,
    ...(evolutionNote ? { evolutionNote } : {}),
    ...(abilities.length > 0 ? { abilities } : {}),
    ...(spaceStorage ? { spaceStorage } : {}),
    ...(crystalCores ? { crystalCores } : {}),
    ...(base ? { base } : {}),
    ...(vehicle ? { vehicle } : {}),
    ...(supplies ? { supplies } : {}),
    ...(disaster ? { disaster } : {}),
    ...(members.length > 0 ? { members } : {}),
    ...(storyDate ? { storyDate } : {}),
    ...(headline ? { headline } : {}),
  };
}

function mergeByKey<T>(
  prev: T[] | undefined,
  inc: T[] | undefined,
  getKey: (item: T) => string,
  mergeItem: (oldItem: T, newItem: T) => T,
  maxItems: number,
): T[] | undefined {
  const prevList = Array.isArray(prev) ? prev : [];
  const incList = Array.isArray(inc) ? inc : [];
  if (prevList.length === 0 && incList.length === 0) return undefined;
  if (incList.length === 0) return prevList.slice(0, maxItems);
  if (prevList.length === 0) return incList.slice(0, maxItems);

  const map = new Map<string, T>();
  const order: string[] = [];
  for (const item of prevList) {
    const k = getKey(item);
    if (!k) continue;
    map.set(k, item);
    order.push(k);
  }
  for (const item of incList) {
    const k = getKey(item);
    if (!k) continue;
    const existing = map.get(k);
    if (existing) {
      map.set(k, mergeItem(existing, item));
    } else {
      map.set(k, item);
      order.push(k);
    }
  }
  return order
    .map((k) => map.get(k))
    .filter((v): v is T => Boolean(v))
    .slice(0, maxItems);
}

function mergeUniqueStrings(
  prev?: string[],
  inc?: string[],
  maxItems = 14,
): string[] | undefined {
  const merged = [...(prev || []), ...(inc || [])];
  if (merged.length === 0) return undefined;
  const out: string[] = [];
  const seen = new Set<string>();
  for (const s of merged) {
    const k = normalizeKey(s);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(s);
    if (out.length >= maxItems) break;
  }
  return out;
}

export function mergeMvuApocalypseMeta(
  prev?: MvuApocalypseMeta,
  incoming?: MvuApocalypseMeta,
): MvuApocalypseMeta | undefined {
  if (!prev && !incoming) return undefined;
  if (!prev) return incoming;
  if (!incoming) return prev;

  const abilities = mergeByKey(
    prev.abilities,
    incoming.abilities,
    (a) => normalizeKey(a.name),
    (oldItem, newItem) => ({
      name: newItem.name || oldItem.name,
      element: newItem.element || oldItem.element,
      tier: newItem.tier || oldItem.tier,
      note: newItem.note || oldItem.note,
    }),
    12,
  );

  const members = mergeByKey(
    prev.members,
    incoming.members,
    (m) => normalizeKey(m.name),
    (oldItem, newItem) => ({
      name: newItem.name || oldItem.name,
      profession: newItem.profession || oldItem.profession,
      ability: newItem.ability || oldItem.ability,
      loyalty: Number.isFinite(newItem.loyalty) ? newItem.loyalty : oldItem.loyalty,
      status: newItem.status || oldItem.status,
      note: newItem.note || oldItem.note,
    }),
    16,
  );

  const mergedSpace: MvuApocalypseSpaceStorage | undefined =
    prev.spaceStorage || incoming.spaceStorage
      ? {
          active:
            incoming.spaceStorage?.active ?? prev.spaceStorage?.active ?? false,
          ...(incoming.spaceStorage?.capacityLabel || prev.spaceStorage?.capacityLabel
            ? {
                capacityLabel:
                  incoming.spaceStorage?.capacityLabel ||
                  prev.spaceStorage?.capacityLabel,
              }
            : {}),
          ...(incoming.spaceStorage?.summary || prev.spaceStorage?.summary
            ? {
                summary:
                  incoming.spaceStorage?.summary || prev.spaceStorage?.summary,
              }
            : {}),
          ...(incoming.spaceStorage?.items && incoming.spaceStorage.items.length > 0
            ? { items: incoming.spaceStorage.items }
            : prev.spaceStorage?.items && prev.spaceStorage.items.length > 0
              ? { items: prev.spaceStorage.items }
              : {}),
        }
      : undefined;

  const mergedCores: MvuApocalypseCrystalCores | undefined =
    incoming.crystalCores || prev.crystalCores
      ? {
          ...(incoming.crystalCores?.totalCount !== undefined
            ? { totalCount: incoming.crystalCores.totalCount }
            : prev.crystalCores?.totalCount !== undefined
              ? { totalCount: prev.crystalCores.totalCount }
              : {}),
          summary:
            incoming.crystalCores?.summary || prev.crystalCores?.summary || '0 Tinh Hạch',
          ...(incoming.crystalCores?.breakdown || prev.crystalCores?.breakdown
            ? {
                breakdown:
                  incoming.crystalCores?.breakdown || prev.crystalCores?.breakdown,
              }
            : {}),
        }
      : undefined;

  const mergedBase: MvuApocalypseBase | undefined =
    prev.base || incoming.base
      ? {
          name: incoming.base?.name || prev.base?.name || 'Điểm Trú Ẩn',
          ...(incoming.base?.location || prev.base?.location
            ? { location: incoming.base?.location || prev.base?.location }
            : {}),
          levelLabel:
            incoming.base?.levelLabel || prev.base?.levelLabel || 'Cấp 1 · Sơ Khởi',
          ...(incoming.base?.defenseScore !== undefined
            ? { defenseScore: incoming.base.defenseScore }
            : prev.base?.defenseScore !== undefined
              ? { defenseScore: prev.base.defenseScore }
              : {}),
          wallLevel: incoming.base?.wallLevel || prev.base?.wallLevel || 'Chưa gia cố',
          powerWaterLevel:
            incoming.base?.powerWaterLevel ||
            prev.base?.powerWaterLevel ||
            'Dự phòng thủ công',
          hydroponicsLevel:
            incoming.base?.hydroponicsLevel ||
            prev.base?.hydroponicsLevel ||
            'Chưa triển khai',
          armoryWorkshopLevel:
            incoming.base?.armoryWorkshopLevel ||
            prev.base?.armoryWorkshopLevel ||
            'Bàn sửa chữa cơ bản',
          ...(incoming.base?.note || prev.base?.note
            ? { note: incoming.base?.note || prev.base?.note }
            : {}),
        }
      : undefined;

  const mergedVehicleUpgrades = mergeUniqueStrings(
    prev.vehicle?.upgrades,
    incoming.vehicle?.upgrades,
    10,
  );
  const mergedVehicle: MvuApocalypseVehicle | undefined =
    prev.vehicle || incoming.vehicle
      ? {
          name: incoming.vehicle?.name || prev.vehicle?.name || 'Xe Bọc Thép',
          ...(incoming.vehicle?.kind || prev.vehicle?.kind
            ? { kind: incoming.vehicle?.kind || prev.vehicle?.kind }
            : {}),
          ...(incoming.vehicle?.armorLevel || prev.vehicle?.armorLevel
            ? { armorLevel: incoming.vehicle?.armorLevel || prev.vehicle?.armorLevel }
            : {}),
          ...(incoming.vehicle?.fuelPct !== undefined
            ? { fuelPct: incoming.vehicle.fuelPct }
            : prev.vehicle?.fuelPct !== undefined
              ? { fuelPct: prev.vehicle.fuelPct }
              : {}),
          ...(incoming.vehicle?.durabilityPct !== undefined
            ? { durabilityPct: incoming.vehicle.durabilityPct }
            : prev.vehicle?.durabilityPct !== undefined
              ? { durabilityPct: prev.vehicle.durabilityPct }
              : {}),
          ...(mergedVehicleUpgrades && mergedVehicleUpgrades.length > 0
            ? { upgrades: mergedVehicleUpgrades }
            : {}),
          ...(incoming.vehicle?.status || prev.vehicle?.status
            ? { status: incoming.vehicle?.status || prev.vehicle?.status }
            : {}),
          ...(incoming.vehicle?.note || prev.vehicle?.note
            ? { note: incoming.vehicle?.note || prev.vehicle?.note }
            : {}),
        }
      : undefined;

  const mergedSupplies: MvuApocalypseSupplies | undefined =
    prev.supplies || incoming.supplies
      ? {
          food: incoming.supplies?.food || prev.supplies?.food || 'Chưa kiểm kê',
          water: incoming.supplies?.water || prev.supplies?.water || 'Chưa kiểm kê',
          fuel: incoming.supplies?.fuel || prev.supplies?.fuel || 'Chưa kiểm kê',
          medicine:
            incoming.supplies?.medicine || prev.supplies?.medicine || 'Chưa kiểm kê',
          ammo: incoming.supplies?.ammo || prev.supplies?.ammo || 'Chưa kiểm kê',
        }
      : undefined;

  const mergedDisaster: MvuApocalypseDisaster | undefined =
    incoming.disaster || prev.disaster
      ? {
          currentOrNext:
            incoming.disaster?.currentOrNext ||
            prev.disaster?.currentOrNext ||
            'Ổn định tạm thời',
          ...(incoming.disaster?.countdown || prev.disaster?.countdown
            ? { countdown: incoming.disaster?.countdown || prev.disaster?.countdown }
            : {}),
          ...(incoming.disaster?.severity || prev.disaster?.severity
            ? { severity: incoming.disaster?.severity || prev.disaster?.severity }
            : {}),
          ...(incoming.disaster?.preparednessPct !== undefined
            ? { preparednessPct: incoming.disaster.preparednessPct }
            : prev.disaster?.preparednessPct !== undefined
              ? { preparednessPct: prev.disaster.preparednessPct }
              : {}),
          ...(incoming.disaster?.note || prev.disaster?.note
            ? { note: incoming.disaster?.note || prev.disaster?.note }
            : {}),
        }
      : undefined;

  return {
    ...(incoming.subMode || prev.subMode
      ? { subMode: incoming.subMode || prev.subMode }
      : {}),
    evolutionTier: incoming.evolutionTier || prev.evolutionTier,
    ...(incoming.evolutionNote || prev.evolutionNote
      ? { evolutionNote: incoming.evolutionNote || prev.evolutionNote }
      : {}),
    ...(abilities && abilities.length > 0 ? { abilities } : {}),
    ...(mergedSpace ? { spaceStorage: mergedSpace } : {}),
    ...(mergedCores ? { crystalCores: mergedCores } : {}),
    ...(mergedBase ? { base: mergedBase } : {}),
    ...(mergedVehicle ? { vehicle: mergedVehicle } : {}),
    ...(mergedSupplies ? { supplies: mergedSupplies } : {}),
    ...(mergedDisaster ? { disaster: mergedDisaster } : {}),
    ...(members && members.length > 0 ? { members } : {}),
    ...(incoming.storyDate || prev.storyDate
      ? { storyDate: incoming.storyDate || prev.storyDate }
      : {}),
    ...(incoming.headline || prev.headline
      ? { headline: incoming.headline || prev.headline }
      : {}),
  };
}
