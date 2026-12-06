import { useState } from 'react';
import { Bookmark, ArrowUpRight, Shirt } from 'lucide-react';
import { motion } from 'motion/react';
import { ProductItem } from '../data/catalog';

interface ProductCardProps {
  product: ProductItem;
  isSaved: boolean;
  onToggleSave: (productId: string) => void;
  onSelect: (product: ProductItem) => void;
  index: number;
}

export default function ProductCard({
  product,
  isSaved,
  onToggleSave,
  onSelect,
  index,
}: ProductCardProps) {
  const [activeColorIdx, setActiveColorIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const activeColor = product.colorways[activeColorIdx] || product.colorways[0];
  const displaySrc =
    isHovered && activeColor.secondaryImage
      ? activeColor.secondaryImage
      : activeColor.image;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-0.5"
      style={{
        backgroundColor: 'var(--kp-elevated)',
        border: '1px solid var(--kp-border)',
      }}
    >
      {/* Image Canvas (68% visual weight) */}
      <div
        onClick={() => onSelect(product)}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${product.name}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(product);
          }
        }}
        className="relative aspect-[4/4.3] w-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{ backgroundColor: 'var(--kp-backdrop)' }}
      >
        {!imgFailed ? (
          <img
            src={displaySrc}
            alt={`${product.name} — ${activeColor.name}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <Shirt className="h-8 w-8" style={{ color: 'var(--kp-subtle)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--kp-muted)' }}>
              {product.name}
            </span>
          </div>
        )}

        {/* Quiet Top-Right Save Action */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(product.id);
          }}
          aria-label={isSaved ? `Remove ${product.name} from saved looks` : `Save ${product.name} to lookbook`}
          aria-pressed={isSaved}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg backdrop-blur-md transition-all duration-150 cursor-pointer"
          style={{
            backgroundColor: isSaved ? 'var(--kp-accent)' : 'rgba(20, 26, 24, 0.56)',
            color: '#ffffff',
          }}
        >
          <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Card Body: Clean Unboxed Metadata, Title, Price & Swatches */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div
            className="flex items-center gap-2 text-xs"
            style={{ color: 'var(--kp-muted)' }}
          >
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{product.gsm}</span>
            <span aria-hidden="true">·</span>
            <span>{product.statusNote}</span>
          </div>

          <div className="mt-2 flex items-baseline justify-between gap-3">
            <h3
              onClick={() => onSelect(product)}
              className="font-display cursor-pointer text-base font-semibold leading-snug transition-opacity hover:opacity-80"
              style={{ color: 'var(--kp-ink)' }}
            >
              {product.name}
            </h3>
            <span
              className="font-mono-tabular shrink-0 text-[15px] font-medium"
              style={{ color: 'var(--kp-ink)' }}
            >
              R{product.priceZar}
            </span>
          </div>

          <p
            className="mt-2 line-clamp-2 text-sm leading-relaxed"
            style={{ color: 'var(--kp-muted)' }}
          >
            {product.shortDesc}
          </p>
        </div>

        <div
          className="mt-5 flex items-center justify-between gap-3 pt-4"
          style={{ borderTop: '1px solid var(--kp-border)' }}
        >
          {/* Interactive Colorway Swatches */}
          <div className="flex items-center gap-1.5" role="group" aria-label="Colorways">
            {product.colorways.map((color, idx) => {
              const selected = idx === activeColorIdx;
              return (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  aria-label={`Preview ${color.name}`}
                  aria-pressed={selected}
                  onClick={() => {
                    setImgFailed(false);
                    setActiveColorIdx(idx);
                  }}
                  className="flex h-6 w-6 items-center justify-center rounded-full transition-transform cursor-pointer"
                  style={{
                    border: selected
                      ? '2px solid var(--kp-ink)'
                      : '1px solid var(--kp-border-strong)',
                    transform: selected ? 'scale(1.08)' : 'scale(1)',
                  }}
                >
                  <span
                    className="h-4 w-4 rounded-full"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 cursor-pointer"
            style={{ color: 'var(--kp-accent)' }}
          >
            <span>Specs & Gallery</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
