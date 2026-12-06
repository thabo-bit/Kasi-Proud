import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Sun, Moon, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HERO_SLIDES } from '../data/catalog';

export type CalmTheme = 'mist' | 'mineral' | 'dusk';

interface HeroSectionProps {
  theme: CalmTheme;
  onChangeTheme: (next: CalmTheme) => void;
  onInspectProduct: (productId: string) => void;
}

const THEME_OPTIONS: { id: CalmTheme; label: string; swatch: string; icon: 'sun' | 'layers' | 'moon' }[] = [
  { id: 'mist', label: 'Mist Chalk', swatch: '#2c524d', icon: 'sun' },
  { id: 'mineral', label: 'Mineral Stone', swatch: '#314b5e', icon: 'layers' },
  { id: 'dusk', label: 'Dusk Slate', swatch: '#7fb0a8', icon: 'moon' },
];

const PROOF_METRICS = [
  { value: '240–420 GSM', label: 'Heavyweight Combed Cotton & Fleece' },
  { value: 'R100 – R650', label: 'Honest Direct Kasi Pricing' },
  { value: '9 Core Drops', label: 'Tees, Hoodies, Sets & Headwear' },
  { value: 'Est. 2026', label: 'Designed & Printed in Johannesburg' },
];

export default function HeroSection({
  theme,
  onChangeTheme,
  onInspectProduct,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [imageError, setImageError] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Story & Calm Theme Selector */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl p-6 sm:p-10 lg:col-span-6"
            style={{
              backgroundColor: 'var(--kp-surface)',
              border: '1px solid var(--kp-border)',
            }}
          >
            <div>
              <div
                className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide"
                style={{ color: 'var(--kp-muted)' }}
              >
                <span>Johannesburg, South Africa</span>
                <span aria-hidden="true">·</span>
                <span>Township Streetwear</span>
                <span aria-hidden="true">·</span>
                <span>Est. 2026</span>
              </div>

              <h1
                className="font-display text-balance mt-5 font-semibold tracking-tight"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                  lineHeight: 1.06,
                  color: 'var(--kp-ink)',
                }}
              >
                From Dust To Drip — Crafted for the Kasi.
              </h1>

              <p
                className="mt-5 max-w-[54ch] text-base leading-relaxed"
                style={{ color: 'var(--kp-muted)' }}
              >
                Kasi Proud is an independent local clothing label built from township roots,
                pairing heavyweight 240–420 GSM cotton garments with fearless graphic culture.
                Explore every drop, fabric spec, and colorway in full detail.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
                  style={{
                    backgroundColor: 'var(--kp-accent)',
                    color: 'var(--kp-accent-fg)',
                  }}
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#lookbook"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--kp-elevated)',
                    color: 'var(--kp-ink)',
                    border: '1px solid var(--kp-border)',
                  }}
                >
                  <span>Street Lookbook</span>
                </a>
              </div>
            </div>

            {/* Calm Theme Selector */}
            <div
              className="mt-10 pt-6"
              style={{ borderTop: '1px solid var(--kp-border)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className="text-xs font-medium"
                  style={{ color: 'var(--kp-muted)' }}
                >
                  Atmosphere Palette
                </span>

                <div
                  role="group"
                  aria-label="Select calm color theme"
                  className="inline-flex items-center gap-1 rounded-xl p-1"
                  style={{
                    backgroundColor: 'var(--kp-canvas)',
                    border: '1px solid var(--kp-border)',
                  }}
                >
                  {THEME_OPTIONS.map((opt) => {
                    const active = theme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeTheme(opt.id)}
                        aria-pressed={active}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer"
                        style={{
                          backgroundColor: active ? 'var(--kp-elevated)' : 'transparent',
                          color: active ? 'var(--kp-ink)' : 'var(--kp-muted)',
                          boxShadow: active ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                        }}
                      >
                        {opt.icon === 'sun' && <Sun className="h-3.5 w-3.5" aria-hidden="true" />}
                        {opt.icon === 'layers' && <Layers className="h-3.5 w-3.5" aria-hidden="true" />}
                        {opt.icon === 'moon' && <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Animated Streetwear Lookbook Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex min-h-[420px] flex-col overflow-hidden rounded-2xl lg:col-span-6 lg:min-h-[540px]"
            style={{
              backgroundColor: 'var(--kp-surface)',
              border: '1px solid var(--kp-border)',
            }}
          >
            <div className="relative h-full w-full flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full"
                >
                  {!imageError[current.id] ? (
                    <img
                      src={current.image}
                      alt={current.caption}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImageError((prev) => ({ ...prev, [current.id]: true }))
                      }
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center p-8 text-center"
                      style={{ backgroundColor: 'var(--kp-surface)' }}
                    >
                      <Sparkles className="mb-3 h-8 w-8" style={{ color: 'var(--kp-muted)' }} />
                      <p className="font-display text-lg font-semibold">{current.caption}</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Measured Scrim for 4.5:1 Contrast */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              {/* Bottom Overlay Controls */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-md text-white">
                    <p className="text-xs font-medium text-white/75">
                      {current.context}
                    </p>
                    <p className="font-display mt-1 text-lg font-semibold leading-snug sm:text-xl">
                      {current.caption}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectProduct(current.productId)}
                    className="rounded-lg bg-white/95 px-4 py-2 text-xs font-semibold text-neutral-900 whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-white active:scale-[0.98] cursor-pointer"
                  >
                    Inspect Piece
                  </button>
                </div>

                {/* Progress Bar & Arrows */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-1 items-center gap-2">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        aria-label={`Show lookbook slide ${idx + 1}: ${slide.caption}`}
                        onClick={() => setActiveSlide(idx)}
                        className="h-1 flex-1 overflow-hidden rounded-full bg-white/30 cursor-pointer transition-all"
                      >
                        <span
                          className="block h-full rounded-full bg-white transition-all duration-300"
                          style={{
                            width: idx === activeSlide ? '100%' : '0%',
                            opacity: idx === activeSlide ? 1 : 0,
                          }}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous lookbook frame"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next lookbook frame"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Brand Proof & Spec Strip */}
        <div
          className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4"
          style={{
            backgroundColor: 'var(--kp-border)',
            border: '1px solid var(--kp-border)',
          }}
        >
          {PROOF_METRICS.map((item) => (
            <div
              key={item.value}
              className="px-6 py-5"
              style={{ backgroundColor: 'var(--kp-elevated)' }}
            >
              <p
                className="font-mono-tabular text-lg font-medium tracking-tight"
                style={{ color: 'var(--kp-ink)' }}
              >
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--kp-muted)' }}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
