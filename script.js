/* ==========================================================
   LOTÉRA — script.js
   Data produk & artikel, ilustrasi furnitur, header, footer,
   keranjang, favorit, bahasa ID/EN, tema terang/gelap.
   ========================================================== */

document.documentElement.classList.add('js');
const qp = new URLSearchParams(location.search);
const $ = s => document.querySelector(s);
const rp = n => 'Rp ' + n.toLocaleString('id-ID');
const ld = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d } catch (e) { return d } };
const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} };

let lang = 'id',      /* bahasa dikunci Indonesia */
    theme = 'light',  /* tema dikunci terang */
    cart = ld('ma_cart', {}),
    wish = ld('ma_wish', []);

const T = (a, b) => lang === 'en' ? b : a;
const X = a => a[lang === 'en' ? 1 : 0];

/* ---------- Ikon ---------- */
const SUN = '<svg class="sv" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>';
const MOON = '<svg class="sv" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
const HT = '<svg class="sv" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
const BAG = '<svg class="sv" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/></svg>';
const MENU = '<svg class="sv" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg>';

/* ---------- Ilustrasi furnitur ----------
   Setiap furnitur digambar dengan tiga nada bahan:
   m = warna utama, l = terang, d = gelap. Kuningan konstan. */
const TN = {
  cog:   ['#7b4a2a', '#a0683d', '#4a2a16'],   // kulit cognac
  bou:   ['#c9bfae', '#ddd5c6', '#9e9482'],   // bouclé
  wal:   ['#4a3225', '#6b4a36', '#2b1b13'],   // walnut
  sand:  ['#b79d7a', '#cdb794', '#8a7456'],   // beludru champagne
  mocha: ['#4b3326', '#6a4a38', '#2b1c14'],   // beludru cokelat
  trav:  ['#d9cdb8', '#ebe2d0', '#b3a78f'],   // travertine
  lin:   ['#b7b09f', '#d9d3c4', '#8e8877'],   // linen
  burl:  ['#6b4129', '#8c5a3a', '#3d2314']    // veneer burl
};
const DT = { sofa: 'cog', chair: 'cog', arm: 'mocha', table: 'wal', coffee: 'trav', bed: 'sand', lamp: 'lin', tlamp: 'lin', cab: 'burl', buf: 'wal' };
const B = '#b8964f', BL = '#dcc38d';

const FORM = {
  sofa: ([m, l, d]) => `
    <rect x="40" y="48" width="160" height="62" rx="16" fill="${m}"/>
    <rect x="52" y="56" width="66" height="48" rx="11" fill="${l}" opacity=".5"/><rect x="122" y="56" width="66" height="48" rx="11" fill="${l}" opacity=".5"/>
    <rect x="24" y="80" width="36" height="62" rx="15" fill="${m}"/><rect x="180" y="80" width="36" height="62" rx="15" fill="${m}"/>
    <rect x="28" y="84" width="6" height="40" rx="3" fill="#fff" opacity=".1"/><rect x="184" y="84" width="6" height="40" rx="3" fill="#fff" opacity=".1"/>
    <rect x="56" y="100" width="128" height="30" rx="9" fill="${l}"/>
    <rect x="60" y="102" width="120" height="4" rx="2" fill="#fff" opacity=".18"/>
    <path d="M120 106v22" stroke="${d}" stroke-width="1.5"/>
    <rect x="28" y="128" width="184" height="14" rx="5" fill="${d}"/>
    <rect x="38" y="140" width="5" height="14" rx="1" fill="${B}"/><rect x="197" y="140" width="5" height="14" rx="1" fill="${B}"/>`,
  chair: ([m, l, d]) => `
    <path d="M92 112L88 148M148 112L152 148" stroke="${d}" stroke-width="5" opacity=".6"/>
    <rect x="86" y="28" width="68" height="84" rx="26" fill="${m}"/>
    <rect x="95" y="37" width="50" height="66" rx="18" fill="${l}" opacity=".85"/>
    <rect x="100" y="42" width="40" height="56" rx="14" fill="none" stroke="${BL}" stroke-width="1" stroke-dasharray="2 3" opacity=".7"/>
    <rect x="80" y="106" width="80" height="16" rx="6" fill="${l}"/>
    <rect x="82" y="120" width="76" height="7" rx="2" fill="${d}"/>
    <path d="M85 127h7l-4 24h-6zM148 127h7l3 24h-6z" fill="${d}"/>
    <rect x="81" y="150" width="7" height="3" fill="${B}"/><rect x="152" y="150" width="7" height="3" fill="${B}"/>`,
  arm: ([m, l, d]) => `
    <rect x="58" y="30" width="124" height="86" rx="34" fill="${m}"/>
    <rect x="72" y="44" width="96" height="56" rx="24" fill="${l}" opacity=".55"/>
    <rect x="44" y="76" width="38" height="58" rx="17" fill="${m}"/><rect x="158" y="76" width="38" height="58" rx="17" fill="${m}"/>
    <rect x="48" y="80" width="6" height="36" rx="3" fill="#fff" opacity=".1"/><rect x="162" y="80" width="6" height="36" rx="3" fill="#fff" opacity=".1"/>
    <rect x="76" y="96" width="88" height="28" rx="10" fill="${l}"/>
    <rect x="80" y="98" width="80" height="4" rx="2" fill="#fff" opacity=".16"/>
    <rect x="50" y="124" width="140" height="13" rx="4" fill="${d}"/>
    <rect x="58" y="136" width="4" height="17" fill="${B}"/><rect x="178" y="136" width="4" height="17" fill="${B}"/>`,
  table: ([m, l, d]) => `
    <path d="M106 86Q112 118 98 142H142Q128 118 134 86Z" fill="${d}"/>
    <ellipse cx="120" cy="146" rx="40" ry="7" fill="${d}"/><ellipse cx="120" cy="144" rx="40" ry="6" fill="${m}"/>
    <ellipse cx="120" cy="86" rx="104" ry="20" fill="${d}"/>
    <ellipse cx="120" cy="80" rx="104" ry="20" fill="${m}"/>
    <ellipse cx="104" cy="74" rx="74" ry="10" fill="#fff" opacity=".09"/>
    <ellipse cx="120" cy="80" rx="96" ry="17" fill="none" stroke="${B}" stroke-width="1.2"/>`,
  coffee: ([m, l, d]) => `
    <path d="M70 108L60 150M170 108L180 150M120 114V152" stroke="${B}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="120" cy="104" rx="86" ry="17" fill="${d}"/>
    <ellipse cx="120" cy="98" rx="86" ry="17" fill="${m}"/>
    <ellipse cx="106" cy="93" rx="56" ry="8" fill="#fff" opacity=".22"/>
    <ellipse cx="120" cy="98" rx="80" ry="14" fill="none" stroke="${B}" stroke-width="1"/>`,
  bed: ([m, l, d]) => `
    <rect x="34" y="22" width="172" height="86" rx="10" fill="${m}"/>
    <rect x="34" y="22" width="172" height="8" rx="4" fill="#fff" opacity=".08"/>
    ${[48, 72, 96, 120, 144, 168, 192].map((x, i) => `<path d="M${x} 32V100" stroke="${d}" stroke-width="1" opacity=".5"/>`).join('')}
    ${[44, 68].map(y => [60, 84, 108, 132, 156, 180].map(x => `<circle cx="${x}" cy="${y}" r="1.8" fill="${B}"/>`).join('')).join('')}
    <rect x="30" y="104" width="180" height="26" rx="6" fill="#e9e3d5"/>
    <rect x="46" y="90" width="60" height="22" rx="10" fill="#f3efe5"/><rect x="134" y="90" width="60" height="22" rx="10" fill="#f3efe5"/>
    <rect x="30" y="112" width="180" height="20" rx="4" fill="${l}"/>
    <rect x="30" y="112" width="180" height="4" rx="2" fill="#fff" opacity=".16"/>
    <rect x="26" y="130" width="188" height="14" rx="3" fill="${d}"/>
    <rect x="32" y="144" width="6" height="10" fill="${B}"/><rect x="202" y="144" width="6" height="10" fill="${B}"/>`,
  lamp: ([m, l, d]) => `
    <circle cx="120" cy="60" r="62" fill="${B}" opacity=".1"/>
    <path d="M82 20H158L176 76H64Z" fill="${l}"/>
    <path d="M82 20H120L110 76H64Z" fill="#fff" opacity=".14"/>
    <ellipse cx="120" cy="76" rx="56" ry="6" fill="${d}" opacity=".35"/>
    <ellipse cx="120" cy="20" rx="38" ry="4" fill="#fff" opacity=".3"/>
    <rect x="118" y="80" width="4" height="66" fill="${B}"/>
    <ellipse cx="120" cy="149" rx="30" ry="6" fill="${B}"/><ellipse cx="120" cy="147" rx="30" ry="5" fill="${BL}"/>`,
  tlamp: ([m, l, d]) => `
    <circle cx="120" cy="80" r="64" fill="${B}" opacity=".1"/>
    <path d="M90 30H150L164 72H76Z" fill="${l}"/>
    <path d="M90 30H120L110 72H76Z" fill="#fff" opacity=".14"/>
    <ellipse cx="120" cy="72" rx="44" ry="5" fill="${d}" opacity=".3"/>
    <rect x="114" y="72" width="12" height="10" fill="${B}"/>
    <ellipse cx="120" cy="106" rx="28" ry="30" fill="${B}" opacity=".22" stroke="${B}" stroke-width="1.2"/>
    <ellipse cx="111" cy="98" rx="6" ry="12" fill="#fff" opacity=".25"/>
    <rect x="108" y="132" width="24" height="8" fill="${d}"/>
    <rect x="92" y="138" width="56" height="14" rx="3" fill="${m}"/>`,
  cab: ([m, l, d]) => `
    <rect x="68" y="146" width="5" height="8" fill="${B}"/><rect x="167" y="146" width="5" height="8" fill="${B}"/>
    <rect x="66" y="18" width="108" height="130" rx="3" fill="${m}"/>
    <rect x="61" y="12" width="118" height="9" rx="2" fill="${d}"/>
    <ellipse cx="96" cy="60" rx="10" ry="22" fill="${d}" opacity=".22"/><ellipse cx="148" cy="108" rx="12" ry="20" fill="${d}" opacity=".22"/>
    <rect x="73" y="30" width="46" height="108" rx="2" fill="${l}" opacity=".35" stroke="${d}" stroke-width="1"/>
    <rect x="121" y="30" width="46" height="108" rx="2" fill="${l}" opacity=".35" stroke="${d}" stroke-width="1"/>
    <path d="M75 66h42M75 102h42M123 66h42M123 102h42" stroke="${B}" stroke-width="1" opacity=".6"/>
    <rect x="112" y="78" width="3" height="24" rx="1" fill="${B}"/><rect x="125" y="78" width="3" height="24" rx="1" fill="${B}"/>`,
  buf: ([m, l, d]) => `
    <rect x="34" y="132" width="4" height="22" fill="${B}"/><rect x="202" y="132" width="4" height="22" fill="${B}"/>
    <rect x="22" y="62" width="196" height="72" rx="4" fill="${m}"/>
    <rect x="18" y="54" width="204" height="9" rx="2" fill="${l}"/>
    ${[27, 72, 117, 162].map(x => `<rect x="${x}" y="70" width="51" height="56" rx="2" fill="${l}" opacity=".2" stroke="${d}" stroke-width="1"/>`).join('')}
    <rect x="73" y="90" width="3" height="16" rx="1" fill="${B}"/><rect x="118" y="90" width="3" height="16" rx="1" fill="${B}"/>
    <rect x="45" y="90" width="3" height="16" rx="1" fill="${B}"/><rect x="190" y="90" width="3" height="16" rx="1" fill="${B}"/>`
};
/* Foto produk: tulis "nomor produk: 'nama file'" di bawah. File ada di folder asset/produk/.
   Nomor produk = angka pertama tiap baris di daftar P. Setiap baris diakhiri koma. */
