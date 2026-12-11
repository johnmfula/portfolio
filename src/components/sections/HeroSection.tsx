import { motion } from 'framer-motion';
import {
  // Uncomment ArrowRight when restoring "Work with John" CTA:
  // ArrowRight,
  Code2,
  MapPin,
  Smartphone,
  Terminal,
  Webhook,
} from 'lucide-react';
import { HERO_CONTENT, SITE_META } from '@/data/portfolioData';
import { scrollToSection } from '@/utils/scroll';

const badgeIcons = {
  code: Code2,
  smartphone: Smartphone,
  webhook: Webhook,
};

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32"
    >
      {/* Subtle architectural grid and ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-arch-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_45%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[460px] w-[780px] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-0 h-[340px] w-[340px] rounded-full bg-cyan-glow/[0.06] blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Text Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-accent"
            >
              {/* Temporarily disabled commercial availability indicator:
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{SITE_META.availability}</span>
              */}
              <span>{SITE_META.role}</span>
              <span className="text-accent/40" aria-hidden="true">
                •
              </span>
              <span className="inline-flex items-center gap-1 text-ink-secondary">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {SITE_META.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06 }}
              className="mt-6 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {HERO_CONTENT.headlineLead}{' '}
              <span className="bg-gradient-to-r from-accent via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                {HERO_CONTENT.headlineAccent}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              {HERO_CONTENT.leadParagraph}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.16 }}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base"
            >
              {HERO_CONTENT.supportingParagraph}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.22 }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              {/* Temporarily disabled commercial "Work with John" CTA:
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-ink shadow-lg shadow-accent/20 transition hover:bg-emerald-300 active:scale-[0.98]"
              >
                Work with John
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              */}
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-accent/40 hover:bg-white/[0.07]"
              >
                Explore Selected Work
              </button>
            </motion.div>

            {/* Genuine Key Metrics (original 3-column class when Happy Clients stat is enabled: max-w-xl grid-cols-3) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-10 grid max-w-md grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:gap-8"
            >
              {HERO_CONTENT.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-extrabold tracking-tight text-ink tabular-nums sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Portrait Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[380px] sm:max-w-[430px] lg:max-w-none">
              {/* Soft emerald rim halo */}
              <div
                className="pointer-events-none absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-accent/35 via-white/10 to-cyan-glow/25 opacity-60 blur-xl"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-canvas-elevated p-2.5 shadow-2xl">
                <div className="relative overflow-hidden rounded-[1.35rem]">
                  <img
                    src={SITE_META.portrait.src}
                    alt={SITE_META.portrait.alt}
                    width={SITE_META.portrait.width}
                    height={SITE_META.portrait.height}
                    fetchPriority="high"
                    className="aspect-square w-full object-cover object-top"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/85 via-canvas/10 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Bottom identity strip inside frame */}
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-canvas/80 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="font-display text-sm font-bold text-ink">{SITE_META.name}</p>
                      <p className="font-mono text-[11px] text-accent">
                        Senior Software Developer · Probase
                      </p>
                    </div>
                    <span
                      title="Full-Stack & Systems Engineering"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-gradient-to-br from-accent/20 via-accent/10 to-transparent text-accent shadow-[0_0_18px_rgba(34,231,161,0.18)]"
                    >
                      <Terminal className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean capability pills underneath frame (responsive, zero overflow) */}
              <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
                {HERO_CONTENT.floatingBadges.map((item) => {
                  const Icon = badgeIcons[item.icon];
                  return (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-canvas-elevated/90 px-3.5 py-2 text-xs font-medium text-ink-secondary shadow-md backdrop-blur-md"
                    >
                      <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
