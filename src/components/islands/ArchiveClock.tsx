import { useEffect, useState } from 'preact/hooks';

/**
 * ArchiveClock — client:load Island
 * SSR 渲染确定性占位 '--:--:--'，挂载后显示本地时间，避免 hydration 不匹配。
 * 一处交互：点击在「本地时间 / UTC」间切换。
 */
export default function ArchiveClock() {
  const [now, setNow] = useState<Date | null>(null);
  const [utc, setUtc] = useState(false);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const label = (d: Date) => {
    const p = (n: number) => String(n).padStart(2, '0');
    if (utc) {
      return `${p(d.getUTCHours())}:${p(d.getUTCMinutes())}:${p(d.getUTCSeconds())} UTC`;
    }
    return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())} LOCAL`;
  };

  return (
    <button
      type="button"
      class="island-clock"
      onClick={() => setUtc((v) => !v)}
      aria-label="切换本地时间与 UTC"
      title="点击切换本地时间 / UTC"
    >
      <span class="island-clock__dot" aria-hidden="true" />
      <time class="island-clock__time">{now ? label(now) : '--:--:-- LOCAL'}</time>
    </button>
  );
}