const FOTO = {
  1: 'sofa velmora.webp',
  3: 'kursi elvanna.webp',
  5: 'meja adora.webp',
  7: 'springbed aurelia.webp',
  9: 'lampu Velluxia.webp',
  11: 'lemari valmora.webp',
  1: 'velmora detail.webp',
  3: 'elvanna detail.webp',
  5: 'adora detail.webp',
  7: 'aurelia kasur.webp',
  9: 'velluxia detail.webp',
  11: 'valmora detail.webp',
  2: 'aurevian detail.webp',
  13: 'serenova detail.webp',
  14: 'maravelle detail.webp',
  15: 'valencia detail.webp',
  4:'driana detail.webp',
  16:'serena detail.webp',
  17:'bloom detail.webp',
  18:'aurelia detail.webp',
  6: 'dianela detail.webp',
  19: 'valeriana detail.webp',
  20: 'marbella detail.webp',
  21: 'amora detail.webp',
  8: 'seraphine detail.webp',
  22: 'solace detail.webp',
  23: 'hartwell detail.webp',
  24: 'lucerne detail.webp',
  10: 'aurora detail.webp',
  25: 'vesta detail.webp',
  26: 'nocturne detail.webp',
  27: 'elise detail.webp',
  12: 'buffet aurora.webp',
  28: 'bufet seraphine.webp',
  29: 'lemari aurelia.webp',
  30: 'bufet valencia.webp'
  
  

};
const pic = (p, col) => { const f = (col && FOTO_WARNA[p.id] && FOTO_WARNA[p.id][col]) || FOTO[p.id];
  return f ? `<img class="pimg" src="asset/produk/${f}" alt="${p.n}" loading="lazy" decoding="async" onerror="this.remove()">` : '' };
/* Foto kartu KATEGORI di beranda (terpisah dari foto produk). Kunci: sofa, kursi, meja, ranjang, lampu, simpan */
const FOTO_KAT = {
  sofa: 'sofa velmora.webp',
  kursi: 'kursi elvanna.webp',
  meja: 'meja adora.webp',
  ranjang: 'springbed aurelia.webp',
  lampu: 'lampu Velluxia.webp',
  simpan: 'lemari valmora.webp'
};
const picK = k => FOTO_KAT[k] ? `<img class="pimg" src="asset/produk/${FOTO_KAT[k]}" alt="${X(CT[k])}" loading="lazy" decoding="async" onerror="this.remove()">` : '';
/* Foto kartu ARTIKEL di beranda ("Artikel terbaru"). Kunci = nomor artikel (1, 2, 3).
   File ada di folder asset/artikel/. Setiap baris diakhiri koma, kecuali yang terakhir. */
const FOTO_AR = {
  1: 'artikel1.webp',
  2: 'artikel2.webp',
  3: 'artikel3.webp'
};
const picA = a => FOTO_AR[a.id] ? `<img class="pimg" src="asset/artikel/${FOTO_AR[a.id]}" alt="${X(a.t)}" loading="lazy" decoding="async" onerror="this.remove()">` : '';
document.head.insertAdjacentHTML('beforeend', '<style>.ac .im:has(.pimg) svg,.fa .im:has(.pimg) svg,.ar:has(.pimg) svg{display:none}</style>');
/* ---------- Pilihan WARNA produk (halaman detail) ----------
   cream = tampilan asli. Warna lain mewarnai ilustrasi; untuk foto, taruh foto per warna di FOTO_WARNA.
   Menambah warna baru: tambah satu baris di COL (n = nama [ID, EN], h = warna tombol, t = tiga nada). */
const COL = {
  cream: { n: ['Cream', 'Cream'],       h: '#e6d9bd', t: ['#d8ccb0', '#ebe2cc', '#a89c82'] },
  peach: { n: ['Peach', 'Peach'],       h: '#f0b898', t: ['#e8ac8c', '#f6cdb4', '#b97a5c'] },
  pink:  { n: ['Pink', 'Pink'],         h: '#e8a9bb', t: ['#df9fb1', '#f0c4d0', '#ae6f83'] },
  blue:  { n: ['Biru Soft', 'Soft Blue'], h: '#a9c4de', t: ['#9db8d2', '#c3d6e8', '#6f8aa6'] }
};
/* Foto per warna (boleh kosong). Format: nomor produk: { warna: 'nama file' }, file di asset/produk/.
   Contoh:  1: { peach: 'velmora peach.webp', pink: 'velmora pink.webp', blue: 'velmora blue.webp' }
   Warna yang belum punya foto akan diberi lapisan warna tipis di atas foto utama. */
const FOTO_WARNA = {
};
let dcol = 'cream', dsz = 'm';
/* UKURAN produk. f = pengali harga, d = pengali lebar/panjang (angka pertama pada dimensi).
   Sedang = harga & ukuran di daftar produk. Ubah angka f / d di sini bila perlu. */
