import { useEffect } from 'react';
import { Bookmark, Trash2, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PRODUCTS, ProductItem } from '../data/catalog';

interface SavedLooksDrawerProps {
  open: boolean;
  savedIds: string[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onClearAll: () => void;
  onInspectProduct: (product: ProductItem) => void;
}

export default function SavedLooksDrawer({
  open,
  savedIds,
  onClose,
  onRemove,
  onClearAll,
  onInspectProduct,
}: SavedLooksDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const savedProducts = PRODUCTS.filter((p) => savedIds.includes(p.id));
  const estimatedTotal = savedProducts.reduce((sum, item) => sum + item.priceZar, 0);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="saved-looks-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col"
            style={{
              backgroundColor: 'var(--kp-elevated)',
              borderLeft: '1px solid var(--kp-border)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5"
              style={{ borderBottom: '1px solid var(--kp-border)' }}
            >
              <div>
                <h2
                  id="saved-looks-title"
                  className="font-display text-lg font-semibold"
                  style={{ color: 'var(--kp-ink)' }}
                >
                  Saved Looks ({savedProducts.length})
                </h2>
                <p className="text-xs" style={{ color: 'var(--kp-muted)' }}>
                  Your curated Kasi Proud wishlist
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close saved looks drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg cursor-pointer"
                style={{
                  backgroundColor: 'var(--kp-surface)',
                  color: 'var(--kp-ink)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {savedProducts.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center"
                  style={{
                    backgroundColor: 'var(--kp-surface)',
                    border: '1px solid var(--kp-border)',
                  }}
                >
                  <Bookmark
                    className="mb-3 h-7 w-7"
                    style={{ color: 'var(--kp-muted)' }}
                    aria-hidden="true"
                  />
                  <p
                    className="font-display text-base font-semibold"
                    style={{ color: 'var(--kp-ink)' }}
                  >
                    No saved pieces yet
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--kp-muted)' }}>
                    Bookmark any tee, hoodie, tracksuit, or beanie while browsing to keep your
                    favorite Kasi Proud pieces in one place.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {savedProducts.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 rounded-xl p-3"
                      style={{
                        backgroundColor: 'var(--kp-surface)',
                        border: '1px solid var(--kp-border)',
                      }}
                    >
                      <img
                        src={item.colorways[0].image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3
                              className="font-display truncate text-sm font-semibold"
                              style={{ color: 'var(--kp-ink)' }}
                            >
                              {item.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemove(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="shrink-0 p-1 transition-opacity hover:opacity-70 cursor-pointer"
                              style={{ color: 'var(--kp-muted)' }}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p
                            className="font-mono-tabular mt-0.5 text-xs font-medium"
                            style={{ color: 'var(--kp-ink)' }}
                          >
                            R{item.priceZar}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onInspectProduct(item);
                          }}
                          className="inline-flex items-center gap-1 self-start text-xs font-semibold cursor-pointer"
                          style={{ color: 'var(--kp-accent)' }}
                        >
                          <span>Inspect Piece</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            <div
              className="space-y-4 p-6"
              style={{ borderTop: '1px solid var(--kp-border)' }}
            >
              {savedProducts.length > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span style={{ color: 'var(--kp-muted)' }}>Estimated Lookbook Total</span>
                  <span
                    className="font-mono-tabular text-base font-semibold"
                    style={{ color: 'var(--kp-ink)' }}
                  >
                    R{estimatedTotal}
                  </span>
                </div>
              )}

              {savedProducts.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="w-full rounded-xl py-2.5 text-xs font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: 'var(--kp-surface)',
                    color: 'var(--kp-ink)',
                    border: '1px solid var(--kp-border)',
                  }}
                >
                  Clear Saved List
                </button>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
