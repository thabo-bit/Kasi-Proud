export default function Footer() {
  return (
    <footer
      className="py-10"
      style={{
        backgroundColor: 'var(--kp-surface)',
        borderTop: '1px solid var(--kp-border)',
      }}
    >
      <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-6 px-4 sm:px-8 md:flex-row md:items-center">
        <div>
          <p className="font-display text-lg font-bold tracking-tight" style={{ color: 'var(--kp-ink)' }}>
            Kasi Proud
          </p>
          <p className="mt-1 text-xs" style={{ color: 'var(--kp-muted)' }}>
            From Dust To Drip · Pop The Bottle For The Culture · Est. 2026
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a href="#collection" className="hover:underline underline-offset-4" style={{ color: 'var(--kp-muted)' }}>
            Collection
          </a>
          <a href="#lookbook" className="hover:underline underline-offset-4" style={{ color: 'var(--kp-muted)' }}>
            Lookbook
          </a>
          <a href="#story" className="hover:underline underline-offset-4" style={{ color: 'var(--kp-muted)' }}>
            Brand Story
          </a>
          <a href="#craft" className="hover:underline underline-offset-4" style={{ color: 'var(--kp-muted)' }}>
            Materials
          </a>
        </nav>

        <p className="text-xs" style={{ color: 'var(--kp-muted)' }}>
          © {new Date().getFullYear()} Kasi Proud Apparel · Johannesburg
        </p>
      </div>
    </footer>
  );
}
