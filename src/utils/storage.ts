const STORAGE_KEYS = {
  checklist: 'abiba_mps_checklist_v1',
  masteredBullets: 'abiba_mps_mastered_bullets_v1',
} as const;

function readStringSet(key: string): Set<string> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set<string>();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set<string>();
    const valid = parsed.filter((item): item is string => typeof item === 'string');
    return new Set<string>(valid);
  } catch {
    return new Set<string>();
  }
}

function writeStringSet(key: string, values: ReadonlySet<string>): void {
  try {
    window.localStorage.setItem(key, JSON.stringify([...values]));
  } catch {
    // Ignore storage errors in restricted private browsing modes.
  }
}

export function loadChecklistState(): Set<string> {
  return readStringSet(STORAGE_KEYS.checklist);
}

export function saveChecklistState(values: ReadonlySet<string>): void {
  writeStringSet(STORAGE_KEYS.checklist, values);
}

export function loadMasteredBullets(): Set<string> {
  return readStringSet(STORAGE_KEYS.masteredBullets);
}

export function saveMasteredBullets(values: ReadonlySet<string>): void {
  writeStringSet(STORAGE_KEYS.masteredBullets, values);
}