const SZ = { s: { n: ['Kecil', 'Small'], f: .85, d: .88 }, m: { n: ['Sedang', 'Medium'], f: 1, d: 1 }, l: { n: ['Besar', 'Large'], f: 1.2, d: 1.12 }, xl: { n: ['Sangat besar', 'Extra large'], f: 1.4, d: 1.25 } };
/* GRATIS KURSI: hanya produk di KURSI_ID (di bawah). Ukuran kursi mengikuti ukuran ranjang. Ubah angkanya di sini. */
const KURSI = { s: '45 × 45 × 80 cm', m: '50 × 50 × 85 cm', l: '55 × 55 × 90 cm', xl: '60 × 60 × 95 cm' };
const KURSI_ID = [23, 24];   /* nomor produk yang dapat gratis kursi: 23 = Ranjang Hartwell, 24 = Ranjang Lucerne */
const kursi = (p, s) => p && KURSI_ID.includes(p.id) ? KURSI[s || 'm'] : '';
/* GRATIS BANTAL: jumlah (pcs) per kategori & ukuran. Kategori yang tidak ada di daftar ini tidak mendapat bantal gratis. */
const BANTAL = { sofa: { s: 2, m: 3, l: 4, xl: 5 }, ranjang: { s: 2, m: 2, l: 4, xl: 4 } };
const gratis = (p, s) => { s = s || 'm'; const o = []; if (p && BANTAL[p.c]) o.push([T('bantal', 'pillows'), BANTAL[p.c][s] + ' pcs']); if (kursi(p, s)) o.push([T('kursi', 'chair'), kursi(p, s)]); return o };
const EZ = 'cubic-bezier(.2,.7,.2,1)';
/* angka berjalan halus dari nilai lama ke nilai baru (dipakai untuk harga & jumlah bantal) */
const tweenN = (el, to, fmt, dur) => {
  const from = el._v != null ? el._v : (parseInt(String(el.textContent).replace(/\D/g, ''), 10) || 0);
  cancelAnimationFrame(el._raf); el._v = to;
  if (reduce || from === to) { el.textContent = fmt(to); return }
  const t0 = performance.now();
  (function f(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); el.textContent = fmt(Math.round(from + (to - from) * e)); if (k < 1) el._raf = requestAnimationFrame(f) })(t0);
};
/* kotak GRATIS masuk bergantian; jumlah bantal berjalan dari angka lama ke angka baru */
const fxBonus = (bo, old) => {
  if (reduce) return;
  [...bo.children].forEach((r, i) => {
    r.animate([{ opacity: 0, transform: 'translateX(-22px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: i * 110, easing: EZ, fill: 'backwards' });
    const b = r.querySelector('b'), m = b && b.textContent.match(/^(\d+) pcs/);
    if (m && old && old[i] != null && !isNaN(old[i]) && old[i] !== +m[1]) { b._v = old[i]; b.textContent = old[i] + ' pcs'; tweenN(b, +m[1], n => n + ' pcs', 650) }
  });
};
const gratisTxt = (p, s) => gratis(p, s).map(x => x[0] + ' ' + x[1]).join(', ');
const bonusHTML = (p, s) => gratis(p, s).map(x => `<div class="bonus"><i>${T('Gratis', 'Free')}</i><p>${x[0][0].toUpperCase() + x[0].slice(1)}: <b>${x[1]}</b></p></div>`).join('');
const szP = (p, s) => Math.round(p.p * (SZ[s] || SZ.m).f / 100000) * 100000;
const szD = (p, s) => { const d = (SZ[s] || SZ.m).d; return d === 1 ? p.dim : p.dim.replace(/\d+/, m => Math.round(+m * d / 5) * 5) };
document.head.insertAdjacentHTML('beforeend', '<style>.sw{display:flex;gap:14px;flex-wrap:wrap;margin:6px 0 4px}.sw button{width:40px;height:40px;border-radius:50% !important;border:1px solid rgba(60,40,25,.18);background:var(--c);cursor:pointer;position:relative;transition:transform .3s cubic-bezier(.2,.7,.2,1)}.sw button:hover{transform:scale(1.1)}.sw button.on{outline:1.5px solid var(--gold);outline-offset:4px}.ctint{position:absolute;inset:0;z-index:3;pointer-events:none;mix-blend-mode:color;opacity:.55;transition:opacity .4s,background .4s}.cnm{font-weight:400;opacity:.7}.sw,.mh:has(#coln){display:none !important}.szs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:10px 0 4px}.szs button{display:grid;gap:3px;text-align:left;padding:12px;border:1px solid var(--line);background:transparent;color:var(--ink);cursor:pointer;transition:border-color .3s,background .3s,box-shadow .3s}.szs button b{font-weight:600;font-size:1rem}.szs button small{color:var(--muted);font-size:.82rem;line-height:1.35}.szs button:hover{border-color:var(--gold)}.bonus{display:flex;align-items:center;gap:12px;margin:10px 0 0;padding:12px 14px;border:1px dashed var(--gold);background:rgba(201,169,106,.1)}.bonus i{font-style:normal;font-size:.72rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;background:var(--gold);color:#2a1b14;padding:4px 9px;white-space:nowrap}.bonus p{margin:0;font-size:.95rem}.szs button.on{border-color:var(--gold);box-shadow:inset 0 0 0 1px var(--gold);background:rgba(201,169,106,.12)}@media(max-width:560px){.szs{grid-template-columns:repeat(2,minmax(0,1fr))}}</style>');
const art = (t, k, col) => `<svg viewBox="0 0 240 180" aria-hidden="true"><ellipse cx="120" cy="154" rx="${t === 'chair' ? 56 : 108}" ry="6" fill="#000" opacity=".18"/>${FORM[t]((col && col !== 'cream' && COL[col]) ? COL[col].t : TN[k || DT[t]])}</svg>`;

/* ---------- Data ---------- */
const CT = {
  sofa: ['Sofa', 'Sofa'], kursi: ['Kursi', 'Chairs'], meja: ['Meja', 'Tables'],
  ranjang: ['Tempat Tidur', 'Beds'], lampu: ['Pencahayaan', 'Lighting'], simpan: ['Penyimpanan', 'Storage']
};
const CD = {
  sofa: ['Sofa kulit dan bouclé untuk ruang tamu.', 'Leather and bouclé sofas for the living room.'],
  kursi: ['Kursi berlengan untuk bersantai.', 'Armchairs for relaxing.'],
  meja: ['Meja dari kayu solid dan marmer.', 'Tables made of solid wood and marble.'],
  ranjang: ['Ranjang untuk kamar tidur yang tenang.', 'Beds for a calm bedroom.'],
  lampu: ['Lampu dengan kristal premium dan tingkat kecerahan yang dapat di sesuaikan.', 'Lamps with premium crystals and adjustable brightness.'],
  simpan: ['Kabinet dan buffet untuk menyimpan dengan rapi.', 'Cabinets and buffets for tidy storage.']
};
const BD = { best: ['Terlaris', 'Best seller'], new: ['Baru', 'New'], ltd: ['Edisi terbatas', 'Limited edition'] };

const P = [
  [1, 'Sofa Velmora', 'sofa', 68500000, 'sofa', 'best', ['Velmora sofa menghadirkan perpaduan desain elegan dan kenyamanan melalui rangka kayu jati berkualitas, bantalan empuk, serta balutan kain premium.', 'The Velmora sofa blends elegant design with comfort through a quality teak frame, plush cushions and premium fabric upholstery.'], '240 × 98 × 82 cm', ['Kulit full-grain, rangka jati', 'Full-grain leather, teak frame'], 'cog'],
  [2, 'Sofa Aurevian', 'sofa', 54900000, 'sofa', '', ['Bouclé lembut berwarna beige hangat, busa high-resilience yang tetap padat bertahun-tahun.', 'Soft bouclé in warm beige, with high-resilience foam that stays firm for years.'], '220 × 95 × 80 cm', ['Bouclé, rangka jati', 'Bouclé, teak frame'], 'bou'],
  [3, 'Elvanna Chair', 'kursi', 12800000, 'chair', 'new', ['Serenora Chair menghadirkan desain modern yang elegan dengan sandaran melengkung, dudukan empuk, dan balutan kain premium. Perpaduan bentuk artistik dan material berkualitas memberikan kenyamanan sekaligus sentuhan mewah pada ruangan.', 'The Serenora Chair brings an elegant modern design with a curved backrest, a plush seat and premium fabric upholstery. The blend of artistic form and quality materials offers comfort and a touch of luxury to the room.'], '52 × 58 × 90 cm', ['Walnut, kulit', 'Walnut, leather'], 'cog'],
  [4, 'Armchair Driana', 'kursi', 21400000, 'arm', '', ['Armchair lounge berlapis beludru cokelat tua, ideal untuk sudut baca.', 'Lounge armchair in dark brown velvet, ideal for a reading corner.'], '78 × 82 × 85 cm', ['Beludru, rangka jati', 'Velvet, teak frame'], 'mocha'],
  [5, 'Meja Kopi Adora', 'meja', 46000000, 'coffee', 'best', ['Meja kopi bulat dengan permukaan marmer dan rangka kuningan champagne, jadi pusat perhatian di ruang tamu.', 'Round coffee table with a marble top and champagne brass frame, a centerpiece for the living room.'], 'Ø 100 × 42 cm', ['Marmer, kuningan', 'Marble, brass'], 'wal'],
  [6, 'Meja Kopi Dianela', 'meja', 15900000, 'coffee', '', ['Meja kopi marmer travertine dengan rangka logam brushed gold.', 'Travertine marble coffee table with a brushed gold metal frame.'], 'Ø 90 × 38 cm', ['Travertine, logam', 'Travertine, metal'], 'trav'],
  [7, 'Aurelia Dream', 'ranjang', 72000000, 'bed', 'ltd', ['Ranjang king size dengan headboard tufted dan panel kayu ukir tangan.', 'King-size bed with a tufted headboard and hand-carved timber panels.'], '200 × 215 × 130 cm', ['Jati ukir, beludru', 'Carved teak, velvet'], 'sand'],
  [8, 'Ranjang Seraphine', 'ranjang', 39500000, 'bed', '', ['Siluet rendah minimalis dengan headboard linen dan laci tersembunyi.', 'Low minimalist silhouette with a linen headboard and hidden drawers.'], '180 × 210 × 95 cm', ['Jati, linen', 'Teak, linen'], 'lin'],
  [9, 'Lampu Velluxia', 'lampu', 6800000, 'lamp', 'new', ['Lampu lantai dengan kap linen dan tiang kuningan berlapis emas.', 'Floor lamp with a linen shade and gold-plated brass stem.'], 'Ø 45 × 165 cm', ['Kuningan, linen', 'Brass, linen'], 'lin'],
  [10, 'Lampu Meja Aurora', 'lampu', 3400000, 'tlamp', '', ['Lampu meja kaca tiup dengan base kayu walnut.', 'Blown-glass table lamp with a walnut base.'], 'Ø 28 × 52 cm', ['Kaca tiup, walnut', 'Blown glass, walnut'], 'wal'],
  [11, 'Kabinet Valmora', 'simpan', 58000000, 'cab', '', ['Kabinet display dua pintu dengan veneer burl dan engsel tersembunyi.', 'Two-door display cabinet with burl veneer and concealed hinges.'], '120 × 45 × 180 cm', ['Veneer burl, jati', 'Burl veneer, teak'], 'burl'],
  [12, 'Kabinet Aurora', 'simpan', 44800000, 'buf', 'best', ['Buffet panjang dengan pintu soft-close dan handle champagne gold.', 'Long buffet with soft-close doors and champagne gold handles.'], '200 × 48 × 78 cm', ['Walnut, kuningan', 'Walnut, brass'], 'wal'],
  [13, 'Sofa Serenova', 'sofa', 61500000, 'sofa', 'new', ['Sofa tiga dudukan beludru cokelat tua dengan bantalan dalam yang empuk dan jahitan rapi.', 'Three-seater sofa in dark brown velvet with deep, plush cushions and neat stitching.'], '235 × 100 × 80 cm', ['Beludru, rangka jati', 'Velvet, teak frame'], 'mocha'],
  [14, 'Sofa Maravelle', 'sofa', 49800000, 'sofa', '', ['Sofa beludru champagne bersiluet ramping, cocok untuk ruang tamu yang tidak terlalu luas.', 'Champagne velvet sofa with a slim silhouette, suited to a compact living room.'], '210 × 92 × 78 cm', ['Beludru, rangka jati', 'Velvet, teak frame'], 'sand'],
  [15, 'Sofa Valencia', 'sofa', 57200000, 'sofa', 'best', ['Sofa linen natural yang ringan dan lega, dengan sarung yang bisa dilepas untuk dicuci.', 'Natural linen sofa that feels light and generous, with removable covers for washing.'], '250 × 98 × 82 cm', ['Linen, rangka jati', 'Linen, teak frame'], 'lin'],
  [16, 'Kursi Serena', 'kursi', 9800000, 'chair', '', ['Kursi makan walnut dengan jok kulit, ringan dan nyaman untuk makan berjam-jam.', 'Walnut dining chair with a leather seat, light and comfortable for long meals.'], '48 × 54 × 88 cm', ['Walnut, kulit', 'Walnut, leather'], 'wal'],
  [17, 'Kursi Bloom', 'kursi', 11200000, 'chair', 'new', ['Kursi makan berlapis bouclé beige dengan sandaran membulat yang memeluk punggung.', 'Dining chair in beige bouclé with a rounded back that wraps around you.'], '50 × 56 × 86 cm', ['Bouclé, jati', 'Bouclé, teak'], 'bou'],
  [18, 'Armchair Aurelia', 'kursi', 24600000, 'arm', 'best', ['Armchair kulit cognac dengan lengan lebar, makin cantik seiring waktu dipakai.', 'Cognac leather armchair with wide arms that only gets better with use.'], '80 × 84 × 86 cm', ['Kulit, rangka jati', 'Leather, teak frame'], 'cog'],
  [19, 'Meja Makan Valeriana', 'meja', 52000000, 'table', '', ['Meja makan bulat veneer burl untuk 8 orang, dengan kaki tengah yang kokoh.', 'Round burl-veneer dining table for 8, on a sturdy central pedestal.'], 'Ø 180 × 75 cm', ['Veneer burl, jati', 'Burl veneer, teak'], 'burl'],
  [20, 'Meja Marbella', 'meja', 43500000, 'coffee', 'new', ['Meja ruang tamu bulat dengan permukaan marmer dan penyangga kayu walnut berbentuk drum, menjadi pusat perhatian di depan sofa.', 'Round living room table with a marble top and a walnut drum base, a centerpiece in front of the sofa.'], 'Ø 110 × 42 cm', ['Marmer, walnut', 'Marble, walnut'], 'trav'],
  [21, 'Meja Kopi Amora', 'meja', 13400000, 'coffee', '', ['Meja kopi walnut berpermukaan lebar dengan kaki kuningan, pas di depan sofa.', 'Wide walnut coffee table with brass legs, made to sit in front of a sofa.'], 'Ø 100 × 40 cm', ['Walnut, kuningan', 'Walnut, brass'], 'wal'],
  [22, 'Ranjang Solace', 'ranjang', 46800000, 'bed', 'new', ['Ranjang queen dengan headboard beludru cokelat yang menenangkan dan kaki kokoh.', 'Queen bed with a calming brown velvet headboard and sturdy legs.'], '160 × 210 × 120 cm', ['Beludru, jati', 'Velvet, teak'], 'mocha'],
  [23, 'Ranjang Hartwell', 'ranjang', 51200000, 'bed', '', ['Ranjang king walnut dengan headboard kayu penuh, sederhana namun berwibawa.', 'King walnut bed with a full timber headboard, simple yet commanding.'], '190 × 215 × 125 cm', ['Walnut solid', 'Solid walnut'], 'cog'],
  [24, 'Ranjang Lucerne', 'ranjang', 42300000, 'bed', 'best', ['Ranjang queen berlapis bouclé putih gading, lembut dan hangat dipandang.', 'Queen bed upholstered in ivory bouclé, soft and warm to look at.'], '170 × 210 × 110 cm', ['Bouclé, jati', 'Bouclé, teak'], 'bou'],
  [25, 'Lampu Lantai Vesta', 'lampu', 7900000, 'lamp', '', ['Lampu lantai kap linen krem dengan tiang kuningan tinggi untuk sudut baca.', 'Floor lamp with a cream linen shade and tall brass stem for a reading corner.'], 'Ø 50 × 170 cm', ['Kuningan, linen', 'Brass, linen'], 'sand'],
  [26, 'Lampu Meja Nocturne', 'lampu', 3900000, 'tlamp', 'new', ['Lampu meja kap cokelat tua yang memberi cahaya hangat dan redup di malam hari.', 'Table lamp with a dark brown shade that gives a warm, dim glow at night.'], 'Ø 30 × 55 cm', ['Kuningan, kain', 'Brass, fabric'], 'mocha'],
  [27, 'Lampu Meja Elise', 'lampu', 3100000, 'tlamp', '', ['Lampu meja travertine kecil, ideal untuk meja samping tempat tidur.', 'Small travertine table lamp, ideal for a bedside table.'], 'Ø 24 × 46 cm', ['Travertine, linen', 'Travertine, linen'], 'trav'],
  [28, 'Bufet Seraphine', 'simpan', 49500000, 'cab', '', ['Kabinet walnut dua pintu dengan rak kaca dalam, cocok untuk koleksi dan porselen.', 'Two-door walnut cabinet with inner glass shelves, made for collections and porcelain.'], '110 × 42 × 175 cm', ['Walnut, kaca', 'Walnut, glass'], 'wal'],
  [29, 'Kabinet Montrose', 'simpan', 53800000, 'cab', 'new', ['Kabinet cokelat gelap dengan veneer berurat dan handle kuningan.', 'Dark brown cabinet with figured veneer and brass handles.'], '115 × 45 × 178 cm', ['Veneer, jati', 'Veneer, teak'], 'mocha'],
  [30, 'Buffet Cavalier', 'simpan', 47600000, 'buf', '', ['Buffet empat pintu veneer burl dengan laci dalam yang luas untuk perlengkapan makan.', 'Four-door burl-veneer buffet with generous inner drawers for tableware.'], '210 × 48 × 80 cm', ['Veneer burl, jati', 'Burl veneer, teak'], 'burl']
].map(a => ({ id: a[0], n: a[1], c: a[2], p: +a[3], t: a[4], b: a[5], d: a[6], dim: a[7], m: a[8], k: a[9] }));

const AR = [
  { id: 1, tag: ['Panduan', 'Guide'], dt: 'Nov 2026', mn: 5, t: ['Memilih Sofa yang Bertahan Puluhan Tahun', 'Choosing a Sofa That Lasts Decades'], e: ['Rangka, busa, dan kulit: tiga hal yang menentukan umur sebuah sofa.', 'Frame, foam and leather: the three things that decide a sofa’s lifespan.'], a: 'sofa',
    ps: [['Mulailah dari rangka. Kayu jati yang dikeringkan dalam oven dan disambung dengan sambungan pen menahan beban tanpa berderit selama puluhan tahun.', 'Start with the frame. Kiln-dried teak joined with mortise-and-tenon joints carries load without creaking for decades.'], ['Busa berkepadatan tinggi yang dibungkus dacron memberi dudukan empuk yang kembali ke bentuk semula. Tanyakan selalu kepadatannya, bukan sekadar ketebalannya.', 'High-density foam wrapped in dacron gives a soft seat that springs back. Always ask about density, not just thickness.'], ['Kulit full-grain menua dengan indah: ia melembut dan mengembangkan patina. Rawat dua kali setahun dan sofa Anda akan semakin baik seiring waktu.', 'Full-grain leather ages beautifully: it softens and develops a patina. Care for it twice a year and your sofa only improves with time.']],
    q: ['Furnitur yang baik tidak dibeli untuk diganti, ia diwariskan.', 'Good furniture is not bought to be replaced; it is inherited.'] },
  { id: 2, tag: ['Material', 'Material'], dt: 'Okt 2026', mn: 4, t: ['Mengapa Kami Memilih Jati dan Walnut', 'Why We Choose Teak and Walnut'], e: ['Dua kayu dengan karakter berbeda, satu standar yang sama: tahan lama.', 'Two timbers with different characters, one shared standard: built to last.'], a: 'table',
    ps: [['Jati kaya minyak alami sehingga tahan lembap dan rayap. Seratnya lurus dan hangat, cocok untuk rangka dan meja besar.', 'Teak is rich in natural oils, making it resistant to moisture and termites. Its straight, warm grain suits frames and large tables.'], ['Walnut lebih gelap dengan urat yang dramatis. Kami memakainya untuk permukaan yang terlihat, karena setiap papan membawa pola serat yang unik.', 'Walnut is darker with dramatic figuring. We use it for visible surfaces because every board carries a unique pattern.'], ['Seluruh kayu kami bersertifikat dan dikeringkan perlahan selama berbulan-bulan sebelum dipotong, agar tidak melengkung di rumah Anda.', 'All our timber is certified and slowly dried for months before cutting, so it never warps in your home.']],
    q: ['Kayu yang baik tidak pernah terburu-buru.', 'Good timber is never rushed.'] },
  { id: 3, tag: ['Inspirasi', 'Inspiration'], dt: 'Sep 2026', mn: 3, t: ['Menata Ruang dengan Palet Hangat', 'Styling a Room with a Warm Palette'], e: ['Beige, emas, dan cokelat tua: cara memadukannya agar terasa mewah, bukan berat.', 'Beige, gold and dark brown: how to combine them so a room feels luxurious, not heavy.'], a: 'lamp',
    ps: [['Gunakan beige hangat sebagai dasar pada dinding dan karpet. Warna ini memantulkan cahaya dan membuat ruang terasa lapang.', 'Use warm beige as the base on walls and rugs. It reflects light and makes a room feel open.'], ['Tambahkan cokelat tua pada furnitur besar seperti sofa atau meja makan untuk memberi bobot dan kedalaman.', 'Add dark brown on large pieces such as a sofa or dining table to give weight and depth.'], ['Akhiri dengan aksen champagne gold pada lampu, kaki furnitur, atau bingkai. Cukup sedikit; emas bekerja paling baik sebagai perhiasan ruang.', 'Finish with champagne gold accents on lamps, legs or frames. Keep it modest; gold works best as the room’s jewelry.']],
    q: ['Emas adalah perhiasan ruang, bukan warna utamanya.', 'Gold is a room’s jewelry, not its main colour.'] }
];

/* ---------- Animasi saat scroll ----------
   1) judul (h1/h2) naik kata demi kata
   2) elemen [data-r] muncul naik + memudar, bergantian (stagger)
   3) frame gambar terbuka dari bawah, furnitur di dalamnya zoom-out + parallax
   4) angka statistik menghitung naik, garis emas "menggambar" diri
   5) bar progres scroll di atas layar, header mengecil saat digulir */
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => {
  if (x.isIntersecting) { const t = x.target; t.classList.add('in'); (t._fr || []).forEach(f => f.classList.add('in')); io.unobserve(t); if (t._cnt) t._cnt() }
}), { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
let pe = [], tick = 0, scOn = false, lastPb = '';
const fxHooks = [];   /* fungsi tambahan yang ikut jalan di tiap frame scroll (dipakai blok animasi di bawah) */

function onScroll() {
  const vh = innerHeight, y = scrollY, h = $('#hd'), pb = $('#pb');
  /* TAHAP 1: BACA semua ukuran dulu, tanpa menulis apa pun.
     Membaca lalu menulis bergantian membuat browser menghitung ulang layout
     berkali-kali dalam satu frame; itu penyebab utama scroll terasa berat. */
  const max = Math.max(1, document.documentElement.scrollHeight - vh), jobs = [], writes = [];
  for (const e of pe) {
    const r = e.getBoundingClientRect();
    if (r.bottom < -160 || r.top > vh + 160) continue;
    const f = e.closest('.niche') ? .09 : .07, v = -(r.top + r.height / 2 - vh / 2) * f;
    jobs.push([e, Math.max(-46, Math.min(6, v)).toFixed(1) + 'px']);
  }
  fxHooks.forEach(fn => { const w = fn(y, vh); if (w) writes.push(w) });
  /* TAHAP 2: baru TULIS sekaligus, dan hanya yang benar-benar berubah */
  if (pb) { const k = (y / max).toFixed(4); if (k !== lastPb) { lastPb = k; pb.style.transform = 'scaleX(' + k + ')' } }
  const sc = y > 40; if (h && sc !== scOn) { scOn = sc; h.classList.toggle('sc', sc) }
  for (const [e, v] of jobs) if (e._py !== v) { e._py = v; e.style.setProperty('--py', v) }
  writes.forEach(w => w());
}

/* Pecah judul jadi kata-kata yang naik satu per satu */
function split() {
  document.querySelectorAll('#app h1:not(.sp),#app h2:not(.sp)').forEach(h => {
    let i = 0; const w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), ns = [];
    while (w.nextNode()) ns.push(w.currentNode);
    ns.forEach(n => {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) return f.append(' ');
        const o = document.createElement('span'), s = document.createElement('span');
        o.className = 'wd'; s.textContent = t; s.style.setProperty('--i', i++); o.append(s); f.append(o);
      });
      n.replaceWith(f);
    });
    h.classList.add('sp'); h.removeAttribute('data-r');
  });
}

