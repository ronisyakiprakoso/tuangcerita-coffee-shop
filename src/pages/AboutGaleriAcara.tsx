import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { buildWhatsAppUrl, type PageId, PHOTOS, SITE_CONFIG } from '../data/siteData';

export function TentangPage() {
  const { about } = SITE_CONFIG;
  return (
    <div>
      <section className="py-12 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold mb-3" style={{ color: 'var(--tc-accent-ink)' }}>
            Berdiri sejak 2023 · Tangerang Kota
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-none">
            Cerita di balik meja beton dan lampu hangat.
          </h1>
          <p className="text-base sm:text-lg mt-4 max-w-2xl" style={{ color: 'var(--tc-muted)' }}>
            Kami merancang TuangCerita sebagai ruang ketiga yang jujur: nyaman untuk kerja fokus, hangat untuk ngobrol santai, dan terbuka sepanjang waktu.
          </p>
        </div>
      </section>

      <section className="py-14 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <img
              src={PHOTOS.manualBrewCard}
              srcSet={`${PHOTOS.manualBrewCard} 760w, ${PHOTOS.manualBrew} 1100w`}
              sizes="(min-width: 1024px) 540px, 100vw"
              width={760}
              height={567}
              loading="lazy"
              decoding="async"
              alt="Teko leher angsa menuang air panas ke dripper V60 di meja beton"
              className="w-full aspect-[4/3] object-cover border rounded-sm"
              style={{ borderColor: 'var(--tc-border)' }}
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            {about.storyParagraphs.map((p) => (
              <p key={p} className="text-base leading-relaxed" style={{ color: 'var(--tc-text)' }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-14 border-b"
        style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8">Nilai yang kami jaga</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.values.map((v) => (
              <article
                key={v.title}
                className="p-6 border rounded-sm"
                style={{ backgroundColor: 'var(--tc-bg)', borderColor: 'var(--tc-border)' }}
              >
                <h3 className="text-2xl font-bold mb-2">{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                  {v.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-2">Tim di balik bar</h2>
          <p className="text-sm mb-8" style={{ color: 'var(--tc-muted)' }}>
            Orang-orang yang memastikan ekstraksi konsisten, meja tetap bersih, dan sesi malam terasa aman.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.team.map((m) => (
              <article
                key={m.name}
                className="p-6 border rounded-sm"
                style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
              >
                <div className="text-xs mb-2" style={{ color: 'var(--tc-accent-ink)' }}>
                  {m.role}
                </div>
                <h3 className="text-2xl font-bold mb-2">{m.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                  {m.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14" style={{ backgroundColor: 'var(--tc-surface)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <h2 className="text-4xl font-bold mb-2">Asal biji kopi &amp; cara seduh</h2>
            <p className="text-sm" style={{ color: 'var(--tc-muted)' }}>
              Kami memprioritaskan sangrai lokal mingguan agar kesegaran rasa tetap terjaga.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.beans.map((b) => (
              <article
                key={b.origin}
                className="p-6 border rounded-sm"
                style={{ backgroundColor: 'var(--tc-bg)', borderColor: 'var(--tc-border)' }}
              >
                <div className="text-xs mb-2" style={{ color: 'var(--tc-muted)' }}>
                  {b.process} · {b.brew}
                </div>
                <h3 className="text-2xl font-bold mb-2">{b.origin}</h3>
                <p className="text-sm" style={{ color: 'var(--tc-muted)' }}>
                  Catatan rasa: {b.notes}
                </p>
              </article>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.brewingMethods.map((m) => (
              <article
                key={m.name}
                className="p-6 border rounded-sm"
                style={{ backgroundColor: 'var(--tc-bg)', borderColor: 'var(--tc-border)' }}
              >
                <h4 className="text-base font-bold mb-2">{m.name}</h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                  {m.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function GaleriPage() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const items = SITE_CONFIG.gallery;

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i === null ? null : (i + 1) % items.length));
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIdx, items.length]);

  const activeItem = activeIdx !== null ? items[activeIdx] : null;

  return (
    <div>
      <section className="py-12 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold mb-3" style={{ color: 'var(--tc-accent-ink)' }}>
            Galeri · {items.length} dokumentasi
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-none">
            Suasana meja kerja, bar beton, dan kopi lokal.
          </h1>
          <p className="text-base sm:text-lg mt-4 max-w-2xl" style={{ color: 'var(--tc-muted)' }}>
            Klik foto untuk memperbesar. Gunakan tombol panah kiri/kanan pada keyboard untuk berpindah dan tombol Esc untuk menutup.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="group text-left border rounded-sm overflow-hidden flex flex-col cursor-pointer transition-colors hover:border-[var(--tc-text)]"
                style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
              >
                <div className="w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={item.cardSrc}
                    width={760}
                    height={567}
                    loading="lazy"
                    decoding="async"
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs mb-1" style={{ color: 'var(--tc-muted)' }}>
                    {item.category}
                  </div>
                  <div className="text-base font-bold">{item.title}</div>
                  <p className="text-sm mt-1" style={{ color: 'var(--tc-muted)' }}>
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeItem && activeIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'var(--tc-overlay)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto galeri"
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="w-full max-w-4xl border rounded-sm overflow-hidden flex flex-col"
            style={{ backgroundColor: 'var(--tc-bg)', borderColor: 'var(--tc-border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="w-full max-h-[68vh] object-cover"
            />
            <div
              className="p-4 sm:p-5 border-t flex flex-wrap items-center justify-between gap-4"
              style={{ borderColor: 'var(--tc-border)' }}
            >
              <div>
                <div className="text-sm font-semibold">
                  {activeItem.title} — {activeItem.caption}
                </div>
                <div className="text-xs mt-0.5 tabular-nums" style={{ color: 'var(--tc-muted)' }}>
                  {activeIdx + 1} / {items.length}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={() => setActiveIdx((activeIdx - 1 + items.length) % items.length)}
                  className="h-9 px-3 inline-flex items-center gap-1 rounded-sm border text-xs font-semibold cursor-pointer"
                  style={{ borderColor: 'var(--tc-border)' }}
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={() => setActiveIdx((activeIdx + 1) % items.length)}
                  className="h-9 px-3 inline-flex items-center gap-1 rounded-sm border text-xs font-semibold cursor-pointer"
                  style={{ borderColor: 'var(--tc-border)' }}
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  className="h-9 px-3 inline-flex items-center gap-1 rounded-sm text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--tc-accent)',
                    color: 'var(--tc-accent-contrast)',
                  }}
                >
                  <X className="w-4 h-4" />
                  <span>Tutup</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AcaraPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div>
      <section className="py-12 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold mb-3" style={{ color: 'var(--tc-accent-ink)' }}>
            Agenda &amp; Penawaran
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-none">
            Acara komunitas dan promo mingguan.
          </h1>
          <p className="text-base sm:text-lg mt-4 max-w-2xl" style={{ color: 'var(--tc-muted)' }}>
            Dari sesi kerja bareng tanpa gangguan hingga workshop latte art bersama head barista. Daftar langsung lewat WhatsApp untuk mengamankan kursi.
          </p>
        </div>
      </section>

      <section className="py-14 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Jadwal acara rutin</h2>
          <div className="border-t" style={{ borderColor: 'var(--tc-border)' }}>
            {SITE_CONFIG.events.map((ev) => (
              <article
                key={ev.id}
                className="py-8 border-b grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                style={{ borderColor: 'var(--tc-border)' }}
              >
                <div className="md:col-span-3">
                  <div className="text-sm font-semibold" style={{ color: 'var(--tc-accent-ink)' }}>
                    {ev.schedule}
                  </div>
                  <div className="text-xs mt-1" style={{ color: 'var(--tc-muted)' }}>
                    {ev.location}
                  </div>
                </div>
                <div className="md:col-span-7">
                  <div className="text-xs mb-1" style={{ color: 'var(--tc-muted)' }}>
                    {ev.type} · {ev.fee}
                  </div>
                  <h3 className="text-3xl font-bold">{ev.title}</h3>
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                    {ev.description}
                  </p>
                </div>
                <div className="md:col-span-2 flex md:justify-end">
                  <a
                    href={buildWhatsAppUrl(
                      `Halo TuangCerita, saya ingin mendaftar acara: ${ev.title} (${ev.schedule}).`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-4 inline-flex items-center gap-1.5 rounded-sm border text-xs font-semibold whitespace-nowrap"
                    style={{ borderColor: 'var(--tc-text)', color: 'var(--tc-text)' }}
                  >
                    <span>Daftar WA</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14" style={{ backgroundColor: 'var(--tc-surface)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8">Promo mingguan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE_CONFIG.promos.map((p) => (
              <article
                key={p.id}
                className="p-6 border rounded-sm flex flex-col"
                style={{ backgroundColor: 'var(--tc-bg)', borderColor: 'var(--tc-border)' }}
              >
                <div className="text-xs mb-2" style={{ color: 'var(--tc-muted)' }}>
                  {p.schedule}
                </div>
                <h3 className="text-2xl font-bold mb-2">{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                  {p.summary}
                </p>
                <p className="text-xs mt-3" style={{ color: 'var(--tc-muted)' }}>
                  {p.note}
                </p>
                <div className="mt-auto pt-5 flex items-center justify-between">
                  <span
                    className="px-2.5 py-1 text-xs font-semibold border rounded-sm tabular-nums"
                    style={{ borderColor: 'var(--tc-accent-ink)', color: 'var(--tc-accent-ink)' }}
                  >
                    {p.priceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu')}
                    className="text-xs font-semibold border-b pb-0.5 cursor-pointer"
                    style={{ borderColor: 'var(--tc-text)' }}
                  >
                    Lihat Menu
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
