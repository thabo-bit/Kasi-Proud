import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_EMBLEMS, LOOKBOOK_FRAMES, PRODUCTS } from '../data/catalog';

interface LookbookSectionProps {
  onInspectProduct: (productId: string) => void;
}

export default function LookbookSection({ onInspectProduct }: LookbookSectionProps) {
  const getProductName = (id: string) =>
    PRODUCTS.find((p) => p.id === id)?.name || 'View Piece';

  return (
    <section
      id="lookbook"
      className="py-14 sm:py-20"
      style={{
        backgroundColor: 'var(--kp-surface)',
        borderTop: '1px solid var(--kp-border)',
        borderBottom: '1px solid var(--kp-border)',
      }}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium" style={{ color: 'var(--kp-muted)' }}>
              02. Street Editorial & Visual Identity
            </p>
            <h2
              className="font-display text-balance mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: 'var(--kp-ink)' }}
            >
              Worn in the Neighbourhood
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--kp-muted)' }}>
            Real street photography, flat-lay drops, and signature graphic marks straight from
            our Gauteng community. Select any tagged piece below a frame to inspect its specs.
          </p>
        </div>

        {/* Lookbook Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LOOKBOOK_FRAMES.map((frame, idx) => (
            <motion.figure
              key={frame.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-2xl"
              style={{
                backgroundColor: 'var(--kp-elevated)',
                border: '1px solid var(--kp-border)',
              }}
            >
              <div
                className="relative aspect-[4/4.6] w-full overflow-hidden"
                style={{ backgroundColor: 'var(--kp-backdrop)' }}
              >
                <img
                  src={frame.image}
                  alt={frame.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-xs text-white/80">{frame.locationNote}</p>
                  <h3 className="font-display mt-0.5 text-lg font-semibold">
                    {frame.title}
                  </h3>
                </div>
              </div>

              <figcaption className="flex flex-1 flex-col justify-between p-5">
                <p className="text-sm leading-relaxed" style={{ color: 'var(--kp-muted)' }}>
                  {frame.caption}
                </p>

                <div
                  className="mt-4 flex flex-wrap gap-2 pt-3"
                  style={{ borderTop: '1px solid var(--kp-border)' }}
                >
                  {frame.featuredProductIds.map((prodId) => (
                    <button
                      key={prodId}
                      type="button"
                      onClick={() => onInspectProduct(prodId)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'var(--kp-surface)',
                        color: 'var(--kp-ink)',
                        border: '1px solid var(--kp-border)',
                      }}
                    >
                      <span className="truncate max-w-[190px]">{getProductName(prodId)}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Brand Graphic Marks & Official Catalog Sheet */}
        <div className="mt-14">
          <h3
            className="font-display text-lg font-semibold tracking-tight"
            style={{ color: 'var(--kp-ink)' }}
          >
            Signature Marks & Catalog Archive
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BRAND_EMBLEMS.map((emblem) => (
              <div
                key={emblem.id}
                className="flex flex-col overflow-hidden rounded-2xl"
                style={{
                  backgroundColor: 'var(--kp-elevated)',
                  border: '1px solid var(--kp-border)',
                }}
              >
                <div
                  className="aspect-[4/3] w-full overflow-hidden"
                  style={{ backgroundColor: 'var(--kp-backdrop)' }}
                >
                  <img
                    src={emblem.image}
                    alt={emblem.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium" style={{ color: 'var(--kp-accent)' }}>
                    {emblem.tagline}
                  </p>
                  <h4
                    className="font-display mt-1 text-base font-semibold"
                    style={{ color: 'var(--kp-ink)' }}
                  >
                    {emblem.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--kp-muted)' }}>
                    {emblem.story}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