/* Angka statistik menghitung dari 0 saat terlihat */
function counters() {
  document.querySelectorAll('.facts b,.st b').forEach(b => {
    if (b._k) return; b._k = 1;
    const m = b.textContent.trim().match(/^([\d.]+)(.*)$/);
    if (!m || reduce || !io) return;
    const to = +m[1].replace(/\./g, ''), suf = m[2]; b.textContent = '0' + suf;
    b._cnt = () => { const t0 = performance.now(); (function f(t) {
      const k = Math.min(1, (t - t0) / 1700);
      b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('id-ID') + suf;
      if (k < 1) requestAnimationFrame(f);
    })(t0) };
    io.observe(b);
  });
}

function motion() {
  split(); counters();
  if (!$('#pb')) document.body.insertAdjacentHTML('afterbegin', '<div id="pb"></div>');
  /* frame gambar dibuka lewat induknya (elemen yang sedang di-clip tidak terdeteksi observer) */
  document.querySelectorAll('.niche,.cc .im,.ac .im,.fa .im,.ar').forEach(f => {
    f.setAttribute('data-fr', '');
    if (f.classList.contains('in')) return;
    if (!io || reduce) return f.classList.add('in');
    const p = f.parentElement; (p._fr = p._fr || []).push(f); io.observe(p);
  });
  document.querySelectorAll('[data-r]:not(.in),.sp:not(.in)').forEach(e => {
    if (!io || reduce) return e.classList.add('in');
    if (e.hasAttribute('data-r')) {
      const sib = [...e.parentElement.children].filter(c => c.hasAttribute('data-r'));
      e.style.setProperty('--d', (sib.indexOf(e) % 4) * .12 + 's');
    }
    io.observe(e);
  });
  if (reduce) return;
  pe = [...document.querySelectorAll('.niche svg,.cc .im svg,.ac .im svg,.fa .im svg,.ar svg')];
  onScroll();
}
const reqScroll = () => { if (!tick) { tick = 1; requestAnimationFrame(() => { tick = 0; onScroll() }) } };
addEventListener('scroll', reqScroll, { passive: true });
addEventListener('resize', reqScroll);

/* ---------- Kerangka halaman ---------- */
let CFG, dq = 1;
const shell = `<div class="ov" id="ov" data-act="close"></div><aside class="dr" id="dr" aria-label="Cart"><div class="dh"><h3 id="dtt"></h3><button class="ic" data-act="close" aria-label="Close"><svg class="sv" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="its" id="its"></div><div class="tot" id="tot"></div></aside><div class="toast" id="toast" role="status"></div>`;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._); t._ = setTimeout(() => t.classList.remove('on'), 2200) };

/* Judul bagian: h = judul, l = tautan di kanan (opsional) */
const sh = (h, l, p, e) => `<div class="sh" data-r><div>${e ? `<span class="eb">${e}</span>` : ''}<h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>${l || ''}</div>`;

const ccard = (k, desc) => { const f = P.find(p => p.c === k), n = P.filter(p => p.c === k).length;
  const no = String(Object.keys(CT).indexOf(k) + 1).padStart(2, '0');
  return `<a class="cc" data-r href="kategori.html?cat=${k}"><div class="im">${art(f.t, f.k)}${picK(k)}</div><div class="ct"><h3>${X(CT[k])}</h3><span class="no">${no}</span></div>${desc ? `<p>${X(CD[k])}</p>` : ''}<div class="cf"><span class="cn2">${n} ${T('model', 'models')}</span><span class="btn sm">${T('Lihat model', 'View models')} <i class="ay">→</i></span></div></a>`; };

const card = p => `<article class="card" data-r><div class="nw"><a class="niche" href="detail.html?id=${p.id}" aria-label="${p.n}">${art(p.t, p.k)}${pic(p)}</a><button class="ht${wish.includes(p.id) ? ' on' : ''}" data-w="${p.id}" aria-label="Favorite">${HT}</button></div><div class="inf"><div class="mt"><span>${X(CT[p.c])}</span>${p.b ? `<span class="tag">${X(BD[p.b])}</span>` : ''}</div><h3><a href="detail.html?id=${p.id}">${p.n}</a></h3><div class="rw"><span class="pr">${rp(p.p)}</span></div><div class="cr"><a class="btn sm" href="detail.html?id=${p.id}">${T('Lihat detail', 'View details')} <i class="ay">→</i></a><button class="btn sm gh" data-a="${p.id}">${T('+ Keranjang', '+ Cart')}</button></div></div></article>`;

const acard = a => `<a class="ac" data-r href="baca.html?id=${a.id}"><div class="im">${art(a.a)}${picA(a)}</div><div class="mt"><span>${X(a.tag)}</span><span>${a.dt}</span></div><h3>${X(a.t)}</h3><p>${X(a.e)}</p></a>`;

function hdr(a) {
  const n = [['beranda', T('Beranda', 'Home'), 'index'], ['produk', T('Produk', 'Products')], ['artikel', T('Artikel', 'Articles')], ['tentang', T('Tentang', 'About')], ['kontak', T('Kontak', 'Contact')]];
  const cc = Object.values(cart).reduce((x, y) => x + y, 0);
  return `<div class="w nav"><a class="logo" href="index.html" aria-label="LOTÉRA"><span class="lw"><svg class="lm" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a45c"/><stop offset=".52" stop-color="#a8843f"/><stop offset="1" stop-color="#7d5f27"/></linearGradient></defs><path d="M19 15v17h12" fill="none" stroke="url(#lg)" stroke-width="4.2" stroke-linecap="square"/></svg><img src="asset/images/logo lotera.webp" alt="" onerror="this.remove()"></span></a><nav class="nv" id="nv" aria-label="Menu utama">${n.map(([k, l, f]) => `<a href="${f || k}.html" class="${a === k ? 'on' : ''}">${l}</a>`).join('')}</nav><div class="tools"><a class="ic" href="kategori.html?cat=fav" aria-label="Favorite">${HT}<i id="wc">${wish.length}</i></a><button class="ic" data-act="cart" aria-label="Cart">${BAG}<i id="cc">${cc}</i></button><button class="ic" id="bg" data-act="menu" aria-label="Menu">${MENU}</button></div></div>`;
}

