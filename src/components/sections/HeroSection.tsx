import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { CountUp } from '@/components/ui/CountUp';

function LivePracticeValue({ reduced }: { reduced: boolean }) {
  const [value, setValue] = useState(2.4);
  const [change, setChange] = useState(0);
  const currentValueRef = useRef(2.4);

  useEffect(() => {
    let flashTimeout: number | undefined;

    const interval = window.setInterval(() => {
      const direction = Math.random() > 0.48 ? 1 : -1;
      const currentValue = currentValueRef.current;
      const nextValue = Math.max(-4.9, Math.min(6.0, currentValue + direction * (0.1 + Math.random() * 0.3)));
      const difference = Number((nextValue - currentValue).toFixed(1));
      currentValueRef.current = nextValue;
      setValue(nextValue);
      setChange(difference > 0 ? 1 : -1);
      window.clearTimeout(flashTimeout);
      flashTimeout = window.setTimeout(() => setChange(0), reduced ? 0 : 280);
    }, 2400);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(flashTimeout);
    };
  }, [reduced]);

  const positive = value >= 0;
  const display = `${positive ? '+' : ''}${value.toFixed(1)}%`;

  return (
    <motion.div
      className="inline-flex h-7 items-center overflow-hidden rounded-md px-1.5 -ml-1.5"
      animate={{
        backgroundColor: change > 0
          ? 'rgba(34, 197, 94, 0.12)'
          : change < 0
            ? 'rgba(239, 68, 68, 0.12)'
            : 'rgba(0, 0, 0, 0)',
      }}
      transition={{ duration: reduced ? 0 : 0.28 }}
      aria-live="polite"
      aria-atomic="true"
    >
      <motion.span
        key={display}
        className={`font-mono text-lg font-semibold tabular-nums ${
          positive ? 'text-[var(--color-chart-green)]' : 'text-[var(--color-chart-red)]'
        }`}
        initial={reduced ? false : { y: change >= 0 ? '100%' : '-100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.22, ease: 'easeOut' }}
      >
        {display}
      </motion.span>
    </motion.div>
  );
}

// Animated candlestick chart using canvas for continuous smooth animation
function LiveCandleChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Responsive sizing
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    interface Candle {
      x: number;
      open: number;
      close: number;
      high: number;
      low: number;
      age: number; // 0–1, used to animate entry
    }

    const W = () => canvas.getBoundingClientRect().width;
    const H = () => canvas.getBoundingClientRect().height;

    const candleW = 14;
    const gap = 8;
    const step = candleW + gap;

    // Generate a price-walk of candles
    let basePrice = 55;
    const candles: Candle[] = [];
    const count = Math.floor((W() + 100) / step) + 2;

    for (let i = 0; i < count; i++) {
      const range = 6 + Math.random() * 10;
      const open = basePrice;
      const dir = Math.random() > 0.45 ? 1 : -1;
      const close = open + dir * (2 + Math.random() * 8);
      const high = Math.max(open, close) + Math.random() * range * 0.5;
      const low = Math.min(open, close) - Math.random() * range * 0.5;
      candles.push({ x: i * step, open, close, high, low, age: 1 });
      basePrice = close;
    }

    // Scroll offset drives animation
    let offset = 0;
    let lastTime = 0;
    let animId: number;

    const getColor = () => {
      const style = getComputedStyle(document.documentElement);
      return {
        brand: style.getPropertyValue('--color-brand').trim() || '#7C3AED',
        green: '#22C55E',
        red: '#EF4444',
        grid: style.getPropertyValue('--color-border').trim() || '#E5E7EB',
        text: style.getPropertyValue('--color-text-muted').trim() || '#6B7280',
      };
    };

    const draw = (time: number) => {
      const dt = Math.min(time - lastTime, 50);
      lastTime = time;

      const w = W();
      const h = H();
      ctx.clearRect(0, 0, w, h);

      if (reduced) {
        // Static draw only
      } else {
        offset += dt * 0.03; // pixels per ms
      }

      // If offset exceeds one candle width, shift and add new candle
      while (offset >= step) {
        offset -= step;
        candles.shift();
        // Add new candle at end
        const last = candles[candles.length - 1]!;
        const range = 6 + Math.random() * 10;
        const open2 = last.close;
        const dir = Math.random() > 0.4 ? 1 : -1;
        const close2 = open2 + dir * (2 + Math.random() * 8);
        const high2 = Math.max(open2, close2) + Math.random() * range * 0.5;
        const low2 = Math.min(open2, close2) - Math.random() * range * 0.5;
        candles.push({
          x: (candles.length) * step,
          open: open2, close: close2, high: high2, low: low2,
          age: 0,
        });
      }

      // Determine price range from visible candles
      const allPrices = candles.flatMap(c => [c.high, c.low]);
      const minP = Math.min(...allPrices) - 5;
      const maxP = Math.max(...allPrices) + 5;
      const pRange = maxP - minP;

      const toY = (p: number) => h * 0.1 + (1 - (p - minP) / pRange) * h * 0.78;

      const colors = getColor();
      const latestVisibleIndex = candles.reduce((latest, _candle, index) => {
        const x = index * step - offset;
        return x <= w && x + candleW >= 0 ? index : latest;
      }, -1);

      // Grid lines
      ctx.strokeStyle = colors.grid;
      ctx.lineWidth = 0.5;
      ctx.setLineDash([4, 4]);
      for (let i = 1; i < 4; i++) {
        const y = h * 0.1 + (h * 0.78 / 4) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Price line (closing prices)
      ctx.beginPath();
      ctx.strokeStyle = colors.brand;
      ctx.lineWidth = 1.5;
      candles.forEach((c, i) => {
        const x = i * step - offset + candleW / 2;
        const y = toY(c.close);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Gradient fill below price line
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, `${colors.brand}22`);
      grad.addColorStop(1, `${colors.brand}00`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      candles.forEach((c, i) => {
        const x = i * step - offset + candleW / 2;
        const y = toY(c.close);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      const lastX = (candles.length - 1) * step - offset + candleW / 2;
      ctx.lineTo(lastX, h);
      ctx.lineTo(-offset, h);
      ctx.closePath();
      ctx.fill();

      // Candles
      candles.forEach((c, i) => {
        const x = i * step - offset;
        if (x + candleW < 0 || x > w) return;

        const bull = c.close >= c.open;
        const color = bull ? colors.green : colors.red;

        // Animate age
        c.age = Math.min(1, c.age + dt * 0.004);

        ctx.globalAlpha = c.age;

        const oy = toY(c.open);
        const cy = toY(c.close);
        const hy = toY(c.high);
        const ly = toY(c.low);
        const bodyTop = Math.min(oy, cy);
        const bodyH = Math.max(Math.abs(cy - oy), 2);
        const cx2 = x + candleW / 2;

        if (i === latestVisibleIndex) {
          ctx.shadowColor = color;
          ctx.shadowBlur = reduced ? 4 : 9;
        }

        // Wick
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx2, hy);
        ctx.lineTo(cx2, ly);
        ctx.stroke();

        // Body
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, bodyTop, candleW, bodyH, 2);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.shadowColor = 'transparent';
        ctx.globalAlpha = 1;
      });

      // Right edge fade
      const fadeGrad = ctx.createLinearGradient(w - 40, 0, w, 0);
      const rawBg = getComputedStyle(document.documentElement).getPropertyValue('--color-bg').trim() || '#FAFAF9';
      fadeGrad.addColorStop(0, `${rawBg}00`);
      fadeGrad.addColorStop(1, rawBg);
      ctx.fillStyle = fadeGrad;
      ctx.fillRect(w - 40, 0, 40, h);

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      aria-hidden="true"
      style={{ display: 'block' }}
    />
  );
}

export default function HeroSection() {
  const reduced = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.6, delay, ease: 'easeOut' as const },
  });

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[var(--color-bg)]">
      {/* Gradient blob */}
      <div
        className="absolute top-0 right-0 w-[60vw] h-[60vw] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 70% 30%, var(--color-brand) 0%, transparent 60%)',
          opacity: 0.07,
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 left-0 w-[35vw] h-[35vw] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, var(--color-emerald) 0%, transparent 70%)',
          opacity: 0.06,
          filter: 'blur(60px)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Copy */}
        <div className="flex flex-col gap-6">
          <motion.div {...fadeUp(0.1)}>
            <span className="text-mono text-[var(--color-brand)] inline-flex items-center gap-2">
              <span className="w-6 h-px bg-[var(--color-brand)]" />
              Vasai West · Palghar · Maharashtra
            </span>
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="text-display">
            Learn the market.
            <br />
            <em className="text-[var(--color-brand)] not-italic font-serif italic">
              Skip the noise.
            </em>
          </motion.h1>

          <motion.p {...fadeUp(0.3)} className="text-[var(--color-text-muted)] text-lg leading-relaxed max-w-lg">
            An 8-week beginner course that teaches you how to read charts, assess companies and manage risk — 
            with ₹50,000 of virtual practice capital and NSE-certified trainers.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-brand)] text-white font-semibold hover:opacity-90 transition-opacity"
              onClick={() => trackEvent('click_cta_hero_primary')}
            >
              Reserve a seat
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/course"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--color-border)] font-semibold hover:bg-[var(--color-surface-alt)] transition-colors text-[var(--color-text)]"
              onClick={() => trackEvent('click_cta_hero_secondary')}
            >
              See the 8 modules
            </Link>
          </motion.div>
        </div>

        {/* Right: Live chart */}
        <motion.div
          initial={{ opacity: 0, scale: reduced ? 1 : 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0 : 1, delay: 0.3, ease: 'easeOut' }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-2xl bg-[var(--color-surface)]">
            {/* Chart header */}
            <div className="flex items-center justify-between gap-3 p-4">
              <div>
                <p className="font-mono tracking-[0.06em] text-[var(--color-text-muted)] text-[0.65rem] sm:text-xs mb-0.5 inline-flex items-center gap-2 whitespace-nowrap">
                  <span className={`relative flex h-2 w-2 ${reduced ? '' : 'animate-pulse'}`} aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-chart-green)] opacity-40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-chart-green)]" />
                  </span>
                  Nifty 50 · Live practice
                </p>
                <LivePracticeValue reduced={reduced} />
              </div>
              <div className="flex gap-1">
                {['1D', '1W', '1M'].map((t, i) => (
                  <span key={t} className={`px-2 py-0.5 text-xs rounded font-mono ${i === 1 ? 'bg-[var(--color-brand)] text-white' : 'text-[var(--color-text-muted)]'}`}>{t}</span>
                ))}
              </div>
            </div>
            {/* Canvas chart */}
            <div className="h-56 md:h-72">
              <LiveCandleChart />
            </div>
          </div>

          {/* Floating stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5, ease: 'easeOut' }}
            className="absolute -bottom-3 left-2 sm:-bottom-4 sm:-left-4 bg-[var(--color-surface)]/95 backdrop-blur rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 shadow-lg"
          >
            <p className="text-mono text-[var(--color-text-muted)] mb-1 text-[0.65rem] sm:text-xs">Program fee</p>
            <CountUp
              end={siteConfig.course.fee}
              prefix="₹"
              grouping
              startOnMount
              className="block font-serif text-2xl sm:text-3xl leading-none text-[var(--color-brand)]"
            />
            <span className="mt-2 block h-px w-10 bg-gradient-to-r from-[var(--color-brand)] to-transparent" aria-hidden="true" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5, ease: 'easeOut' }}
            className="absolute -top-2 right-2 sm:-top-4 sm:-right-4 bg-[var(--color-surface)]/95 backdrop-blur rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 shadow-lg"
          >
            <p className="text-mono text-[var(--color-text-muted)] mb-1 text-[0.65rem] sm:text-xs">Virtual capital</p>
            <CountUp
              end={50000}
              prefix="₹"
              grouping
              startOnMount
              className="block font-serif text-2xl sm:text-3xl leading-none text-[var(--color-text)]"
            />
            <span className="mt-2 block h-px w-10 bg-gradient-to-r from-[var(--color-brand)] to-transparent" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
