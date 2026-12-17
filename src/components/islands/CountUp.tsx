import { useEffect, useRef, useState } from 'preact/hooks';

interface Props {
  value: number;
  label: string;
}

/**
 * CountUp — client:visible Island
 * SSR 渲染最终值（无 JS 时也能读到正确数字），可见时用 requestAnimationFrame 从 0 滚动到目标。
 * 尊重 prefers-reduced-motion。
 */
export default function CountUp({ value, label }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const run = () => {
      if (started.current) return;
      started.current = true;
      const duration = 900;
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(Math.round(eased * value));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    setDisplay(0);
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        run();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  const text = String(display).padStart(2, '0');

  return (
    <div class="hero__meta-item">
      <span class="hero__meta-num" ref={ref} role="img" aria-label={`${value}`}>
        {text}
      </span>
      <span class="caption">{label}</span>
    </div>
  );
}