function foot() {
  return `<footer><div class="w fg"><div><a class="logo" href="index.html"><span class="lw"><svg class="lm" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a45c"/><stop offset=".52" stop-color="#a8843f"/><stop offset="1" stop-color="#7d5f27"/></linearGradient></defs><path d="M19 15v17h12" fill="none" stroke="url(#lg2)" stroke-width="4.2" stroke-linecap="square"/></svg><img src="asset/images/logo lotera.webp" alt="" onerror="this.remove()"></span><span>LOTÉRA</span></a><p>${T('Furnitur mewah buatan tangan dari Jepara, Indonesia.', 'Luxury handcrafted furniture from Jepara, Indonesia.')}</p></div><div><h4>${T('Halaman', 'Pages')}</h4><a href="index.html">${T('Beranda', 'Home')}</a><a href="produk.html">${T('Produk', 'Products')}</a><a href="artikel.html">${T('Artikel', 'Articles')}</a><a href="tentang.html">${T('Tentang', 'About')}</a><a href="kontak.html">${T('Kontak', 'Contact')}</a></div><div><h4>${T('Kategori', 'Categories')}</h4>${Object.keys(CT).map(k => `<a href="kategori.html?cat=${k}">${X(CT[k])}</a>`).join('')}</div><div><h4>${T('Showroom', 'Showroom')}</h4><address>Jl. Ahmad Yani No. 88, Malang</address><a href="https://wa.me/6282230504767" target="_blank" rel="noopener">+62 822 3050 4767</a></div></div><div class="w cp">© 2026 LOTÉRA. ${T('Seluruh hak dilindungi.', 'All rights reserved.')}</div></footer>`;
}


/* ==========================================================
   SEO — judul, deskripsi, canonical, Open Graph, data terstruktur
   GANTI SITE dengan alamat domain asli sebelum website diunggah.
   ========================================================== */
const SITE = 'https://www.lotera.co.id';
const OGIMG = SITE + '/asset/images/herosesction.webp';
const abs = p => SITE + '/' + p;
const setMeta = (sel, attr, key, val) => {
  let e = document.head.querySelector(sel);
  if (!e) { e = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); e.setAttribute(attr, key); document.head.appendChild(e) }
  e.setAttribute(sel.startsWith('link') ? 'href' : 'content', val);
};
const addLd = obj => { const e = document.createElement('script'); e.type = 'application/ld+json'; e.dataset.seo = '1'; e.textContent = JSON.stringify(obj); document.head.appendChild(e) };
const crumbLd = list => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(u) })) });
function applySeo(s) {
  const title = s.title || document.title;
  document.title = title;
  const d = s.desc || '';
  if (d) { setMeta('meta[name="description"]', 'name', 'description', d); setMeta('meta[property="og:description"]', 'property', 'og:description', d); setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', d) }
  const url = abs(s.path || location.pathname.split('/').pop() || 'index.html');
  setMeta('link[rel="canonical"]', 'rel', 'canonical', url);
  setMeta('meta[property="og:url"]', 'property', 'og:url', url);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[property="og:type"]', 'property', 'og:type', s.type || 'website');
  const img = s.img || OGIMG;
  setMeta('meta[property="og:image"]', 'property', 'og:image', img);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', img);
  if (s.noindex) setMeta('meta[name="robots"]', 'name', 'robots', 'noindex, follow');
  document.head.querySelectorAll('script[data-seo]').forEach(e => e.remove());
  (s.ld || []).forEach(addLd);
}
const seoProduct = p => {
  const f = FOTO[p.id], img = f ? abs('asset/produk/' + f) : OGIMG, ct = CT[p.c][0];
  const d = `${X(p.d)} Dimensi ${p.dim}. Mulai ${rp(p.p)}. Buatan tangan di Jepara, garansi struktur 15 tahun.`;
  return { title: `${p.n} — ${ct} Mewah Buatan Jepara | LOTÉRA`, desc: d.length > 300 ? d.slice(0, 297) + '…' : d, path: 'detail.html?id=' + p.id, img, type: 'product',
    ld: [crumbLd([['Beranda', 'index.html'], ['Produk', 'produk.html'], [ct, 'kategori.html?cat=' + p.c], [p.n, 'detail.html?id=' + p.id]]),
      { '@context': 'https://schema.org', '@type': 'Product', name: p.n, description: p.d[0], image: [img], category: ct, sku: 'LT-' + p.id, brand: { '@type': 'Brand', name: 'LOTÉRA' },
        material: p.m[0], offers: { '@type': 'Offer', url: abs('detail.html?id=' + p.id), priceCurrency: 'IDR', price: String(p.p), availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', seller: { '@type': 'Organization', name: 'LOTÉRA' } } }] };
};
const BLN = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, Mei: 5, Jun: 6, Jul: 7, Agu: 8, Sep: 9, Okt: 10, Nov: 11, Des: 12 };
const seoArticle = a => {
  const [m, y] = a.dt.split(' '), iso = y + '-' + String(BLN[m] || 1).padStart(2, '0') + '-01', img = FOTO_AR[a.id] ? abs('asset/artikel/' + FOTO_AR[a.id]) : OGIMG;
  return { title: a.t[0] + ' | Jurnal LOTÉRA', desc: a.e[0], path: 'baca.html?id=' + a.id, img, type: 'article',
    ld: [crumbLd([['Beranda', 'index.html'], ['Artikel', 'artikel.html'], [a.t[0], 'baca.html?id=' + a.id]]),
      { '@context': 'https://schema.org', '@type': 'Article', headline: a.t[0], description: a.e[0], image: [img], datePublished: iso, dateModified: iso, inLanguage: 'id', articleSection: a.tag[0],
        author: { '@type': 'Organization', name: 'LOTÉRA' }, publisher: { '@type': 'Organization', name: 'LOTÉRA', logo: { '@type': 'ImageObject', url: abs('asset/images/logo lotera.webp') } }, mainEntityOfPage: abs('baca.html?id=' + a.id) }] };
};
const seoCat = (cat, fav) => {
  if (fav) return { title: 'Favorit Anda | LOTÉRA', desc: 'Daftar furnitur favorit yang Anda simpan di LOTÉRA.', path: 'kategori.html?cat=fav', noindex: true };
  const n = CT[cat][0], list = P.filter(p => p.c === cat);
  return { title: `${n} Mewah Buatan Tangan Jepara | LOTÉRA`, desc: `${CD[cat][0]} ${list.length} model ${n.toLowerCase()} kayu jati dan walnut, mulai ${rp(Math.min(...list.map(p => p.p)))}.`, path: 'kategori.html?cat=' + cat,
    ld: [crumbLd([['Beranda', 'index.html'], ['Produk', 'produk.html'], [n, 'kategori.html?cat=' + cat]]),
      { '@context': 'https://schema.org', '@type': 'ItemList', name: n + ' LOTÉRA', itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs('detail.html?id=' + p.id), name: p.n })) }] };
};

function show() {
  $('#hd').innerHTML = hdr(CFG.nav || '');
  if (!$('#sk')) document.body.insertAdjacentHTML('afterbegin', `<a class="sk" id="sk" href="#app">${T('Lewati ke konten', 'Skip to content')}</a><a class="wa" href="https://wa.me/6282230504767?text=${encodeURIComponent('Halo LOTÉRA, saya ingin bertanya tentang furnitur.')}" target="_blank" rel="noopener" aria-label="Chat WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg></a>`);
  $('#app').innerHTML = CFG.render() + foot();
  document.documentElement.lang = lang;
  applySeo(CFG.seo ? CFG.seo() : {});
  $('#dtt').textContent = T('Keranjang', 'Cart');
  CFG.after && CFG.after();
  motion();
}
function mount(c) { CFG = c; document.body.insertAdjacentHTML('beforeend', shell); setTheme(theme); show() }

function badges() {
  const a = $('#wc'), b = $('#cc');
  if (a) a.textContent = wish.length;
  if (b) b.textContent = Object.values(cart).reduce((x, y) => x + y, 0);
}
function addC(id, n, col, sz) { const k = [id, col || '', sz && sz !== 'm' ? sz : ''].join(':').replace(/:+$/, ''); cart[k] = (cart[k] || 0) + n; sv('ma_cart', cart); badges();
  toast(T('Masuk ke keranjang', 'Added to cart') + (col ? ' · ' + X(COL[col].n) : '') + (sz ? ' · ' + X(SZ[sz].n) : '')) }
/* kunci keranjang: "12", "12:peach", "12::l", "12:peach:l"  (nomor produk : warna : ukuran) */
const cid = k => parseInt(k, 10), ccol = k => String(k).split(':')[1] || '', csz = k => String(k).split(':')[2] || '';

function drawer() {
  const ids = Object.keys(cart);
  $('#dtt').textContent = T('Keranjang', 'Cart');
  $('#its').innerHTML = ids.length ? ids.map(i => {
    const p = P.find(x => x.id == cid(i)), c = ccol(i), z = csz(i);
    return `<div class="it"><div class="t">${art(p.t, p.k, c)}${pic(p, c)}</div><div><h4>${p.n}${c ? ` <span class="cnm">· ${X(COL[c].n)}</span>` : ''}${z ? ` <span class="cnm">· ${X(SZ[z].n)}</span>` : ''}</h4><small>${rp(szP(p, z))}</small>${gratis(p, z).length ? `<br><small class="cnm">+ ${T('Gratis', 'Free')} ${gratisTxt(p, z)}</small>` : ''}<br><div class="q"><button data-cm="${i}" aria-label="−">−</button><span>${cart[i]}</span><button data-cp="${i}" aria-label="+">+</button></div></div><button data-cr="${i}" aria-label="Remove">✕</button></div>`;
  }).join('') : `<p class="emp">${T('Keranjang masih kosong. Pilih furnitur dari koleksi kami.', 'Your cart is empty. Choose a piece from our collection.')}</p>`;
  const tot = ids.reduce((s, i) => s + szP(P.find(x => x.id == cid(i)), csz(i)) * cart[i], 0);
  $('#tot').innerHTML = ids.length ? `<div class="rw"><span>Total</span><b class="pr">${rp(tot)}</b></div><a class="btn" href="checkout.html">${T('Checkout', 'Checkout')} <i class="ay">→</i></a><button class="btn gh" data-act="co">${T('Pesan via WhatsApp', 'Order via WhatsApp')}</button>` : '';
  $('#dr').classList.add('on'); $('#ov').classList.add('on');
}
/* ganti warna produk di halaman detail: ilustrasi diwarnai ulang; foto diganti foto warna / diberi lapisan warna */
function paintCol(ni, p, c) {
  if (!ni) return;
  const svg = ni.querySelector('svg');
  if (svg) { const t = document.createElement('div'); t.innerHTML = art(p.t, p.k, c); svg.innerHTML = t.firstChild.innerHTML }
  const im = ni.querySelector('.pimg'); let tint = ni.querySelector('.ctint');
  const setTint = on => { if (!on) { tint && tint.remove(); return }
    if (!tint) { tint = document.createElement('div'); tint.className = 'ctint'; ni.appendChild(tint) } tint.style.background = COL[c].h };
  if (im) {
    const wf = FOTO_WARNA[p.id] && FOTO_WARNA[p.id][c], url = 'asset/produk/' + (wf || FOTO[p.id]);
    if (wf) { const t = new Image(); t.onload = () => { im.src = url; setTint(false) }; t.onerror = () => { im.src = 'asset/produk/' + FOTO[p.id]; setTint(c !== 'cream') }; t.src = url }
    else { im.src = url; setTint(c !== 'cream') }
  }
  ni.animate && ni.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
}
function closeAll() { $('#dr').classList.remove('on'); $('#ov').classList.remove('on') }
function setTheme(t) {
  theme = t; document.documentElement.dataset.theme = t; sv('ma_theme', t);
  document.querySelectorAll('.ti').forEach(e => e.innerHTML = t === 'dark' ? SUN : MOON);
}

document.addEventListener('click', e => {
  const g = s => e.target.closest(s); let b;
  if (b = g('[data-act]')) {
    const a = b.dataset.act;
    if (a === 'theme') setTheme(theme === 'dark' ? 'light' : 'dark');
    else if (a === 'lang') { lang = lang === 'id' ? 'en' : 'id'; sv('ma_lang', lang); show(); if ($('#dr').classList.contains('on')) drawer() }
    else if (a === 'menu') $('#nv').classList.toggle('on');
    else if (a === 'cart') drawer();
    else if (a === 'close') closeAll();
    else if (a === 'co') {
      const t = Object.keys(cart).map(i => { const p = P.find(x => x.id == cid(i)), c = ccol(i), z = csz(i); return `- ${p.n}${c ? ' (' + X(COL[c].n) + ')' : ''}${z ? ' (' + T('Ukuran ', 'Size ') + X(SZ[z].n) + ')' : ''}${gratis(p, z).length ? ' + ' + T('gratis ', 'free ') + gratisTxt(p, z) : ''} x${cart[i]} (${rp(szP(p, z) * cart[i])})` }).join('\n');
      window.open('https://wa.me/6282230504767?text=' + encodeURIComponent(T('Halo LOTÉRA, saya ingin memesan:', 'Hello LOTÉRA, I would like to order:') + '\n' + t), '_blank');
    }
    return;
  }
  if (b = g('[data-w]')) {
    const id = +b.dataset.w, i = wish.indexOf(id);
    i < 0 ? wish.push(id) : wish.splice(i, 1); sv('ma_wish', wish);
    document.querySelectorAll(`[data-w="${id}"]`).forEach(x => x.classList.toggle('on', i < 0));
    badges();
    toast(i < 0 ? T('Ditambahkan ke favorit', 'Added to favorites') : T('Dihapus dari favorit', 'Removed from favorites'));
    document.dispatchEvent(new Event('wishchange'));
    return;
  }
  if (b = g('[data-a]')) return addC(+b.dataset.a, 1);
  if (b = g('[data-col]')) {
    dcol = b.dataset.col;
    document.querySelectorAll('[data-col]').forEach(x => x.classList.toggle('on', x === b));
    const nm = $('#coln'); if (nm) nm.textContent = X(COL[dcol].n);
    if (typeof prod !== 'undefined' && prod) paintCol($('.pdi .niche'), prod, dcol);
    return;
  }
  if (b = g('[data-sz]')) {
    dsz = b.dataset.sz;
    document.querySelectorAll('[data-sz]').forEach(x => x.classList.toggle('on', x === b));
    if (typeof prod !== 'undefined' && prod) {
      const n = $('#szn'); if (n) n.textContent = X(SZ[dsz].n);
      const d = $('#dimv'); if (d) { d.textContent = szD(prod, dsz); d.animate && !reduce && d.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: EZ }) }
      const bo = $('#bonus'); if (bo) { const old = [...bo.querySelectorAll('b')].map(x => parseInt(x.textContent, 10)); bo.innerHTML = bonusHTML(prod, dsz); fxBonus(bo, old) }
      const pr = $('.pdt .pr'); if (pr) { const to = szP(prod, dsz); pr._tx = rp(to); tweenN(pr, to, rp, 650); pr.animate && !reduce && pr.animate([{ transform: 'scale(1.06)' }, { transform: 'none' }], { duration: 520, easing: EZ }) }
    }
    return;
  }
  if (b = g('[data-ad]')) return addC(+b.dataset.ad, dq, dcol === 'cream' ? '' : dcol, dsz);
  if (b = g('[data-dq]')) { dq = Math.max(1, dq + +b.dataset.dq); $('#dqv').textContent = dq; return }
  if (b = g('[data-cp]')) { cart[b.dataset.cp]++ }
  else if (b = g('[data-cm]')) { if (--cart[b.dataset.cm] < 1) delete cart[b.dataset.cm] }
  else if (b = g('[data-cr]')) { delete cart[b.dataset.cr] }
  else return;
  sv('ma_cart', cart); badges(); drawer();
});
document.onkeydown = e => { if (e.key === 'Escape') closeAll() };
/* ==========================================================
   ANIMASI INTERAKTIF (JS)  —  versi 3 (ringan, anti-lag)
   Semua pengaturan ada di blok ini. Mati otomatis bila
   pengunjung memakai "reduce motion". Bagian kursor, tilt,
   magnet, dan smooth scroll hanya jalan di komputer (mouse).

   1) Tirai pembuka logo (sekali per kunjungan)
   2) Hero: foto bergeser & zoom pelan, teks naik memudar saat scroll
   3) Teks berjalan (marquee) ikut cepat / berbalik arah saat scroll
   4) (dihapus) header sekarang selalu terlihat saat scroll
   5) Tombol hati meletup, produk "terbang" ke keranjang
   6) Transisi halus antar halaman
   7) Komputer: kursor cincin + label, tombol magnet, kartu miring 3D,
      foto bergeser saat scroll, scroll halus (inertia)

   Efek sama persis seperti sebelumnya. Yang berbeda hanya cara kerjanya
   di balik layar: semua efek scroll lewat satu jalur (onScroll di atas)
   dengan urutan baca-dulu-lalu-tulis, dan loop animasi berhenti sendiri
   saat tidak ada yang bergerak.
   ========================================================== */
