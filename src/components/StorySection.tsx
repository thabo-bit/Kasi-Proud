import { Layers, Palette, Truck } from 'lucide-react';
import { motion } from 'motion/react';

const CRAFT_PILLARS = [
  {
    icon: Layers,
    title: 'Heavyweight Local Blanks',
    detail:
      'Every tee is cut on 230–260 GSM combed cotton and hoodies on 420 GSM brushed fleece so silhouettes drape cleanly without losing structure.',
  },
  {
    icon: Palette,
    title: 'Multi-Layer Artwork & Embroidery',
    detail:
      'From puff-ink bubble lettering and high-opacity DTF mascots to direct ribbed beanie embroidery, graphics stay sharp wash after wash.',
  },
  {
    icon: Truck,
    title: 'Accessible Community Pricing',
    detail:
      'Built for real local wardrobes: R100 ribbed beanies, R250 heavyweight tees, and R350 hoodies without inflated boutique markups.',
  },
];

export default function StorySection() {
  return (
    <section id="story" className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Narrative Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium" style={{ color: 'var(--kp-muted)' }}>
              03. Brand Ethos · Est. 2026
            </p>
            <h2
              className="font-display text-balance mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: 'var(--kp-ink)' }}
            >
              Pop The Bottle For The Culture
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 text-base leading-relaxed lg:col-span-7"
            style={{ color: 'var(--kp-muted)' }}
          >
            <p>
              Kasi Proud started with a straightforward goal: turn township resilience,
              humor, and neighborhood style into garments people genuinely wear every day.
              Our motto, <strong style={{ color: 'var(--kp-ink)' }}>From Dust To Drip</strong>,
              speaks directly to elevating humble beginnings into polished, unmistakable
              local fashion.
            </p>
            <p>
              Whether it is a crisp white bubble tee layered under a winter balaclava, a
              pastel pink crewneck styled over a collared shirt, or a coordinated nylon
              tracksuit on weekend turf, every release balances calm everyday wearability
              with bold graphic identity.
            </p>
          </motion.div>
        </div>

        {/* Craftsmanship Pillars */}
        <div id="craft" className="mt-14">
          <p className="text-xs font-medium" style={{ color: 'var(--kp-muted)' }}>
            04. Materials & Construction
          </p>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CRAFT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl p-6"
                  style={{
                    backgroundColor: 'var(--kp-surface)',
                    border: '1px solid var(--kp-border)',
                  }}
                >
                  <div
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'var(--kp-elevated)',
                      color: 'var(--kp-accent)',
                      border: '1px solid var(--kp-border)',
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3
                    className="font-display mt-4 text-base font-semibold"
                    style={{ color: 'var(--kp-ink)' }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: 'var(--kp-muted)' }}
                  >
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
