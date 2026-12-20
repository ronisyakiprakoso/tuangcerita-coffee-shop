import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, QrCode, Search, Trash2, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatRupiah,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  SITE_CONFIG,
} from '../data/siteData';

type PaymentMethod = 'qris' | 'kasir';

interface MenuPageProps {
  cart: Record<string, number>;
  customerName: string;
  customerNote: string;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
  onCustomerNameChange: (val: string) => void;
  onCustomerNoteChange: (val: string) => void;
  onToast: (msg: string) => void;
}

export function MenuPage({
  cart,
  customerName,
  customerNote,
  onUpdateQty,
  onClearCart,
  onCustomerNameChange,
  onCustomerNoteChange,
  onToast,
}: MenuPageProps) {
  const [category, setCategory] = useState<MenuCategory>('Semua');
  const [query, setQuery] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('qris');
  const [qrisOpen, setQrisOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedNominal, setCopiedNominal] = useState(false);

  useEffect(() => {
    if (!qrisOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrisOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [qrisOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catOk = category === 'Semua' || item.category === category;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [category, query]);

  const groups = useMemo(() => {
    const order =
      category === 'Semua'
        ? MENU_CATEGORIES.filter((c) => c !== 'Semua')
        : [category];
    return order
      .map((cat) => ({
        category: cat,
        items: filtered.filter((i) => i.category === cat),
      }))
      .filter((g) => g.items.length > 0);
  }, [category, filtered]);

  const cartRows = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        if (!item) return null;
        return { item, qty, subtotal: item.price * qty };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null);
  }, [cart]);

  const totalItems = cartRows.reduce((sum, r) => sum + r.qty, 0);
  const totalPrice = cartRows.reduce((sum, r) => sum + r.subtotal, 0);

  const waMessage = useMemo(() => {
    if (!cartRows.length) return '';
    const lines = [`Halo ${SITE_CONFIG.brand.name}, saya ingin memesan:`, ''];
    cartRows.forEach((row, i) => {
      lines.push(`${i + 1}. ${row.item.name} x${row.qty} — ${formatRupiah(row.subtotal)}`);
    });
    lines.push('', `Total: ${formatRupiah(totalPrice)}`);
    if (paymentMethod === 'qris') {
      lines.push(
        `Pembayaran: QRIS a.n. ${SITE_CONFIG.payment.merchantName} (bukti transfer akan dilampirkan)`,
      );
    } else {
      lines.push('Pembayaran: Bayar di kasir (tunai / QRIS / debit)');
    }
    if (customerName.trim()) lines.push(`Nama: ${customerName.trim()}`);
    if (customerNote.trim()) lines.push(`Catatan: ${customerNote.trim()}`);
    return lines.join('\n');
  }, [cartRows, customerName, customerNote, paymentMethod, totalPrice]);

  const handleCopy = async () => {
    if (!waMessage) return;
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      onToast('Format pesanan disalin ke papan klip.');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast('Tidak dapat menyalin otomatis.');
    }
  };

  const handleCopyNominal = async () => {
    try {
      await navigator.clipboard.writeText(String(totalPrice));
      setCopiedNominal(true);
      onToast(`Nominal ${formatRupiah(totalPrice)} disalin.`);
      window.setTimeout(() => setCopiedNominal(false), 1800);
    } catch {
      onToast('Tidak dapat menyalin nominal otomatis.');
    }
  };

  return (
    <div>
      <section className="py-12 border-b" style={{ borderColor: 'var(--tc-border)' }}>
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold mb-3" style={{ color: 'var(--tc-accent-ink)' }}>
            Papan Menu · Tersedia 24 jam
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-none">
            Pilih minuman dan teman kerja Anda.
          </h1>
          <p className="text-base sm:text-lg mt-4 max-w-2xl" style={{ color: 'var(--tc-muted)' }}>
            24 menu dibuat segar saat dikonfirmasi. Tambahkan ke keranjang, pilih pembayaran QRIS atau di kasir, lalu kirim konfirmasi ke WhatsApp kami.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Toolbar filter & pencarian */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori menu">
              {MENU_CATEGORIES.map((cat) => {
                const selected = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(cat)}
                    className="h-10 px-4 text-sm font-semibold rounded-sm border cursor-pointer transition-colors"
                    style={{
                      backgroundColor: selected ? 'var(--tc-text)' : 'transparent',
                      borderColor: selected ? 'var(--tc-text)' : 'var(--tc-border)',
                      color: selected ? 'var(--tc-bg)' : 'var(--tc-muted)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--tc-muted)' }}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari menu, misal V60 atau vegetarian..."
                aria-label="Cari menu"
                className="w-full h-11 pl-10 pr-3 rounded-sm border text-sm"
                style={{
                  backgroundColor: 'var(--tc-surface)',
                  borderColor: 'var(--tc-border)',
                  color: 'var(--tc-text)',
                }}
              />
            </div>
          </div>

          {/* Layout Papan Menu + Keranjang Sticky */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div
              className="lg:col-span-8 p-6 sm:p-8 border rounded-sm"
              style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
            >
              {groups.length === 0 ? (
                <div className="py-12 text-center text-sm" style={{ color: 'var(--tc-muted)' }}>
                  Menu yang dicari tidak ditemukan. Coba kata kunci lain atau pilih kategori Semua.
                </div>
              ) : (
                groups.map((group, gIdx) => (
                  <div key={group.category} className={gIdx > 0 ? 'mt-10' : ''}>
                    <div
                      className="flex items-baseline justify-between pb-3 border-b-2 mb-2"
                      style={{ borderColor: 'var(--tc-text)' }}
                    >
                      <h2 className="text-3xl font-bold">{group.category}</h2>
                      <span className="text-xs tabular-nums" style={{ color: 'var(--tc-muted)' }}>
                        {group.items.length} item
                      </span>
                    </div>

                    {group.items.map((item, iIdx) => {
                      const qty = cart[item.id] || 0;
                      return (
                        <article
                          key={item.id}
                          className={`py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                            iIdx < group.items.length - 1 ? 'border-b border-dashed' : ''
                          }`}
                          style={{ borderColor: 'var(--tc-border)' }}
                        >
                          <div className="flex-1">
                            <div className="flex flex-wrap items-baseline gap-2.5">
                              <h3 className="text-2xl font-bold leading-tight">{item.name}</h3>
                              <span className="text-xs" style={{ color: 'var(--tc-muted)' }}>
                                {item.tags.join(' · ')}
                              </span>
                            </div>
                            <p
                              className="text-sm mt-1 leading-relaxed"
                              style={{ color: 'var(--tc-muted)' }}
                            >
                              {item.description}
                            </p>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                            <span className="text-base font-bold tabular-nums">
                              {formatRupiah(item.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="h-9 px-3.5 text-xs font-semibold rounded-sm border cursor-pointer whitespace-nowrap transition-colors hover:border-[var(--tc-text)]"
                              style={{
                                backgroundColor: qty > 0 ? 'var(--tc-accent)' : 'var(--tc-bg)',
                                borderColor: qty > 0 ? 'var(--tc-accent)' : 'var(--tc-border)',
                                color: qty > 0 ? 'var(--tc-accent-contrast)' : 'var(--tc-text)',
                              }}
                            >
                              {qty > 0 ? `Tambah (${qty})` : 'Tambah ke pesanan'}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Keranjang Pesanan */}
            <aside
              className="lg:col-span-4 lg:sticky lg:top-20 p-6 border rounded-sm"
              style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
              aria-label="Keranjang pesanan"
            >
              <div
                className="flex items-baseline justify-between pb-4 border-b"
                style={{ borderColor: 'var(--tc-border)' }}
              >
                <h3 className="text-2xl font-bold">Keranjang Pesanan</h3>
                <span className="text-xs tabular-nums" style={{ color: 'var(--tc-muted)' }}>
                  {totalItems} item
                </span>
              </div>

              {cartRows.length === 0 ? (
                <p className="py-8 text-center text-sm" style={{ color: 'var(--tc-muted)' }}>
                  Keranjang masih kosong. Pilih menu di papan sebelah kiri untuk mulai memesan.
                </p>
              ) : (
                <div className="my-4">
                  {cartRows.map((row) => (
                    <div
                      key={row.item.id}
                      className="py-3 space-y-2 border-b last:border-b-0"
                      style={{ borderColor: 'var(--tc-border)' }}
                    >
                      <div className="flex justify-between gap-2 text-sm font-semibold">
                        <span>{row.item.name}</span>
                        <span className="tabular-nums shrink-0">{formatRupiah(row.subtotal)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs tabular-nums" style={{ color: 'var(--tc-muted)' }}>
                          {formatRupiah(row.item.price)} / porsi
                        </span>
                        <div
                          className="inline-flex items-center border rounded-sm"
                          style={{ borderColor: 'var(--tc-border)' }}
                        >
                          <button
                            type="button"
                            aria-label={`Kurangi ${row.item.name}`}
                            onClick={() => onUpdateQty(row.item.id, -1)}
                            className="w-8 h-8 font-bold cursor-pointer hover:bg-[var(--tc-bg)]"
                          >
                            −
                          </button>
                          <span className="min-w-7 text-center text-sm font-semibold tabular-nums">
                            {row.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Tambah ${row.item.name}`}
                            onClick={() => onUpdateQty(row.item.id, 1)}
                            className="w-8 h-8 font-bold cursor-pointer hover:bg-[var(--tc-bg)]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div
                className="flex items-baseline justify-between py-4 border-t-2 mb-4 font-bold"
                style={{ borderColor: 'var(--tc-text)' }}
              >
                <span className="text-sm">Total sementara</span>
                <span
                  className="text-3xl tabular-nums"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {formatRupiah(totalPrice)}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="preview-cart-name" className="block text-sm font-semibold mb-1.5">
                    Nama pemesan
                  </label>
                  <input
                    id="preview-cart-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => onCustomerNameChange(e.target.value)}
                    placeholder="Contoh: Bima"
                    className="w-full h-11 px-3 rounded-sm border text-sm"
                    style={{
                      backgroundColor: 'var(--tc-bg)',
                      borderColor: 'var(--tc-border)',
                      color: 'var(--tc-text)',
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="preview-cart-note" className="block text-sm font-semibold mb-1.5">
                    Catatan pesanan
                  </label>
                  <textarea
                    id="preview-cart-note"
                    value={customerNote}
                    onChange={(e) => onCustomerNoteChange(e.target.value)}
                    placeholder="Contoh: kurang gula, es sedikit, meja sudut"
                    rows={2}
                    className="w-full p-3 rounded-sm border text-sm resize-y"
                    style={{
                      backgroundColor: 'var(--tc-bg)',
                      borderColor: 'var(--tc-border)',
                      color: 'var(--tc-text)',
                    }}
                  />
                </div>

                {/* Pilihan metode pembayaran */}
                <div>
                  <span className="block text-sm font-semibold mb-1.5">Metode pembayaran</span>
                  <div
                    className="grid grid-cols-2 gap-1 p-1 border rounded-sm"
                    style={{ borderColor: 'var(--tc-border)', backgroundColor: 'var(--tc-bg)' }}
                    role="group"
                    aria-label="Pilih metode pembayaran"
                  >
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('qris')}
                      aria-pressed={paymentMethod === 'qris'}
                      className="h-9 text-xs font-semibold rounded-sm cursor-pointer transition-colors"
                      style={{
                        backgroundColor:
                          paymentMethod === 'qris' ? 'var(--tc-text)' : 'transparent',
                        color: paymentMethod === 'qris' ? 'var(--tc-bg)' : 'var(--tc-muted)',
                      }}
                    >
                      QRIS
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('kasir')}
                      aria-pressed={paymentMethod === 'kasir'}
                      className="h-9 text-xs font-semibold rounded-sm cursor-pointer transition-colors"
                      style={{
                        backgroundColor:
                          paymentMethod === 'kasir' ? 'var(--tc-text)' : 'transparent',
                        color: paymentMethod === 'kasir' ? 'var(--tc-bg)' : 'var(--tc-muted)',
                      }}
                    >
                      Bayar di Kasir
                    </button>
                  </div>
                </div>

                {cartRows.length > 0 ? (
                  <div className="space-y-2">
                    {paymentMethod === 'qris' && (
                      <button
                        type="button"
                        onClick={() => setQrisOpen(true)}
                        className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm text-sm font-semibold cursor-pointer"
                        style={{
                          backgroundColor: 'var(--tc-accent)',
                          color: 'var(--tc-accent-contrast)',
                        }}
                      >
                        <QrCode className="w-4 h-4" />
                        <span>Bayar via QRIS</span>
                      </button>
                    )}

                    <a
                      href={buildWhatsAppUrl(waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm text-sm font-semibold ${
                        paymentMethod === 'kasir' ? '' : 'border'
                      }`}
                      style={
                        paymentMethod === 'kasir'
                          ? {
                              backgroundColor: 'var(--tc-accent)',
                              color: 'var(--tc-accent-contrast)',
                            }
                          : {
                              backgroundColor: 'var(--tc-bg)',
                              borderColor: 'var(--tc-text)',
                              color: 'var(--tc-text)',
                            }
                      }
                    >
                      <span>Kirim pesanan via WhatsApp</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="h-9 inline-flex items-center justify-center gap-1.5 rounded-sm border text-xs font-semibold cursor-pointer"
                        style={{ borderColor: 'var(--tc-border)', backgroundColor: 'var(--tc-bg)' }}
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Disalin' : 'Salin teks'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="h-9 inline-flex items-center justify-center gap-1.5 rounded-sm border text-xs font-semibold cursor-pointer"
                        style={{ borderColor: 'var(--tc-border)', backgroundColor: 'var(--tc-bg)' }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Kosongkan</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div
                      className="w-full h-11 inline-flex items-center justify-center rounded-sm border text-sm font-semibold"
                      style={{
                        borderColor: 'var(--tc-border)',
                        color: 'var(--tc-muted)',
                        backgroundColor: 'var(--tc-bg)',
                      }}
                    >
                      Pilih menu terlebih dahulu
                    </div>
                    <button
                      type="button"
                      onClick={() => setQrisOpen(true)}
                      className="w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-sm border text-xs font-semibold cursor-pointer"
                      style={{ borderColor: 'var(--tc-border)', color: 'var(--tc-text)' }}
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>Lihat kode QRIS toko</span>
                    </button>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Modal Pembayaran QRIS */}
      {qrisOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'var(--tc-overlay)' }}
          role="dialog"
          aria-modal="true"
          aria-label="Pembayaran QRIS TuangCerita"
          onClick={() => setQrisOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[92vh] overflow-y-auto border rounded-sm"
            style={{ backgroundColor: 'var(--tc-bg)', borderColor: 'var(--tc-border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="px-5 py-4 border-b flex items-center justify-between gap-4"
              style={{ borderColor: 'var(--tc-border)' }}
            >
              <div>
                <h2 className="text-2xl font-bold leading-none">Pembayaran QRIS</h2>
                <p className="text-xs mt-1" style={{ color: 'var(--tc-muted)' }}>
                  {SITE_CONFIG.payment.provider}
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup jendela QRIS"
                onClick={() => setQrisOpen(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-sm border cursor-pointer"
                style={{ borderColor: 'var(--tc-border)', color: 'var(--tc-text)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {totalPrice > 0 && (
                <div
                  className="p-3.5 border rounded-sm flex items-center justify-between gap-3"
                  style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
                >
                  <div>
                    <div className="text-xs" style={{ color: 'var(--tc-muted)' }}>
                      Total pembayaran
                    </div>
                    <div
                      className="text-2xl font-bold tabular-nums leading-tight"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {formatRupiah(totalPrice)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyNominal}
                    className="h-9 px-3 inline-flex items-center gap-1.5 rounded-sm border text-xs font-semibold cursor-pointer whitespace-nowrap"
                    style={{ borderColor: 'var(--tc-border)', backgroundColor: 'var(--tc-bg)' }}
                  >
                    {copiedNominal ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedNominal ? 'Disalin' : 'Salin nominal'}</span>
                  </button>
                </div>
              )}

              {/* Bingkai putih bersih agar kode QRIS selalu mudah dipindai di mode gelap maupun terang */}
              <div className="bg-white p-3 rounded-sm border border-[#d4d4d0] flex justify-center">
                <img
                  src={SITE_CONFIG.payment.qrisImage}
                  alt={`Kode QRIS GoPay Merchant atas nama ${SITE_CONFIG.payment.merchantName} NMID ${SITE_CONFIG.payment.nmid}`}
                  className="w-full max-w-[300px] h-auto rounded-xs"
                />
              </div>

              <div
                className="text-xs space-y-1 p-3 border rounded-sm"
                style={{ backgroundColor: 'var(--tc-surface)', borderColor: 'var(--tc-border)' }}
              >
                <div className="flex justify-between gap-2">
                  <span style={{ color: 'var(--tc-muted)' }}>Nama merchant</span>
                  <span className="font-semibold">{SITE_CONFIG.payment.merchantName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span style={{ color: 'var(--tc-muted)' }}>NMID</span>
                  <span className="font-semibold tabular-nums">{SITE_CONFIG.payment.nmid}</span>
                </div>
              </div>

              <ol
                className="text-xs space-y-1.5 leading-relaxed list-decimal list-inside"
                style={{ color: 'var(--tc-muted)' }}
              >
                <li>Pindai atau unduh gambar QRIS lalu unggah di aplikasi m-banking/e-wallet Anda.</li>
                <li>
                  Masukkan nominal tepat{' '}
                  {totalPrice > 0 ? (
                    <strong style={{ color: 'var(--tc-text)' }}>{formatRupiah(totalPrice)}</strong>
                  ) : (
                    'sesuai total pesanan'
                  )}{' '}
                  dan pastikan nama penerima <strong style={{ color: 'var(--tc-text)' }}>{SITE_CONFIG.payment.merchantName}</strong>.
                </li>
                <li>Lampirkan tangkapan layar bukti bayar saat mengirim pesan ke WhatsApp kami.</li>
              </ol>

              <div className="flex flex-col gap-2 pt-1">
                {cartRows.length > 0 && (
                  <a
                    href={buildWhatsAppUrl(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-sm text-sm font-semibold"
                    style={{
                      backgroundColor: 'var(--tc-accent)',
                      color: 'var(--tc-accent-contrast)',
                    }}
                  >
                    <span>Kirim pesanan &amp; konfirmasi WA</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={SITE_CONFIG.payment.qrisImage}
                  download="qris-tuangcerita.png"
                  className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-sm border text-xs font-semibold"
                  style={{ borderColor: 'var(--tc-text)', color: 'var(--tc-text)' }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh gambar QRIS</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