(() => { try {
  if (reduce) return;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const root = document.documentElement;
  const ease = (a, b, k) => a + (b - a) * k;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const st = document.createElement('style');
  st.textContent = `
  .cv{position:fixed;inset:0;z-index:99999;background:var(--bg);display:grid;place-items:center;transition:transform 1s cubic-bezier(.76,0,.24,1)}
  .cv.go{transform:translateY(-100%)}
  .cv-in{display:grid;justify-items:center;gap:18px;transition:opacity .5s,transform .8s cubic-bezier(.2,.7,.2,1)}
  .cv.go .cv-in{opacity:0;transform:translateY(-24px)}
  .cv-m{width:84px;height:84px;border:1px solid var(--gold);border-radius:1.1rem !important;display:grid;place-items:center;animation:cvp .9s cubic-bezier(.2,.7,.2,1) both}
  .cv-m svg{width:48px;height:48px}
  .cv-m path{stroke-dasharray:60;stroke-dashoffset:60;animation:cvd .9s .15s cubic-bezier(.4,0,.2,1) forwards}
  .cv-w{font:600 1.5rem/1 var(--sans,Poppins,sans-serif);letter-spacing:.34em;color:var(--ink);padding-left:.34em;animation:cvt .9s .3s cubic-bezier(.2,.7,.2,1) both}
  .cv-l{width:120px;height:1px;background:var(--gold);transform-origin:left;animation:cvl 1s .2s cubic-bezier(.4,0,.2,1) both}
  @keyframes cvp{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:none}}
  @keyframes cvd{to{stroke-dashoffset:0}}
  @keyframes cvt{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
  @keyframes cvl{from{transform:scaleX(0)}to{transform:scaleX(1)}}
  .cur{position:fixed;left:0;top:0;z-index:9998;width:38px;height:38px;margin:-19px 0 0 -19px;border:1px solid var(--gold);border-radius:50% !important;pointer-events:none;opacity:0;display:grid;place-items:center;font:600 .72rem/1 var(--sans,Poppins,sans-serif);letter-spacing:.12em;text-transform:uppercase;color:#2a1b14;will-change:transform;contain:layout style;transition:opacity .3s,width .35s cubic-bezier(.2,.7,.2,1),height .35s cubic-bezier(.2,.7,.2,1),margin .35s cubic-bezier(.2,.7,.2,1),background .3s,border-color .3s}
  .cur.on{opacity:.95}
  .cur.big{width:68px;height:68px;margin:-34px 0 0 -34px;background:rgba(201,169,106,.14)}
  .cur.lb{width:88px;height:88px;margin:-44px 0 0 -44px;background:rgba(214,180,110,.94);border-color:transparent}
  .cur.dn{width:26px;height:26px;margin:-13px 0 0 -13px}
  .pimg{scale:1.08}
  .pt{position:fixed;inset:0;z-index:99998;background:var(--ink);display:grid;place-content:center;justify-items:center;gap:16px;transform:translateY(100%);transition:transform .62s cubic-bezier(.76,0,.24,1)}
  .pt.in{transform:none}
  .pt.out{transform:translateY(-100%)}
  .pt.fast{transition:none}
  .pt span{font:600 1.35rem/1 var(--sans,Poppins,sans-serif);letter-spacing:.34em;padding-left:.34em;color:var(--gold);opacity:0;transform:translateY(10px);transition:opacity .4s .18s,transform .5s .18s}
  .pt.in span{opacity:1;transform:none}
  .pt.out span{opacity:0}
  .pt i{width:84px;height:1px;background:var(--gold);transform:scaleX(0);transition:transform .55s .15s cubic-bezier(.4,0,.2,1)}
  .pt.in i{transform:none}
  `;
  document.head.appendChild(st);

  /* tiba dari transisi halaman: panel menutupi layar lalu naik */
  let wipe = false;
  try { wipe = !!sessionStorage.getItem('lt_wipe'); sessionStorage.removeItem('lt_wipe') } catch (e) {}
  if (wipe) {
    const pt = document.createElement('div'); pt.className = 'pt in fast'; pt.innerHTML = '<span>LOTÉRA</span><i></i>';
    root.appendChild(pt);
    requestAnimationFrame(() => requestAnimationFrame(() => { pt.classList.remove('fast'); pt.classList.add('out') }));
    setTimeout(() => pt.remove(), 900);
  }

  /* 1) Tirai pembuka */
  let first = false;
  try { first = !sessionStorage.getItem('lt_intro'); sessionStorage.setItem('lt_intro', '1') } catch (e) {}
  if (first) {
    const cv = document.createElement('div'); cv.className = 'cv';
    cv.innerHTML = '<div class="cv-in"><div class="cv-m"><svg viewBox="0 0 48 48"><path d="M19 15v17h12" fill="none" stroke="#c9a45c" stroke-width="4.2" stroke-linecap="square"/></svg></div><div class="cv-w">LOTÉRA</div><div class="cv-l"></div></div>';
    root.appendChild(cv);
    setTimeout(() => cv.classList.add('go'), 1150);
    setTimeout(() => cv.remove(), 2300);
  }

  /* 2) 3) 4) Hero, marquee, header: hanya bekerja saat ada scroll (lewat onScroll) */
  let ph = null, hl = null, mqEl = null, mqA = null, pimgs = [];
  let lastY = scrollY, vel = 0, lastRate = 1, mqRaf = 0, hdY = 0, hdT = 0, hold = 0, hdRaf = 0;
  const hdEl = $('#hd');

  /* header: animasi halus yang berhenti sendiri setelah sampai tujuan */
  const hdStep = () => {
    hdY = ease(hdY, hdT, .14);
    if (Math.abs(hdY - hdT) < .004) hdY = hdT;
    if (hdEl) hdEl.style.translate = hdY > .002 ? `0 ${(-hdY * 112).toFixed(2)}%` : '';
    hdRaf = hdY === hdT ? 0 : requestAnimationFrame(hdStep);
  };
  const setHd = t => { if (t !== hdT) { hdT = t; if (!hdRaf) hdRaf = requestAnimationFrame(hdStep) } };

  /* marquee: kecepatan naik saat scroll lalu pelan-pelan kembali normal, berhenti sendiri */
  const mqStep = () => {
    vel *= .95;
    if (Math.abs(vel) < .02) vel = 0;
    const rate = 1 + vel;
    if (mqA && rate !== lastRate && (vel === 0 || Math.abs(rate - lastRate) > .005)) { mqA.updatePlaybackRate(rate); lastRate = rate }
    mqRaf = vel ? requestAnimationFrame(mqStep) : 0;
  };

  fxHooks.push((y, vh) => {
    const dy = y - lastY; lastY = y;
    /* BACA dulu (posisi foto), baru tulis di bawah */
    let pj = null;
    if (fine && pimgs.length) {
      pj = [];
      for (const im of pimgs) {
        if (!im.isConnected || !im.parentElement) continue;   /* foto yang gagal dimuat dihapus oleh onerror */
        const r = im.parentElement.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        pj.push([im, (clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1) * -Math.min(12, r.height * .035)).toFixed(1)]);
      }
    }
    return () => {
      /* hero */
      if (y < vh * 1.3) {
        const p = clamp(y / vh, 0, 1.2);
        if (ph) { const a = `0 ${(p * 70).toFixed(1)}px`; if (ph._a !== a) { ph._a = a; ph.style.translate = a; ph.style.scale = (1 + p * .07).toFixed(4) } }
        if (hl) { const a = `0 ${(-p * 60).toFixed(1)}px`, o = clamp(1 - p * 1.15, 0, 1).toFixed(3); if (hl._a !== a || hl._o !== o) { hl._a = a; hl._o = o; hl.style.translate = a; hl.style.opacity = o } }
      }
      /* marquee */
      if (dy) {
        vel = clamp(vel + dy * .04, -9, 9);
        if (!mqA && mqEl) mqA = mqEl.getAnimations()[0] || null;
        if (!mqRaf && mqA) mqRaf = requestAnimationFrame(mqStep);
      }
      /* header: SELALU tampil (tidak lagi bersembunyi saat scroll turun) */
      /* foto parallax (komputer) */
      if (pj) for (const [im, v] of pj) { const a = `0 ${v}px`; if (im._a !== a) { im._a = a; im.style.translate = a } }
    };
  });

  /* cari elemen efek setiap kali halaman selesai dirender */
  const fxInit = () => {
    ph = document.querySelector('.hn .hph'); hl = document.querySelector('.hero .hl');
    if (ph) ph.style.willChange = 'translate, scale';
    if (hl) hl.style.willChange = 'translate, opacity';
    mqEl = document.querySelector('.mq > div'); mqA = null;
    pimgs = fine ? [...document.querySelectorAll('.niche .pimg,.cc .im .pimg')] : [];
    onScroll();
  };
  const m0 = motion; let pend = first;
  motion = () => {   /* animasi halaman mulai saat tirai naik */
    const go0 = () => { m0(); fxInit() };
    if (pend) { pend = false; wipe = false; setTimeout(go0, 1250) } else if (wipe) { wipe = false; setTimeout(go0, 420) } else go0();
  };

  /* 5) Micro-interaction: hati meletup, produk terbang ke keranjang */
  const dot = (x, y, s, z) => { const d = document.createElement('i');
    d.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${s}px;height:${s}px;margin:${-s / 2}px;border-radius:50% !important;background:#c9a96a;pointer-events:none;z-index:${z || 9997}`;
    root.appendChild(d); return d };
  const burst = b => { const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (let i = 0; i < 9; i++) { const d = dot(x, y, 5), a = i / 9 * 6.283 + Math.random() * .4, k = 28 + Math.random() * 16;
      d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * k}px,${Math.sin(a) * k}px) scale(.2)`, opacity: 0 }], { duration: 640, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = () => d.remove() } };
  const bump = el => el && el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.28)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }], { duration: 460, easing: 'cubic-bezier(.2,.7,.2,1)' });
  document.addEventListener('click', e => {
    let b;
    if (b = e.target.closest('[data-w]')) { bump(b); if (b.classList.contains('on')) burst(b); bump($('#wc')) }
    else if (b = e.target.closest('[data-a],[data-ad]')) {
      const c = document.querySelector('[data-act="cart"]'); if (!c) return;
      hold = performance.now() + 1500; setHd(0);
      const r = b.getBoundingClientRect(), c0 = c.getBoundingClientRect(), off = hdY * 1.12 * (hdEl ? hdEl.offsetHeight : 0);
      const x0 = r.left + r.width / 2, y0 = r.top + r.height / 2, dx = c0.left + c0.width / 2 - x0, dy = c0.top + off + c0.height / 2 - y0;
      const d = dot(x0, y0, 12, 9999);
      d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy * .5 - 90}px) scale(1.1)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: .9 }], { duration: 760, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { d.remove(); bump(c); bump($('#cc')) };
    }
  });

  /* 6) Transisi halus antar halaman */
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button || a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
    e.preventDefault(); try { sessionStorage.setItem('lt_wipe', '1') } catch (x) {}
    const pt = document.createElement('div'); pt.className = 'pt';
    pt.innerHTML = '<span>LOTÉRA</span><i></i>'; root.appendChild(pt);
    pt.getBoundingClientRect(); pt.classList.add('in');
    setTimeout(() => { location.href = a.href }, 620);
  });
  addEventListener('pageshow', e => { if (e.persisted) document.querySelectorAll('.pt').forEach(x => x.remove()) });

  if (!fine) return;

  /* 7) Khusus komputer ---------------------------------------- */
  /* mesin interpolasi halus: jalan hanya saat ada elemen yang masih bergerak, lalu berhenti */
  const live = new Map(); let raf = 0;
  const run = () => {
    let busy = false;
    live.forEach((s, el) => {
      s.x = ease(s.x, s.tx, .14); s.y = ease(s.y, s.ty, .14); s.k = ease(s.k, s.tk, .14);
      const d = Math.abs(s.x - s.tx) + Math.abs(s.y - s.ty) + Math.abs(s.k - s.tk);
      if (d < .004) { s.x = s.tx; s.y = s.ty; s.k = s.tk }
      s.fn(el, s);
      if (d >= .004) busy = true;
      else if (s.tx === 0 && s.ty === 0 && s.tk === 1) live.delete(el);
    });
    raf = busy ? requestAnimationFrame(run) : 0;
  };
  const go = (el, fn) => { let s = live.get(el); if (!s) live.set(el, s = { x: 0, y: 0, k: 1, tx: 0, ty: 0, tk: 1, fn }); if (!raf) raf = requestAnimationFrame(run); return s };

  /* kursor cincin + label (loop berhenti saat kursor diam) */
  const cur = document.createElement('div'); cur.className = 'cur'; root.appendChild(cur);
  let cx = 0, cy = 0, px = 0, py = 0, curRaf = 0, curLab = '', isBig = false, seen = false, shown = false, mv = null, mvRaf = 0;
  const curStep = () => {
    px = ease(px, cx, .18); py = ease(py, cy, .18);
    cur.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0)`;
    curRaf = Math.abs(cx - px) + Math.abs(cy - py) > .2 ? requestAnimationFrame(curStep) : 0;
  };
  const HOT = 'a,button,.niche,.cc,.ac,[data-act],[data-w],summary';

  /* tombol magnet + kartu miring 3D */
  const setMag = (el, s) => { el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px` };
  const setTilt = (el, s) => {
    const on = s.k > 1.0005 || Math.abs(s.x) + Math.abs(s.y) > .02;
    el.style.transform = on ? `perspective(1000px) rotateX(${s.y.toFixed(2)}deg) rotateY(${s.x.toFixed(2)}deg) scale(${s.k.toFixed(4)})` : '';
    el.style.willChange = on ? 'transform' : '';
  };
  let hot = null, tilt = null;

  /* semua pengecekan hover dikerjakan paling banyak sekali per frame */
  const hover = () => {
    mvRaf = 0;
    const e = mv, t = e && e.target; if (!t || !t.closest) return;
    const big = !!t.closest(HOT); if (big !== isBig) { isBig = big; cur.classList.toggle('big', big) }
    const lab = t.closest('a.niche') ? 'Lihat' : t.closest('.cc') ? 'Buka' : t.closest('.ac') ? 'Baca' : '';
    if (lab !== curLab) { curLab = lab; cur.textContent = lab; cur.classList.toggle('lb', !!lab) }
    const m = t.closest('.btn,.ic,.logo .lw');
    if (hot && hot !== m) { const s = live.get(hot); if (s) { s.tx = 0; s.ty = 0 } hot = null }
    if (m) { const r = m.getBoundingClientRect(), s = go(m, setMag); s.tx = (e.clientX - r.left - r.width / 2) * .28; s.ty = (e.clientY - r.top - r.height / 2) * .35; hot = m }
    const n = t.closest('.nw');
    if (tilt && tilt !== n) { const s = live.get(tilt); if (s) { s.tx = 0; s.ty = 0; s.tk = 1 } tilt = null }
    if (n) { const r = n.getBoundingClientRect(), s = go(n, setTilt);
      s.tx = ((e.clientX - r.left) / r.width - .5) * 9; s.ty = -((e.clientY - r.top) / r.height - .5) * 9; s.tk = 1.025; tilt = n }
  };
  addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    mv = e; cx = e.clientX; cy = e.clientY;
    if (!seen) { seen = true; px = cx; py = cy }
    if (!shown) { shown = true; cur.classList.add('on') }
    if (!curRaf) curRaf = requestAnimationFrame(curStep);
    if (!mvRaf) mvRaf = requestAnimationFrame(hover);
  }, { passive: true });
  root.addEventListener('mouseleave', () => {
    shown = false; cur.classList.remove('on');
    [hot, tilt].forEach(el => { const s = el && live.get(el); if (s) { s.tx = 0; s.ty = 0; s.tk = 1 } }); hot = tilt = null;
  });
  addEventListener('pointerdown', () => cur.classList.add('dn'));
  addEventListener('pointerup', () => cur.classList.remove('dn'));
} catch (err) { const c = document.querySelector('.cv'); c && c.remove() } })();

/* ==========================================================
   ANIMASI TAMBAHAN  —  versi 5
   1) Foto muncul halus (fade-in saat selesai dimuat)
   2) Hero: cahaya hangat mengikuti kursor (komputer)
   3) Harga menghitung naik saat terlihat
   4) Kilau emas menyapu kartu produk saat disorot (komputer)
   5) FAQ membuka & menutup dengan halus
   6) Isi keranjang masuk satu per satu; angka keranjang/favorit membal
   7) Halaman detail: foto bisa di-zoom dengan kursor (komputer)
   Mati otomatis bila pengunjung memakai "reduce motion".
   ========================================================== */
(() => { try {
  if (reduce) return;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ez = 'cubic-bezier(.2,.7,.2,1)';
  const st = document.createElement('style');
  st.textContent = `
  .pimg{opacity:0;transition:opacity 1.1s ease}
  .pimg.ld{opacity:1}
  .lt-glow{position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity .7s ease;
    background:radial-gradient(460px circle at var(--gx,50%) var(--gy,50%),rgba(214,180,110,.2),transparent 62%)}
  .lt-glow.on{opacity:1}
  .nw a.niche::after{display:block !important;content:"";position:absolute;inset:0;height:auto;z-index:4;pointer-events:none;
    background:linear-gradient(105deg,transparent 38%,rgba(255,244,214,.3) 50%,transparent 62%);transform:translateX(-130%)}
  .nw a.niche:hover::after{transform:translateX(130%);transition:transform 1.2s ${ez}}
  .pdi .niche{cursor:zoom-in}
  .pdi .niche .pimg{transition:transform .7s ${ez},transform-origin .2s linear,opacity 1.1s ease;transform-origin:var(--zx,50%) var(--zy,50%)}
  .pdi .niche.zm .pimg{transform:scale(1.75)}
  `;
  document.head.appendChild(st);

  const mark = im => im.classList.add('ld');
  document.addEventListener('load', e => { const t = e.target; if (t && t.classList && t.classList.contains('pimg')) mark(t) }, true);

  const pop = el => el && el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }], { duration: 520, easing: ez });
  const watch = el => { if (!el || el._w) return; el._w = 1; let v = el.textContent;
    new MutationObserver(() => { if (el.textContent !== v) { v = el.textContent; pop(el) } }).observe(el, { childList: true, characterData: true, subtree: true }) };

  const prIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => {
    if (!x.isIntersecting) return; const b = x.target; prIO.unobserve(b);
    const to = b._to, t0 = performance.now();
    (function f(t) { const k = clamp((t - t0) / 1100, 0, 1); b.textContent = rp(Math.round(to * (1 - Math.pow(1 - k, 4))));
      if (k < 1) requestAnimationFrame(f); else b.textContent = b._tx })(t0);
  }), { threshold: .6 }) : null;

  const faq = d => {
    const ds = d.open; if (d._a) d._a.cancel();
    const h0 = d.offsetHeight; let h1;
    if (ds) { d.open = false; h1 = d.offsetHeight; d.open = true } else { d.open = true; h1 = d.offsetHeight }
    d.style.overflow = 'hidden';
    const a = d._a = d.animate({ height: [h0 + 'px', h1 + 'px'] }, { duration: 460, easing: ez });
    const done = () => { d.style.overflow = ''; if (d._a === a) d._a = null };
    a.onfinish = () => { if (ds) d.open = false; done() }; a.oncancel = done;
  };
  document.addEventListener('click', e => {
    const s = e.target.closest && e.target.closest('.fql summary'); if (!s) return;
    e.preventDefault(); faq(s.parentElement);
  });

  const dr = () => {
    const d = $('#dr'); if (!d || d._o) return; d._o = 1;
    let was = d.classList.contains('on');
    new MutationObserver(() => { const on = d.classList.contains('on'); if (on && !was)
      d.querySelectorAll('.it').forEach((it, i) => it.animate([{ opacity: 0, transform: 'translateX(26px)' }, { opacity: 1, transform: 'none' }], { duration: 560, delay: 140 + i * 80, easing: ez, fill: 'backwards' }));
      was = on }).observe(d, { attributes: true, attributeFilter: ['class'] });
  };

  const bindFine = () => {
    const hero = document.querySelector('.hero');
    if (hero && !hero._g) { hero._g = 1; const g = document.createElement('div'); g.className = 'lt-glow'; hero.prepend(g);
      let raf = 0, mx = 0, my = 0;
      hero.addEventListener('pointermove', e => { if (e.pointerType && e.pointerType !== 'mouse') return;
        const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; g.classList.add('on');
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; g.style.setProperty('--gx', mx + 'px'); g.style.setProperty('--gy', my + 'px') }) }, { passive: true });
      hero.addEventListener('pointerleave', () => g.classList.remove('on'));
    }
    const n = document.querySelector('.pdi .niche');
    if (n && !n._z) { n._z = 1; let raf = 0, zx = 50, zy = 50;
      n.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') n.classList.add('zm') });
      n.addEventListener('pointerleave', () => { n.classList.remove('zm'); n.style.setProperty('--zx', '50%'); n.style.setProperty('--zy', '50%') });
      n.addEventListener('pointermove', e => { const r = n.getBoundingClientRect(); zx = clamp((e.clientX - r.left) / r.width * 100, 0, 100); zy = clamp((e.clientY - r.top) / r.height * 100, 0, 100);
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; n.style.setProperty('--zx', zx.toFixed(1) + '%'); n.style.setProperty('--zy', zy.toFixed(1) + '%') }) }, { passive: true });
    }
  };

  const init = () => {
    document.querySelectorAll('.pimg:not(.ld)').forEach(im => { if (im.complete && im.naturalWidth) mark(im) });
    if (prIO) document.querySelectorAll('#app .pr').forEach(b => { if (b._to) return;
      const m = b.textContent.replace(/[^\d]/g, ''); if (!m) return;
      b._to = +m; b._tx = b.textContent; b.textContent = rp(0); prIO.observe(b) });
    watch($('#cc')); watch($('#wc')); dr();
    if (fine) bindFine();
  };
  const m1 = motion; motion = () => { m1(); init() };
} catch (err) {} })();

/* ==========================================================
   ANIMASI TAMBAHAN RINGAN  —  versi 6
   Semua hanya memakai transform / opacity dan tidak ada loop
   yang berjalan terus-menerus, jadi tidak membebani website.
   1) Tombol "ke atas" dengan cincin progres scroll
   2) Tombol keranjang berubah jadi "✓ Ditambahkan" sebentar
   3) Footer muncul naik bergantian saat terlihat
   4) Angka jumlah (qty) membal saat ditekan
   5) Hover halus: garis bawah link, link footer bergeser, tombol menekan
   Mati otomatis bila pengunjung memakai "reduce motion".
   ========================================================== */
(() => { try {
  if (reduce) return;
  const ez = 'cubic-bezier(.2,.7,.2,1)';
  const st = document.createElement('style');
  st.textContent = `
  .gtop{position:fixed;right:max(20px,env(safe-area-inset-right,0px));bottom:max(24px,env(safe-area-inset-bottom,0px));z-index:55;width:52px;height:52px;padding:0;border:0;border-radius:50% !important;
    background:var(--bg);color:var(--ink);display:grid;place-items:center;cursor:pointer;box-shadow:0 10px 26px -10px rgba(42,27,20,.45);
    opacity:0;transform:translateY(16px) scale(.9);pointer-events:none;transition:opacity .4s,transform .5s ${ez}}
  .gtop.on{opacity:1;transform:none;pointer-events:auto}
  .gtop:hover{transform:translateY(-4px)}
  .gtop svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
  .gtop circle{fill:none;stroke-width:2}
  .gtop .r0{stroke:rgba(201,169,106,.3)}
  .gtop .r1{stroke:var(--gold);stroke-linecap:round;stroke-dasharray:138.2;stroke-dashoffset:138.2}
  .gtop b{font:500 1.15rem/1 var(--sans,Poppins,sans-serif);transition:transform .35s ${ez}}
  .gtop:hover b{transform:translateY(-3px)}
  .okk{pointer-events:none}
  .okk{animation:okp .5s ${ez}}
  @keyframes okp{0%{transform:scale(.96)}60%{transform:scale(1.03)}100%{transform:scale(1)}}
  .lk,.ad{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .45s ${ez},color .3s}
  .lk:hover,.ad:hover{background-size:100% 1px}
  footer a{transition:transform .35s ${ez},color .3s}
  footer a:hover{transform:translateX(6px)}
  @media (hover:hover){.btn:active{transform:translateY(0) scale(.97) !important;transition-duration:.08s}}
  `;
  document.head.appendChild(st);

  /* 1) tombol ke atas */
  const tt = document.createElement('button'); tt.className = 'gtop'; tt.type = 'button'; tt.setAttribute('aria-label', 'Ke atas');
  tt.innerHTML = '<svg viewBox="0 0 52 52"><circle class="r0" cx="26" cy="26" r="22"/><circle class="r1" cx="26" cy="26" r="22"/></svg><b>↑</b>';
  document.body.appendChild(tt);
  const ring = tt.querySelector('.r1'); let tk = 0, lastK = '', lastOn = false;
  const upd = () => { tk = 0;
    const y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight), on = y > 700;
    if (on !== lastOn) { lastOn = on; tt.classList.toggle('on', on) }
    if (on) { const k = (138.2 * (1 - Math.min(1, y / max))).toFixed(1); if (k !== lastK) { lastK = k; ring.style.strokeDashoffset = k } } };
  addEventListener('scroll', () => { if (!tk) tk = requestAnimationFrame(upd) }, { passive: true });
  tt.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* 2) umpan balik tombol keranjang */
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-a],[data-ad]'); if (!b || b._ok) return;
    b._ok = 1; const html = b.innerHTML, w = b.offsetWidth;
    b.style.minWidth = w + 'px'; b.innerHTML = '✓ ' + T('Ditambahkan', 'Added'); b.classList.add('okk');
    setTimeout(() => { b.innerHTML = html; b.style.minWidth = ''; b.classList.remove('okk'); b._ok = 0 }, 1400);
  });

  /* 4) qty membal */
  const pop = el => el && el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 380, easing: ez });
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-dq]')) setTimeout(() => pop($('#dqv')), 0) });

  /* 3) footer muncul bergantian */
  const init = () => {
    const f = document.querySelector('footer .fg'); if (!f || f._r || !('IntersectionObserver' in window)) return; f._r = 1;
    const kids = [...f.children]; kids.forEach(k => k.style.opacity = 0);
    const o = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; o.disconnect();
      kids.forEach((k, i) => { k.animate([{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 800, delay: i * 110, easing: ez, fill: 'backwards' }); k.style.opacity = '' }) }, { threshold: .15 });
    o.observe(f);
  };
  const m2 = motion; motion = () => { m2(); init(); upd() };
} catch (err) {} })();

/* ==========================================================
   ANIMASI UKURAN & GRATISAN (halaman detail)  —  versi 7
   - Pilihan ukuran masuk bergantian saat terlihat
   - Ukuran terpilih: warna emas "terisi" dari kiri + tanda centang muncul
   - Harga berjalan dari angka lama ke baru, dimensi meluncur masuk
   - Kotak GRATIS masuk dari kiri, label berkilau, jumlah bantal berjalan naik/turun
   Ringan: hanya transform / opacity, tanpa loop. Mati di "reduce motion".
   ========================================================== */
(() => { try {
  const st = document.createElement('style');
  st.textContent = `
  .szs button{position:relative;overflow:hidden;transition:border-color .3s,transform .35s ${EZ},box-shadow .3s}
  .szs button>*{position:relative;z-index:1}
  .szs button::before{content:"";position:absolute;inset:0;background:rgba(201,169,106,.2);transform:scaleX(0);transform-origin:left;transition:transform .6s ${EZ}}
  .szs button.on{background:transparent}
  .szs button.on::before{transform:none}
  .szs button:hover{transform:translateY(-3px)}
  .szs button:active{transform:scale(.97);transition-duration:.08s}
  .szs button.on::after{content:"✓";position:absolute;top:9px;right:12px;z-index:1;font-size:.85rem;font-weight:600;color:var(--gold-ink,#8a6a2e);animation:szt .5s ${EZ}}
  @keyframes szt{0%{transform:scale(0) rotate(-40deg);opacity:0}70%{transform:scale(1.3) rotate(6deg)}100%{transform:none;opacity:1}}
  .bonus i{position:relative;overflow:hidden}
  .bonus i::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.7) 50%,transparent 70%);transform:translateX(-130%);animation:szs 1.3s .5s ${EZ} 1 forwards}
  @keyframes szs{to{transform:translateX(130%)}}
  @media (prefers-reduced-motion:reduce){.szs button::after,.bonus i::after{animation:none}}
  `;
  document.head.appendChild(st);
  if (reduce) return;
  const init = () => {
    const g = document.querySelector('.szs'), bo = document.querySelector('#bonus');
    if (g && !g._v && 'IntersectionObserver' in window) { g._v = 1;
      const o = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; o.disconnect();
        [...g.children].forEach((b, i) => b.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: i * 90, easing: EZ, fill: 'backwards' })) }, { threshold: .3 });
      o.observe(g) }
    if (bo && !bo._v && bo.children.length && 'IntersectionObserver' in window) { bo._v = 1;
      const o = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; o.disconnect(); fxBonus(bo, null) }, { threshold: .4 });
      o.observe(bo) }
  };
  const m3 = motion; motion = () => { m3(); init() };
} catch (err) {} })();

/* ==========================================================
   v8 — kartu miring mengikuti kursor, angka menghitung naik
   ========================================================== */
(() => { try {
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const init = () => {
    if (reduce) return;
    if (fine) document.querySelectorAll('.fx-m .niche, .fr .niche, .bento .cc, .card .niche').forEach(el => {
      if (el.dataset.tl) return; el.dataset.tl = 1;
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg'); el.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg'); el.style.setProperty('--mx', (x * 100 + 50) + '%'); el.style.setProperty('--my', (y * 100 + 50) + '%') });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg') });
    });
    document.querySelectorAll('.tr b[data-n]').forEach(b => {
      if (b.dataset.done) return; b.dataset.done = 1; const to = +b.dataset.n; b.textContent = '0';
      const o = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; o.disconnect(); const t0 = performance.now(), d = 1800;
        const f = t => { const k = Math.min(1, (t - t0) / d); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }, { threshold: .6 });
      o.observe(b) });
  };
  const m4 = motion; motion = () => { m4(); init() };
} catch (err) {} })();