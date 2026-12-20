import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { buildWhatsAppUrl, type PageId, SITE_CONFIG } from '../data/siteData';

export function BrandMark() {
  return (
    <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="#1B1E21" />
      <path
        d="M8 10h13v9a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-9z"
        fill="none"
        stroke="#EAEBE6"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M21 12h2.5a2.5 2.5 0 0 1 0 5H21"
        fill="none"
        stroke="#EAEBE6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M12.5 5.5v3M16.5 4.5v4" stroke="#D99A26" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  dark: boolean;
  onToggleTheme: () => void;
  cartCount: number;
}

export function SiteHeader({
  activePage,
  onNavigate,
  dark,
  onToggleTheme,
  cartCount,
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setDrawerOpen(false);
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 h-16 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'var(--tc-header-bg)',
          borderColor: 'var(--tc-border)',
        }}
      >
        <div className="max-w-[1180px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNav('index')}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.55rem',
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            <BrandMark />
            <span>{SITE_CONFIG.brand.name}</span>
          </button>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Navigasi utama">
            {SITE_CONFIG.navigation.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative py-2 text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    color: isActive ? 'var(--tc-text)' : 'var(--tc-muted)',
                    fontWeight: isActive ? 600 : 500,
                    borderBottom: isActive
                      ? '2px solid var(--tc-accent)'
                      : '2px solid transparent',
                  }}
                >
                  {item.label}
                  {item.id === 'menu' && cartCount > 0 ? ` (${cartCount})` : ''}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={dark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
              title={dark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
              className="w-10 h-10 inline-flex items-center justify-center rounded-sm border cursor-pointer transition-colors hover:bg-[var(--tc-surface)]"
              style={{ borderColor: 'var(--tc-border)', color: 'var(--tc-text)' }}
            >
              {dark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => handleNav('reservasi')}
              className="hidden lg:inline-flex items-center justify-center h-10 px-4 text-xs font-semibold rounded-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--tc-accent)',
                color: 'var(--tc-accent-contrast)',
              }}
            >
              Reservasi
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={drawerOpen}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-sm border cursor-pointer"
              style={{ borderColor: 'var(--tc-border)', color: 'var(--tc-text)' }}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          style={{ backgroundColor: 'var(--tc-overlay)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi seluler"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-[min(320px,88vw)] h-full p-6 border-l flex flex-col overflow-y-auto"
            style={{ backgroundColor: 'var(--tc-bg)', borderColor: 'var(--tc-border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between pb-4 border-b"
              style={{ borderColor: 'var(--tc-border)' }}
            >
              <span
                className="inline-flex items-center gap-2 font-bold text-2xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <BrandMark />
                <span>{SITE_CONFIG.brand.name}</span>
              </span>
              <button
                type="button"
                aria-label="Tutup menu navigasi"
                onClick={() => setDrawerOpen(false)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border cursor-pointer"
                style={{ borderColor: 'var(--tc-border)', color: 'var(--tc-text)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col my-4" aria-label="Tautan seluler">
              {[...SITE_CONFIG.navigation, { id: 'reservasi' as PageId, label: 'Reservasi' }].map(
                (item) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className="min-h-[48px] flex items-center justify-between border-b text-left text-2xl font-semibold cursor-pointer"
                      style={{
                        fontFamily: 'var(--font-display)',
                        borderColor: isActive ? 'var(--tc-accent)' : 'var(--tc-border)',
                        color: isActive ? 'var(--tc-text)' : 'var(--tc-muted)',
                      }}
                    >
                      <span>
                        {item.label}
                        {item.id === 'menu' && cartCount > 0 ? ` (${cartCount})` : ''}
                      </span>
                      {isActive && (
                        <span
                          className="text-xs font-semibold"
                          style={{ fontFamily: 'var(--font-body)', color: 'var(--tc-accent-ink)' }}
                        >
                          Aktif
                        </span>
                      )}
                    </button>
                  );
                },
              )}
            </nav>

            <div className="mt-auto pt-6 space-y-3">
              <p className="text-sm" style={{ color: 'var(--tc-muted)' }}>
                {SITE_CONFIG.hours.summary} · {SITE_CONFIG.location.city}
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Halo TuangCerita, saya ingin bertanya tentang menu dan ketersediaan meja.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 inline-flex items-center justify-center rounded-sm text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--tc-accent)',
                  color: 'var(--tc-accent-contrast)',
                }}
              >
                Pesan via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function SiteFooter({ activePage, onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t pt-16 pb-8"
      style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          <div>
            <button
              type="button"
              onClick={() => onNavigate('index')}
              className="inline-flex items-center gap-2 font-bold text-2xl cursor-pointer"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <BrandMark />
              <span>{SITE_CONFIG.brand.name}</span>
            </button>
            <p className="mt-4 text-sm leading-relaxed max-w-xs" style={{ color: 'var(--tc-muted)' }}>
              {SITE_CONFIG.brand.shortDesc}
            </p>
          </div>

          <div>
            <h2
              className="text-xs font-bold mb-4"
              style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.04em' }}
            >
              Halaman
            </h2>
            <ul className="space-y-2 text-sm">
              {[...SITE_CONFIG.navigation, { id: 'reservasi' as PageId, label: 'Reservasi' }].map(
                (item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="cursor-pointer hover:underline text-left"
                      style={{
                        color: activePage === item.id ? 'var(--tc-accent-ink)' : 'var(--tc-muted)',
                        fontWeight: activePage === item.id ? 600 : 400,
                      }}
                    >
                      {item.label}
                    </button>
                  </li>
                ),
              )}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('404')}
                  className="cursor-pointer hover:underline text-left"
                  style={{ color: 'var(--tc-muted)' }}
                >
                  Halaman 404
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2
              className="text-xs font-bold mb-4"
              style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.04em' }}
            >
              Kontak
            </h2>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--tc-muted)' }}>
              <li>
                <a
                  href={buildWhatsAppUrl('Halo TuangCerita, saya ingin bertanya lebih lanjut.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline tabular-nums"
                >
                  WhatsApp {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram {SITE_CONFIG.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:underline">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>{SITE_CONFIG.location.fullAddress}</li>
            </ul>
          </div>

          <div>
            <h2
              className="text-xs font-bold mb-4"
              style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.04em' }}
            >
              Jam &amp; Fasilitas
            </h2>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--tc-muted)' }}>
              <li>{SITE_CONFIG.hours.summary}</li>
              <li>Colokan di setiap meja</li>
              <li>WiFi cepat 150 Mbps</li>
              <li>Biji kopi lokal</li>
            </ul>
          </div>
        </div>

        <div
          className="pt-6 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
          style={{ borderColor: 'var(--tc-border)', color: 'var(--tc-muted)' }}
        >
          <span>© {year} TuangCerita. Seluruh hak cipta dilindungi.</span>
          <span>
            {SITE_CONFIG.location.street} · {SITE_CONFIG.location.city}
          </span>
        </div>
      </div>
    </footer>
  );
}
