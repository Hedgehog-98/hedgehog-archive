const pad = (n: number) => String(n).padStart(2, '0');

/** 2026-12-16 */
export function formatDate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** 2026.12.16 */
export function formatDateDots(date: Date): string {
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
}

/** 2026 / 12 — 用于列表短日期 */
export function formatShort(date: Date): string {
  return `${String(date.getMonth() + 1).padStart(2, '0')} / ${String(date.getDate()).padStart(2, '0')}`;
}

/** 中文长日期：2026年12月16日 */
export function formatLong(date: Date): string {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}
