import { type FormEvent, useState } from 'react';
import { ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import { buildWhatsAppUrl, type PageId, PHOTOS, SITE_CONFIG } from '../data/siteData';

export function ReservasiPage() {
  const today = new Date().toISOString().split('T')[0];
  const [name, setName] = useState('');
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Masukkan nama lengkap minimal 2 huruf.';
    if (!date) nextErrors.date = 'Pilih tanggal kedatangan.';
    if (!time) nextErrors.time = 'Pilih jam kedatangan (00.00–23.59).';
    if (guests < 1 || guests > 20) nextErrors.guests = 'Jumlah orang antara 1 sampai 20.';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setReadyUrl(null);
      return;
    }

    const lines = [
      'Halo TuangCerita, saya ingin melakukan reservasi meja:',
      '',
      `Nama: ${name.trim()}`,
      `Tanggal: ${date}`,
      `Jam: ${time} WIB`,
      `Jumlah orang: ${guests} orang`,
    ];
    if (note.trim()) lines.push(`Catatan: ${note.trim()}`);
    setReadyUrl(buildWhatsAppUrl(lines.join('\n')));
  };

  return (
    <div>
      <section className="py-12 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold mb-3" style={{ color: 'var(--tc-accent-ink)' }}>
            Reservasi 24 Jam
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-none">
            Amankan meja kerja Anda lebih awal.
          </h1>
          <p className="text-base sm:text-lg mt-4 max-w-2xl" style={{ color: 'var(--tc-muted)' }}>
            Isi formulir singkat di bawah ini untuk membuat pesan konfirmasi reservasi terformat ke WhatsApp tim kami.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside
            className="lg:col-span-5 p-6 border rounded-sm space-y-5"
            style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
          >
            <h2 className="text-3xl font-bold">Catatan sebelum reservasi</h2>
            <ul className="space-y-4 text-sm">
              <li>
                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--tc-muted)' }}>
                  Jam operasional
                </div>
                <div>{SITE_CONFIG.hours.detail}</div>
              </li>
              <li>
                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--tc-muted)' }}>
                  Lokasi
                </div>
                <div>{SITE_CONFIG.location.fullAddress}</div>
              </li>
              <li>
                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--tc-muted)' }}>
                  Kapasitas meja kelompok
                </div>
                <div>Meja panjang tersedia hingga 10 orang dengan stopkontak di sepanjang sisi meja.</div>
              </li>
              <li>
                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--tc-muted)' }}>
                  Batas waktu tahan meja
                </div>
                <div>Meja ditahan hingga 20 menit setelah jam kedatangan yang disepakati.</div>
              </li>
            </ul>
            <img
              src={PHOTOS.nightWorkspaceCard}
              width={760}
              height={567}
              loading="lazy"
              decoding="async"
              alt="Sudut meja kerja TuangCerita dengan lampu gantung hangat dan stopkontak"
              className="w-full aspect-[4/3] object-cover border rounded-sm"
              style={{ borderColor: 'var(--tc-border)' }}
            />
          </aside>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 p-6 sm:p-8 border rounded-sm space-y-5"
            style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
          >
            <h2 className="text-3xl font-bold">Formulir reservasi meja</h2>

            <div>
              <label htmlFor="res-name" className="block text-sm font-semibold mb-1.5">
                Nama lengkap
              </label>
              <input
                id="res-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Nadia Putri"
                className="w-full h-11 px-3 rounded-sm border text-sm"
                style={{
                  backgroundColor: 'var(--tc-bg)',
                  borderColor: errors.name ? 'var(--tc-error)' : 'var(--tc-border)',
                  color: 'var(--tc-text)',
                }}
              />
              {errors.name && (
                <p className="text-xs mt-1 font-medium" style={{ color: 'var(--tc-error)' }}>
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="res-date" className="block text-sm font-semibold mb-1.5">
                  Tanggal kedatangan
                </label>
                <input
                  id="res-date"
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-11 px-3 rounded-sm border text-sm tabular-nums"
                  style={{
                    backgroundColor: 'var(--tc-bg)',
                    borderColor: errors.date ? 'var(--tc-error)' : 'var(--tc-border)',
                    color: 'var(--tc-text)',
                  }}
                />
              </div>
              <div>
                <label htmlFor="res-time" className="block text-sm font-semibold mb-1.5">
                  Jam (format 24 jam)
                </label>
                <input
                  id="res-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full h-11 px-3 rounded-sm border text-sm tabular-nums"
                  style={{
                    backgroundColor: 'var(--tc-bg)',
                    borderColor: errors.time ? 'var(--tc-error)' : 'var(--tc-border)',
                    color: 'var(--tc-text)',
                  }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="res-guests" className="block text-sm font-semibold mb-1.5">
                Jumlah orang
              </label>
              <input
                id="res-guests"
                type="number"
                min={1}
                max={20}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-sm border text-sm tabular-nums"
                style={{
                  backgroundColor: 'var(--tc-bg)',
                  borderColor: errors.guests ? 'var(--tc-error)' : 'var(--tc-border)',
                  color: 'var(--tc-text)',
                }}
              />
              {errors.guests && (
                <p className="text-xs mt-1 font-medium" style={{ color: 'var(--tc-error)' }}>
                  {errors.guests}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="res-note" className="block text-sm font-semibold mb-1.5">
                Catatan tambahan (opsional)
              </label>
              <textarea
                id="res-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Contoh: butuh area tenang dekat colokan untuk rapat daring"
                className="w-full p-3 rounded-sm border text-sm resize-y"
                style={{
                  backgroundColor: 'var(--tc-bg)',
                  borderColor: 'var(--tc-border)',
                  color: 'var(--tc-text)',
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full h-11 rounded-sm text-sm font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--tc-accent)',
                color: 'var(--tc-accent-contrast)',
              }}
            >
              Siapkan pesan reservasi WhatsApp
            </button>

            {readyUrl && (
              <div
                className="p-4 border rounded-sm space-y-3"
                style={{ borderColor: 'var(--tc-success)', backgroundColor: 'var(--tc-bg)' }}
              >
                <p className="text-sm font-medium" style={{ color: 'var(--tc-success)' }}>
                  Data reservasi valid untuk {name.trim()} ({guests} orang, {date} pukul {time} WIB).
                </p>
                <a
                  href={readyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-sm text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--tc-accent)',
                    color: 'var(--tc-accent-contrast)',
                  }}
                >
                  <span>Buka &amp; kirim di WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

export function KontakPage() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Pertanyaan umum');
  const [message, setMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactUrl, setContactUrl] = useState<string | null>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [email, setEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleContact = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 10) {
      setContactError('Isi nama Anda dan tuliskan pesan minimal 10 karakter.');
      setContactUrl(null);
      return;
    }
    setContactError('');
    setContactUrl(
      buildWhatsAppUrl(
        `Halo TuangCerita,\nTopik: ${topic}\nNama: ${name.trim()}\n\n${message.trim()}`,
      ),
    );
  };

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setNewsletterMsg({ ok: false, text: 'Masukkan alamat email yang valid (contoh: nama@domain.com).' });
      return;
    }
    try {
      window.localStorage.setItem('tuangcerita_newsletter_email', email.trim());
    } catch {
      // Abaikan jika storage diblokir
    }
    setNewsletterMsg({
      ok: true,
      text: `Terima kasih! ${email.trim()} tercatat untuk info jadwal acara dan batch kopi baru.`,
    });
    setEmail('');
  };

  return (
    <div>
      <section className="py-12 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold mb-3" style={{ color: 'var(--tc-accent-ink)' }}>
            Kontak &amp; Bantuan
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-none">
            Mampir kapan saja atau kirim pesan.
          </h1>
          <p className="text-base sm:text-lg mt-4 max-w-2xl" style={{ color: 'var(--tc-muted)' }}>
            Buka setiap hari selama 24 jam di Jalan Villa Mutiara Pluit, Tangerang Kota.
          </p>
        </div>
      </section>

      <section className="py-12 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div
            className="lg:col-span-5 p-6 border rounded-sm"
            style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
          >
            <h2 className="text-3xl font-bold mb-5">Informasi kafe</h2>
            <ul className="space-y-4 text-sm">
              <li>
                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--tc-muted)' }}>
                  Alamat
                </div>
                <div>{SITE_CONFIG.location.fullAddress}</div>
              </li>
              <li>
                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--tc-muted)' }}>
                  Jam operasional
                </div>
                <div>{SITE_CONFIG.hours.summary}</div>
              </li>
              <li>
                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--tc-muted)' }}>
                  WhatsApp
                </div>
                <a
                  href={buildWhatsAppUrl('Halo TuangCerita, saya ingin bertanya.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold border-b pb-0.5 tabular-nums"
                  style={{ color: 'var(--tc-accent-ink)', borderColor: 'var(--tc-accent-ink)' }}
                >
                  {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--tc-muted)' }}>
                  Instagram
                </div>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold border-b pb-0.5"
                  style={{ color: 'var(--tc-accent-ink)', borderColor: 'var(--tc-accent-ink)' }}
                >
                  {SITE_CONFIG.contact.instagramHandle}
                </a>
              </li>
              <li>
                <div className="text-xs font-bold mb-0.5" style={{ color: 'var(--tc-muted)' }}>
                  Email
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold border-b pb-0.5"
                  style={{ color: 'var(--tc-accent-ink)', borderColor: 'var(--tc-accent-ink)' }}
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>

            <div
              className="mt-6 p-6 border border-dashed rounded-sm flex flex-col items-center text-center gap-3"
              style={{ borderColor: 'var(--tc-border)', backgroundColor: 'var(--tc-bg)' }}
            >
              <MapPin className="w-5 h-5" style={{ color: 'var(--tc-accent-ink)' }} />
              <p className="text-xs" style={{ color: 'var(--tc-muted)' }}>
                Slot peta statis (ganti dengan gambar peta atau sematan resmi milik klien).
              </p>
              <a
                href={SITE_CONFIG.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-4 inline-flex items-center gap-1.5 rounded-sm border text-xs font-semibold"
                style={{ borderColor: 'var(--tc-text)', color: 'var(--tc-text)' }}
              >
                <span>Buka di Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <form
            onSubmit={handleContact}
            noValidate
            className="lg:col-span-7 p-6 sm:p-8 border rounded-sm space-y-5"
            style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
          >
            <h2 className="text-3xl font-bold">Kirim pesan via WhatsApp</h2>

            <div>
              <label htmlFor="c-name" className="block text-sm font-semibold mb-1.5">
                Nama
              </label>
              <input
                id="c-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama Anda"
                className="w-full h-11 px-3 rounded-sm border text-sm"
                style={{
                  backgroundColor: 'var(--tc-bg)',
                  borderColor: 'var(--tc-border)',
                  color: 'var(--tc-text)',
                }}
              />
            </div>

            <div>
              <label htmlFor="c-topic" className="block text-sm font-semibold mb-1.5">
                Topik
              </label>
              <select
                id="c-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full h-11 px-3 rounded-sm border text-sm"
                style={{
                  backgroundColor: 'var(--tc-bg)',
                  borderColor: 'var(--tc-border)',
                  color: 'var(--tc-text)',
                }}
              >
                <option>Pertanyaan umum</option>
                <option>Kerja sama &amp; acara</option>
                <option>Pesanan rombongan</option>
                <option>Saran &amp; masukan</option>
              </select>
            </div>

            <div>
              <label htmlFor="c-msg" className="block text-sm font-semibold mb-1.5">
                Pesan
              </label>
              <textarea
                id="c-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan pertanyaan atau kebutuhan Anda..."
                className="w-full p-3 rounded-sm border text-sm resize-y"
                style={{
                  backgroundColor: 'var(--tc-bg)',
                  borderColor: 'var(--tc-border)',
                  color: 'var(--tc-text)',
                }}
              />
            </div>

            {contactError && (
              <p className="text-xs font-medium" style={{ color: 'var(--tc-error)' }}>
                {contactError}
              </p>
            )}

            <button
              type="submit"
              className="w-full h-11 rounded-sm text-sm font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--tc-accent)',
                color: 'var(--tc-accent-contrast)',
              }}
            >
              Siapkan pesan WhatsApp
            </button>

            {contactUrl && (
              <div
                className="p-4 border rounded-sm flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: 'var(--tc-success)', backgroundColor: 'var(--tc-bg)' }}
              >
                <span className="text-sm" style={{ color: 'var(--tc-success)' }}>
                  Pesan siap dikirim ke tim kami.
                </span>
                <a
                  href={contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-sm text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--tc-accent)',
                    color: 'var(--tc-accent-contrast)',
                  }}
                >
                  <span>Buka WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        className="py-14 border-b"
        style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-2">Pertanyaan yang sering ditanyakan</h2>
          <p className="text-sm mb-8" style={{ color: 'var(--tc-muted)' }}>
            Ringkasan mengenai WiFi, colokan, parkir, halal, reservasi, pembayaran, dan jam buka malam.
          </p>
          <div className="border-t" style={{ borderColor: 'var(--tc-border)' }}>
            {SITE_CONFIG.faq.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="border-b"
                  style={{ borderColor: 'var(--tc-border)' }}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaq(expanded ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left text-base font-semibold cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <p
                      className="pb-5 text-sm leading-relaxed max-w-3xl"
                      style={{ color: 'var(--tc-muted)' }}
                    >
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-14">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">Kabar jadwal acara &amp; batch kopi baru</h2>
          <p className="text-sm mt-2 mb-5 max-w-xl" style={{ color: 'var(--tc-muted)' }}>
            Satu email ringkas per bulan berisi jadwal Co-Working Night, workshop, dan rilis biji kopi lokal baru.
          </p>
          <form onSubmit={handleNewsletter} noValidate className="max-w-lg space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                aria-label="Alamat email newsletter"
                className="flex-1 h-11 px-3 rounded-sm border text-sm"
                style={{
                  backgroundColor: 'var(--tc-surface)',
                  borderColor: 'var(--tc-border)',
                  color: 'var(--tc-text)',
                }}
              />
              <button
                type="submit"
                className="h-11 px-6 rounded-sm text-sm font-semibold cursor-pointer shrink-0"
                style={{
                  backgroundColor: 'var(--tc-accent)',
                  color: 'var(--tc-accent-contrast)',
                }}
              >
                Daftar
              </button>
            </div>
            {newsletterMsg && (
              <p
                className="text-xs font-medium"
                style={{ color: newsletterMsg.ok ? 'var(--tc-success)' : 'var(--tc-error)' }}
              >
                {newsletterMsg.text}
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <section className="py-24">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div
          className="font-bold leading-none tabular-nums"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(4.5rem, 12vw, 8rem)',
            color: 'var(--tc-accent-ink)',
          }}
        >
          404
        </div>
        <h1 className="text-4xl md:text-5xl font-bold">
          Halaman yang Anda cari belum tersedia.
        </h1>
        <p className="text-base max-w-xl" style={{ color: 'var(--tc-muted)' }}>
          Mungkin tautannya sudah dipindahkan atau ada salah ketik pada alamat. Anda bisa kembali ke beranda atau langsung membuka papan menu kami.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('index')}
            className="h-11 px-6 rounded-sm text-sm font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--tc-accent)',
              color: 'var(--tc-accent-contrast)',
            }}
          >
            Kembali ke Beranda
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="h-11 px-6 rounded-sm text-sm font-semibold border cursor-pointer"
            style={{ borderColor: 'var(--tc-text)', color: 'var(--tc-text)' }}
          >
            Lihat Menu
          </button>
        </div>
      </div>
    </section>
  );
}
