import { useEffect, useState } from 'react';
import { SiteFooter, SiteHeader } from './components/Layout';
import { MENU_ITEMS, type PageId } from './data/siteData';
import { AcaraPage, GaleriPage, TentangPage } from './pages/AboutGaleriAcara';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { KontakPage, NotFoundPage, ReservasiPage } from './pages/ReservasiKontak';

const CART_KEY = 'tuangcerita_cart';
const META_KEY = 'tuangcerita_cart_meta';
const THEME_KEY = 'tuangcerita_theme';

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('index');
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Abaikan error storage
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  const [cart, setCart] = useState<Record<string, number>>(() => safeLoad(CART_KEY, {}));
  const [meta, setMeta] = useState<{ name: string; note: string }>(() =>
    safeLoad(META_KEY, { name: '', note: '' }),
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      window.localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      // Abaikan error storage
    }
  }, [dark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Abaikan error storage
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch {
      // Abaikan error storage
    }
  }, [meta]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const navigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      const copy = { ...prev };
      if (nextQty <= 0) delete copy[id];
      else copy[id] = nextQty;
      return copy;
    });
    if (delta > 0) {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (item) showToast(`${item.name} ditambahkan ke keranjang.`);
    }
  };

  const cartCount = Object.values(cart).reduce((sum, q) => sum + (q > 0 ? q : 0), 0);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--tc-bg)', color: 'var(--tc-text)' }}
    >
      <SiteHeader
        activePage={activePage}
        onNavigate={navigate}
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        cartCount={cartCount}
      />

      <main className="flex-1">
        {activePage === 'index' && (
          <HomePage onNavigate={navigate} onAddToCart={(id) => updateQty(id, 1)} />
        )}
        {activePage === 'menu' && (
          <MenuPage
            cart={cart}
            customerName={meta.name}
            customerNote={meta.note}
            onUpdateQty={updateQty}
            onClearCart={() => {
              setCart({});
              showToast('Keranjang dikosongkan.');
            }}
            onCustomerNameChange={(name) => setMeta((m) => ({ ...m, name }))}
            onCustomerNoteChange={(note) => setMeta((m) => ({ ...m, note }))}
            onToast={showToast}
          />
        )}
        {activePage === 'tentang' && <TentangPage />}
        {activePage === 'galeri' && <GaleriPage />}
        {activePage === 'acara' && <AcaraPage onNavigate={navigate} />}
        {activePage === 'reservasi' && <ReservasiPage />}
        {activePage === 'kontak' && <KontakPage />}
        {activePage === '404' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <SiteFooter activePage={activePage} onNavigate={navigate} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 bottom-6 -translate-x-1/2 z-50 px-5 py-3 rounded-sm text-sm font-medium max-w-[calc(100vw-2rem)] text-center"
          style={{ backgroundColor: 'var(--tc-text)', color: 'var(--tc-bg)' }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
