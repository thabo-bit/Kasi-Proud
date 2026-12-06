import { useEffect, useState } from 'react';
import { Bookmark, Ruler, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProductItem, SIZE_CHART } from '../data/catalog';

interface ProductModalProps {
  product: ProductItem | null;
  isSaved: boolean;
  onToggleSave: (productId: string) => void;
  onClose: () => void;
}

export default function ProductModal({
  product,
  isSaved,
  onToggleSave,
  onClose,
}: ProductModalProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedColorIdx(0);
    setSelectedGalleryIdx(0);
    setSelectedSize(product.sizes[1] || product.sizes[0] || 'One Size');
    setShowSizeGuide(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeImage =
    product.gallery[selectedGalleryIdx]?.src ||
    product.colorways[selectedColorIdx]?.image ||
    product.colorways[0].image;

  const activeLabel =
    product.gallery[selectedGalleryIdx]?.label ||
    product.colorways[selectedColorIdx]?.name ||
    product.name;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/55 backdrop-blur-sm"
        />

        {/* Modal Surface */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl lg:flex-row"
          style={{
            backgroundColor: 'var(--kp-elevated)',
            border: '1px solid var(--kp-border)',
            boxShadow: '0 24px 64px rgba(0, 0, 0, 0.22)',
          }}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--kp-surface)',
              color: 'var(--kp-ink)',
              border: '1px solid var(--kp-border)',
            }}
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left Column: Multi-Image Gallery */}
          <div
            className="flex flex-col justify-between p-4 sm:p-6 lg:w-[52%]"
            style={{ backgroundColor: 'var(--kp-backdrop)' }}
          >
            <div className="relative aspect-[4/4] w-full overflow-hidden rounded-xl">
              <img
                src={activeImage}
                alt={`${product.name} — ${activeLabel}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="mt-4">
              <p className="mb-2 text-xs font-medium" style={{ color: 'var(--kp-muted)' }}>
                {activeLabel}
              </p>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {product.gallery.map((media, idx) => {
                  const selected = idx === selectedGalleryIdx;
                  return (
                    <button
                      key={media.src + idx}
                      type="button"
                      onClick={() => setSelectedGalleryIdx(idx)}
                      aria-label={`View ${media.label}`}
                      aria-pressed={selected}
                      className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg transition-all cursor-pointer"
                      style={{
                        border: selected
                          ? '2px solid var(--kp-accent)'
                          : '1px solid var(--kp-border)',
                        opacity: selected ? 1 : 0.72,
                      }}
                    >
                      <img
                        src={media.src}
                        alt={media.label}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Garment Specifications */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 lg:w-[48%]">
            <div
              className="flex flex-wrap items-center gap-2 text-xs"
              style={{ color: 'var(--kp-muted)' }}
            >
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{product.gsm}</span>
              <span aria-hidden="true">·</span>
              <span>{product.statusNote}</span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-4 pr-10">
              <h2
                id="product-modal-title"
                className="font-display text-2xl font-semibold tracking-tight"
                style={{ color: 'var(--kp-ink)' }}
              >
                {product.name}
              </h2>
            </div>

            <p
              className="font-mono-tabular mt-2 text-xl font-medium"
              style={{ color: 'var(--kp-ink)' }}
            >
              R{product.priceZar}
            </p>

            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: 'var(--kp-muted)' }}
            >
              {product.description}
            </p>

            {/* Colorway Selector */}
            <div className="mt-6">
              <span className="text-xs font-semibold" style={{ color: 'var(--kp-ink)' }}>
                Colorway: {product.colorways[selectedColorIdx]?.name}
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.colorways.map((color, idx) => {
                  const active = idx === selectedColorIdx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => {
                        setSelectedColorIdx(idx);
                        const matchIdx = product.gallery.findIndex(
                          (g) => g.src === color.image
                        );
                        if (matchIdx >= 0) setSelectedGalleryIdx(matchIdx);
                      }}
                      className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--kp-accent-soft)' : 'var(--kp-surface)',
                        color: 'var(--kp-ink)',
                        border: active
                          ? '1px solid var(--kp-accent)'
                          : '1px solid var(--kp-border)',
                      }}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{
                          backgroundColor: color.hex,
                          border: '1px solid var(--kp-border-strong)',
                        }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector + Size Guide Toggle */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold" style={{ color: 'var(--kp-ink)' }}>
                  Size Reference ({selectedSize})
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline cursor-pointer"
                  style={{ color: 'var(--kp-accent)' }}
                >
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showSizeGuide ? 'Hide Size Chart' : 'View Size Chart'}</span>
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className="min-w-[44px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--kp-accent)' : 'var(--kp-surface)',
                        color: active ? 'var(--kp-accent-fg)' : 'var(--kp-ink)',
                        border: active
                          ? '1px solid var(--kp-accent)'
                          : '1px solid var(--kp-border)',
                      }}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div
                  className="mt-4 overflow-hidden rounded-xl"
                  style={{
                    backgroundColor: 'var(--kp-surface)',
                    border: '1px solid var(--kp-border)',
                  }}
                >
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--kp-border)', color: 'var(--kp-muted)' }}>
                        <th className="px-3 py-2 font-semibold">Size</th>
                        <th className="px-3 py-2 font-semibold">Chest</th>
                        <th className="px-3 py-2 font-semibold">Length</th>
                        <th className="px-3 py-2 font-semibold">Shoulder</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono-tabular">
                      {SIZE_CHART.map((row) => (
                        <tr
                          key={row.size}
                          style={{ borderBottom: '1px solid var(--kp-border)' }}
                        >
                          <td className="px-3 py-2 font-semibold">{row.size}</td>
                          <td className="px-3 py-2">{row.chest}</td>
                          <td className="px-3 py-2">{row.length}</td>
                          <td className="px-3 py-2">{row.shoulder}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Garment Craft Specifications */}
            <dl
              className="mt-6 grid grid-cols-1 gap-3 rounded-xl p-4 text-xs sm:grid-cols-2"
              style={{
                backgroundColor: 'var(--kp-surface)',
                border: '1px solid var(--kp-border)',
              }}
            >
              <div>
                <dt style={{ color: 'var(--kp-muted)' }}>Fabric Composition</dt>
                <dd className="mt-0.5 font-medium" style={{ color: 'var(--kp-ink)' }}>
                  {product.fabric}
                </dd>
              </div>
              <div>
                <dt style={{ color: 'var(--kp-muted)' }}>Fit Profile</dt>
                <dd className="mt-0.5 font-medium" style={{ color: 'var(--kp-ink)' }}>
                  {product.fit}
                </dd>
              </div>
              <div>
                <dt style={{ color: 'var(--kp-muted)' }}>Craft & Print</dt>
                <dd className="mt-0.5 font-medium" style={{ color: 'var(--kp-ink)' }}>
                  {product.craftMethod}
                </dd>
              </div>
              <div>
                <dt style={{ color: 'var(--kp-muted)' }}>Garment Care</dt>
                <dd className="mt-0.5 font-medium" style={{ color: 'var(--kp-ink)' }}>
                  {product.care}
                </dd>
              </div>
            </dl>

            {/* Primary Save Action */}
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onToggleSave(product.id)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-transform duration-150 active:scale-[0.99] cursor-pointer"
                style={{
                  backgroundColor: isSaved ? 'var(--kp-surface)' : 'var(--kp-accent)',
                  color: isSaved ? 'var(--kp-ink)' : 'var(--kp-accent-fg)',
                  border: isSaved ? '1px solid var(--kp-border-strong)' : 'none',
                }}
              >
                <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                <span>
                  {isSaved ? 'Saved in Your Lookbook' : 'Save Piece to Lookbook'}
                </span>
              </button>

              <div
                className="flex items-center gap-2 text-xs"
                style={{ color: 'var(--kp-muted)' }}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Designed & screen-printed locally in South Africa · Est. 2026</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
