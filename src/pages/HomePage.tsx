import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatRupiah,
  MENU_ITEMS,
  type PageId,
  PHOTOS,
  SITE_CONFIG,
} from '../data/siteData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onAddToCart: (id: string) => void;
}

export function HomePage({ onNavigate, onAddToCart }: HomePageProps) {
  const featured = MENU_ITEMS.filter((item) => item.featured).slice(0, 6);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const totalSlides = SITE_CONFIG.testimonials.length;

  const goToSlide = (idx: number) => {
    const clamped = (idx + totalSlides) % totalSlides;
    setSlideIdx(clamped);
    const wrap = carouselRef.current;
    if (!wrap) return;
    const slide = wrap.children[clamped] as HTMLElement | undefined;
    if (slide) {
      wrap.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* 1. Hero Split dengan Foto Interior Industrial */}
      <section className="border-b py-10 md:py-16" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center gap-5">
              <div>
                <span
                  className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-sm border"
                  style={{ borderColor: 'var(--tc-accent-ink)', color: 'var(--tc-accent-ink)' }}
                >
                  Buka 24 jam setiap hari
                </span>
              </div>

              <h1
                className="font-bold leading-[1.04] tracking-tight"
                style={{ fontSize: 'clamp(2.65rem, 5.4vw, 4.5rem)' }}
              >
                Ruang kerja tenang, kopi lokal, dan lampu hangat sampai pagi.
              </h1>

              <p className="text-base sm:text-lg max-w-xl leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                Tempat duduk nyaman untuk menyelesaikan skripsi, sprint kerja remote, atau rapat singkat kapan saja di Jalan Villa Mutiara Pluit, Tangerang Kota.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="h-11 px-6 inline-flex items-center justify-center rounded-sm text-sm font-semibold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: 'var(--tc-accent)',
                    color: 'var(--tc-accent-contrast)',
                  }}
                >
                  Lihat Menu
                </button>
                <a
                  href={buildWhatsAppUrl(
                    'Halo TuangCerita, saya ingin bertanya tentang menu dan ketersediaan meja hari ini.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-6 inline-flex items-center justify-center rounded-sm text-sm font-semibold border transition-colors"
                  style={{ borderColor: 'var(--tc-text)', color: 'var(--tc-text)' }}
                >
                  Pesan via WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className="h-full min-h-[280px] border rounded-sm overflow-hidden"
                style={{ borderColor: 'var(--tc-border)', backgroundColor: 'var(--tc-surface)' }}
              >
                <img
                  src={PHOTOS.heroCafe}
                  srcSet={`${PHOTOS.heroCafeCard} 760w, ${PHOTOS.heroCafe} 1200w`}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  width={1200}
                  height={670}
                  fetchPriority="high"
                  decoding="sync"
                  alt="Interior TuangCerita dengan dinding beton, rak baja hitam, meja kayu panjang, dan lampu kerja hangat"
                  className="w-full h-full object-cover aspect-[16/11] lg:aspect-auto"
                />
              </div>
            </div>
          </div>

          {/* 4-column Facility Strip */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t mt-10"
            style={{ borderColor: 'var(--tc-border)' }}
          >
            {SITE_CONFIG.facilities.map((fac, idx) => (
              <div
                key={fac.title}
                className={`py-5 border-b lg:border-b-0 ${
                  idx < 3 ? 'lg:border-r lg:pr-6' : ''
                } ${idx > 0 ? 'lg:pl-6' : ''}`}
                style={{ borderColor: 'var(--tc-border)' }}
              >
                <div className="text-sm font-bold">{fac.title}</div>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                  {fac.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Menu Unggulan (6 Item Terlaris) */}
      <section
        className="py-16 border-b"
        style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-4xl font-bold">Menu paling sering dipesan</h2>
              <p className="text-base mt-2" style={{ color: 'var(--tc-muted)' }}>
                Enam racikan andalan dari meja bar dan dapur kami yang tersedia siang maupun dini hari.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold border-b pb-0.5 cursor-pointer"
              style={{ color: 'var(--tc-accent-ink)', borderColor: 'var(--tc-accent-ink)' }}
            >
              <span>Lihat semua 24 menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10 border-t"
            style={{ borderColor: 'var(--tc-border)' }}
          >
            {featured.map((item) => (
              <article
                key={item.id}
                className="py-5 border-b flex items-start justify-between gap-4"
                style={{ borderColor: 'var(--tc-border)' }}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h3 className="text-2xl font-bold leading-tight">{item.name}</h3>
                    <span className="text-xs" style={{ color: 'var(--tc-muted)' }}>
                      {item.category}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                    {item.description}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="text-sm font-bold tabular-nums">{formatRupiah(item.price)}</span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(item.id)}
                    className="h-8 px-3 text-xs font-semibold rounded-sm border cursor-pointer whitespace-nowrap transition-colors hover:border-[var(--tc-text)]"
                    style={{
                      backgroundColor: 'var(--tc-bg)',
                      borderColor: 'var(--tc-border)',
                      color: 'var(--tc-text)',
                    }}
                  >
                    + Pesan
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Alur Kerja Pemesanan & Reservasi */}
      <section className="py-16 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-4xl font-bold">Alur pesan dan reservasi</h2>
            <p className="text-base mt-2" style={{ color: 'var(--tc-muted)' }}>
              Semua alur dirancang ringkas tanpa perlu membuat akun atau memasang aplikasi tambahan.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE_CONFIG.workflowSteps.map((w) => (
              <div
                key={w.step}
                className="p-6 border rounded-sm"
                style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
              >
                <div
                  className="text-sm font-bold tabular-nums mb-3"
                  style={{ color: 'var(--tc-accent-ink)' }}
                >
                  {w.step}. {w.title}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                  {w.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Cerita Singkat Kafe */}
      <section
        className="py-16 border-b"
        style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div
                className="border rounded-sm overflow-hidden"
                style={{ borderColor: 'var(--tc-border)' }}
              >
                <img
                  src={PHOTOS.coffeeBarCard}
                  srcSet={`${PHOTOS.coffeeBarCard} 760w, ${PHOTOS.coffeeBar} 1100w`}
                  sizes="(min-width: 1024px) 540px, 100vw"
                  width={760}
                  height={567}
                  loading="lazy"
                  decoding="async"
                  alt="Barista TuangCerita menuang air panas untuk seduh manual di meja bar beton"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-4xl font-bold leading-tight">
                Dibangun untuk mereka yang butuh duduk lama tanpa terburu-buru.
              </h2>
              <p className="text-base leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                TuangCerita berawal dari kebiasaan para pendirinya mencari kedai kopi yang tetap tenang lewat tengah malam. Kami memadukan dinding beton terbuka, meja baja kokoh, dan cahaya lampu kuning agar mata tidak cepat lelah saat menatap layar.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('tentang')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold border-b pb-0.5 cursor-pointer"
                style={{ color: 'var(--tc-accent-ink)', borderColor: 'var(--tc-accent-ink)' }}
              >
                <span>Baca cerita lengkap &amp; profil barista</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Promo Mingguan */}
      <section className="py-16 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-4xl font-bold">Promo mingguan</h2>
              <p className="text-base mt-2" style={{ color: 'var(--tc-muted)' }}>
                Penawaran tetap untuk menemani jam produktif pagi hingga lewat tengah malam.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('acara')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold border-b pb-0.5 cursor-pointer"
              style={{ color: 'var(--tc-accent-ink)', borderColor: 'var(--tc-accent-ink)' }}
            >
              <span>Lihat agenda &amp; acara</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE_CONFIG.promos.map((promo) => (
              <article
                key={promo.id}
                className="border rounded-sm overflow-hidden flex flex-col"
                style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
              >
                <img
                  src={promo.image}
                  width={760}
                  height={567}
                  loading="lazy"
                  decoding="async"
                  alt={promo.imageAlt}
                  className="w-full aspect-[4/3] object-cover border-b"
                  style={{ borderColor: 'var(--tc-border)' }}
                />
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs mb-2" style={{ color: 'var(--tc-muted)' }}>
                    {promo.schedule}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{promo.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--tc-muted)' }}>
                    {promo.summary}
                  </p>
                  <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-sm border tabular-nums"
                      style={{
                        borderColor: 'var(--tc-accent-ink)',
                        color: 'var(--tc-accent-ink)',
                      }}
                    >
                      {promo.priceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('menu')}
                      className="text-xs font-semibold border-b pb-0.5 cursor-pointer"
                      style={{ color: 'var(--tc-text)', borderColor: 'var(--tc-text)' }}
                    >
                      Pesan
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ulasan Pelanggan (Carousel Keyboard & Sentuh) */}
      <section
        className="py-16 border-b"
        style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-4xl font-bold">Kata pengunjung tetap</h2>
              <p className="text-base mt-2" style={{ color: 'var(--tc-muted)' }}>
                Cerita singkat dari mahasiswa dan pekerja remote yang rutin singgah di Tangerang Kota.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Ulasan sebelumnya"
                onClick={() => goToSlide(slideIdx - 1)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border cursor-pointer"
                style={{ borderColor: 'var(--tc-border)', backgroundColor: 'var(--tc-bg)' }}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Ulasan berikutnya"
                onClick={() => goToSlide(slideIdx + 1)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border cursor-pointer"
                style={{ borderColor: 'var(--tc-border)', backgroundColor: 'var(--tc-bg)' }}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Ulasan pelanggan TuangCerita"
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') goToSlide(slideIdx - 1);
              if (e.key === 'ArrowRight') goToSlide(slideIdx + 1);
            }}
            className="tc-no-scrollbar grid grid-flow-col auto-cols-[100%] md:auto-cols-[calc(50%-12px)] lg:auto-cols-[calc(33.333%-16px)] gap-6 overflow-x-auto snap-x snap-mandatory pb-2"
          >
            {SITE_CONFIG.testimonials.map((t) => (
              <article
                key={t.name}
                className="snap-start p-6 border rounded-sm flex flex-col justify-between gap-6"
                style={{ backgroundColor: 'var(--tc-bg)', borderColor: 'var(--tc-border)' }}
              >
                <p className="text-base leading-relaxed">“{t.quote}”</p>
                <div className="pt-4 border-t" style={{ borderColor: 'var(--tc-border)' }}>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--tc-muted)' }}>
                    {t.role}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-6" role="tablist" aria-label="Pilih ulasan">
            {SITE_CONFIG.testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={i === slideIdx}
                aria-label={`Ulasan ${i + 1}`}
                onClick={() => goToSlide(i)}
                className="h-1 w-7 rounded-xs cursor-pointer transition-colors"
                style={{
                  backgroundColor: i === slideIdx ? 'var(--tc-accent)' : 'var(--tc-border)',
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Ajakan Bertindak Akhir */}
      <section className="py-16">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="p-8 md:p-10 border rounded-sm flex flex-wrap items-center justify-between gap-6"
            style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
          >
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold">
                Butuh meja untuk tim atau sesi begadang malam ini?
              </h2>
              <p className="text-sm sm:text-base mt-2" style={{ color: 'var(--tc-muted)' }}>
                Amankan meja panjang lebih dulu lewat halaman Reservasi atau pesan langsung agar siap saat Anda tiba.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('reservasi')}
                className="h-11 px-6 rounded-sm text-sm font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--tc-accent)',
                  color: 'var(--tc-accent-contrast)',
                }}
              >
                Reservasi Meja
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="h-11 px-6 rounded-sm text-sm font-semibold border cursor-pointer"
                style={{ borderColor: 'var(--tc-text)', color: 'var(--tc-text)' }}
              >
                Pesan Menu
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
