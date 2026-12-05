'use strict';

/* ============================================================
   KasirKita — Mini POS Kantin Kampus
   script.js

   Alur utama:
   1) Form  : validasi input -> tambah barang ke keranjang
   2) Hitung: subtotal, total belanja, diskon, total akhir, kembalian
   3) Simpan: keranjang & riwayat diserialisasi ke localStorage (JSON)
   ============================================================ */

/* ---------- 1. Konstanta & state ---------- */
const KONFIG = {
  HARGA_MINIMUM: 500,
  QTY_MINIMUM: 1,
  QTY_MAKSIMUM: 999,
  MINIMAL_DISKON: 50000,
  PERSEN_DISKON: 0.1,
  KODE_PROMO: 'HEMAT10',
  KEY_KERANJANG: 'minipos:keranjang',
  KEY_PROMO: 'minipos:promo',
  KEY_RIWAYAT: 'minipos:riwayat',
};

/** @type {Array<{id:string, nama:string, harga:number, qty:number}>} */
let keranjang = [];
/** @type {boolean} */
let promoAktif = false;
/** @type {Array<object>} */
let riwayat = [];

/** Kumpulan elemen DOM yang dipakai berulang kali. */
const el = {};

/* ---------- 2. Utilitas umum ---------- */

/**
 * Format angka menjadi teks Rupiah, contoh: 12500 -> "Rp 12.500".
 * @param {number} angka
 * @returns {string}
 */
function formatRupiah(angka) {
  const nilai = Number(angka);
  const aman = Number.isFinite(nilai) ? Math.round(nilai) : 0;
  return 'Rp ' + aman.toLocaleString('id-ID');
}

/**
 * Mengubah teks nominal menjadi bilangan bulat.
 * Menerima "5000", "5.000", "Rp 5.000" (titik hanya sebagai pemisah ribuan).
 * Mengembalikan NaN bila formatnya tidak valid, misalnya "1.5" atau "abc".
 * @param {string|number} teks
 * @returns {number}
 */
function parseAngka(teks) {
  const bersih = String(teks ?? '')
    .trim()
    .replace(/^rp\.?\s*/i, '')
    .replace(/\s+/g, '');

  if (!bersih) return NaN;
  if (/^\d+$/.test(bersih)) return parseInt(bersih, 10);
  if (/^\d{1,3}(\.\d{3})+$/.test(bersih)) return parseInt(bersih.replace(/\./g, ''), 10);
  return NaN;
}

/**
 * Mengubah teks qty menjadi bilangan bulat murni.
 * Hanya menerima digit, sehingga "1.5" atau "1,5" ditolak (bukan dibulatkan).
 * @param {string|number} teks
 * @returns {number}
 */
function parseQty(teks) {
  const bersih = String(teks ?? '').trim();
  if (!/^\d+$/.test(bersih)) return NaN;
  return parseInt(bersih, 10);
}

/** Membuat ID unik sederhana untuk setiap item keranjang. */
function buatId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return 'item-' + Date.now() + '-' + Math.random().toString(16).slice(2, 8);
}

/** Meng-escape teks sebelum dimasukkan ke innerHTML (mencegah HTML injection). */
function escapeHtml(teks) {
  return String(teks)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Menampilkan notifikasi singkat di bawah layar. */
let timerToast = null;
function tampilkanToast(pesan, tipe = 'info') {
  if (!el.toast) return;
  el.toast.textContent = pesan;
  el.toast.className = 'toast is-visible ' + tipe;
  window.clearTimeout(timerToast);
  timerToast = window.setTimeout(function () {
    el.toast.className = 'toast';
  }, 3200);
}

/* ---------- 3. Penyimpanan localStorage ---------- */

/**
 * Membaca data JSON dari localStorage dengan penanganan error.
 * @param {string} kunci
 * @param {*} nilaiDefault
 * @returns {*}
 */
function bacaStorage(kunci, nilaiDefault) {
  try {
    const mentah = window.localStorage.getItem(kunci);
    if (mentah === null) return nilaiDefault;

    const hasil = JSON.parse(mentah);
    return hasil === null || hasil === undefined ? nilaiDefault : hasil;
  } catch (error) {
    console.warn('[KasirKita] Gagal membaca localStorage "' + kunci + '":', error);
    return nilaiDefault;
  }
}

/**
 * Menyimpan nilai sebagai JSON ke localStorage.
 * @param {string} kunci
 * @param {*} nilai
 */
function tulisStorage(kunci, nilai) {
  try {
    window.localStorage.setItem(kunci, JSON.stringify(nilai));
  } catch (error) {
    console.error('[KasirKita] Gagal menyimpan ke localStorage:', error);
    tampilkanToast('Gagal menyimpan data ke browser (localStorage penuh?).', 'error');
  }
}

/** Membersihkan data keranjang dari localStorage. */
function hapusStorageKeranjang() {
  try {
    window.localStorage.removeItem(KONFIG.KEY_KERANJANG);
    window.localStorage.removeItem(KONFIG.KEY_PROMO);
  } catch (error) {
    console.warn('[KasirKita] Gagal menghapus data keranjang:', error);
  }
}

/** Menyimpan state keranjang + status promo. */
function simpanKeranjang() {
  tulisStorage(KONFIG.KEY_KERANJANG, keranjang);
  tulisStorage(KONFIG.KEY_PROMO, promoAktif);
}

/** Menyimpan daftar riwayat transaksi. */
function simpanRiwayat() {
  tulisStorage(KONFIG.KEY_RIWAYAT, riwayat);
}

/**
 * Memastikan data keranjang yang dimuat dari localStorage tetap valid.
 * @param {*} data
 * @returns {Array<{id:string, nama:string, harga:number, qty:number}>}
 */
function sanitasiKeranjang(data) {
  if (!Array.isArray(data)) return [];

  return data
    .map(function (item) {
      const nama = typeof item?.nama === 'string' ? item.nama.trim() : '';
      const harga = Number(item?.harga);
      const qty = Number(item?.qty);

      if (!nama || !Number.isFinite(harga) || harga < KONFIG.HARGA_MINIMUM) return null;
      if (!Number.isInteger(qty) || qty < KONFIG.QTY_MINIMUM) return null;

      return {
        id: typeof item.id === 'string' && item.id ? item.id : buatId(),
        nama: nama,
        harga: Math.round(harga),
        qty: Math.min(qty, KONFIG.QTY_MAKSIMUM),
      };
    })
    .filter(Boolean);
}

/** Memuat seluruh state awal dari localStorage. */
function muatState() {
  keranjang = sanitasiKeranjang(bacaStorage(KONFIG.KEY_KERANJANG, []));
  promoAktif = bacaStorage(KONFIG.KEY_PROMO, false) === true;

  const dataRiwayat = bacaStorage(KONFIG.KEY_RIWAYAT, []);
  riwayat = Array.isArray(dataRiwayat) ? dataRiwayat.filter(function (transaksi) {
    return transaksi && typeof transaksi === 'object' && Array.isArray(transaksi.item);
  }) : [];
}

/* ---------- 4. Validasi form ---------- */

/**
 * Menampilkan / menghapus pesan error pada satu field.
 * @param {'nama'|'harga'|'qty'|'promo'|'bayar'} namaField
 * @param {string} pesan
 */
function terapkanError(namaField, pesan) {
  const pembungkus = document.getElementById('field-' + namaField);
  const pesanEl = document.getElementById('error-' + namaField);
  if (!pembungkus || !pesanEl) return;

  pembungkus.classList.toggle('is-invalid', Boolean(pesan));
  pesanEl.textContent = pesan || '';

  const input = pembungkus.querySelector('input');
  if (input) input.setAttribute('aria-invalid', pesan ? 'true' : 'false');
}

/**
 * Validasi data form barang.
 * @param {string} nama
 * @param {string} harga
 * @param {string} qty
 * @returns {{valid:boolean, nilai:{nama:string, harga:number, qty:number}, errors:Object<string,string>}}
 */
function validasiBarang(nama, harga, qty) {
  const errors = {};
  const namaBersih = String(nama ?? '').trim().replace(/\s+/g, ' ');

  // --- Nama barang ---
  if (!namaBersih) {
    errors.nama = 'Nama barang wajib diisi.';
  } else if (namaBersih.length < 3) {
    errors.nama = 'Nama barang minimal 3 karakter (contoh: "Teh").';
  } else if (namaBersih.length > 60) {
    errors.nama = 'Nama barang maksimal 60 karakter.';
  }

  // --- Harga satuan ---
  const teksHarga = String(harga ?? '').trim();
  const hargaAngka = parseAngka(teksHarga);

  if (!teksHarga) {
    errors.harga = 'Harga satuan wajib diisi.';
  } else if (/^-\s*\d/.test(teksHarga)) {
    errors.harga = 'Harga satuan tidak boleh negatif.';
  } else if (Number.isNaN(hargaAngka)) {
    errors.harga = 'Harga satuan harus berupa angka, tanpa huruf atau simbol.';
  } else if (hargaAngka <= 0) {
    errors.harga = 'Harga satuan tidak boleh 0 atau negatif.';
  } else if (hargaAngka < KONFIG.HARGA_MINIMUM) {
    errors.harga = 'Harga satuan minimal ' + formatRupiah(KONFIG.HARGA_MINIMUM) + '.';
  }

  // --- Qty ---
  const teksQty = String(qty ?? '').trim();
  const qtyAngka = parseQty(teksQty);

  if (!teksQty) {
    errors.qty = 'Jumlah (qty) wajib diisi.';
  } else if (Number.isNaN(qtyAngka)) {
    errors.qty = 'Jumlah harus berupa angka bulat (tanpa titik atau koma).';
  } else if (qtyAngka < KONFIG.QTY_MINIMUM) {
    errors.qty = 'Jumlah minimal 1.';
  } else if (qtyAngka > KONFIG.QTY_MAKSIMUM) {
    errors.qty = 'Jumlah maksimal ' + KONFIG.QTY_MAKSIMUM + ' per barang.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    nilai: { nama: namaBersih, harga: hargaAngka, qty: qtyAngka },
    errors: errors,
  };
}

/** Menampilkan seluruh pesan error hasil validasi. */
function tampilkanSemuaError(errors) {
  ['nama', 'harga', 'qty'].forEach(function (field) {
    terapkanError(field, errors[field] || '');
  });

  const fieldPertama = ['nama', 'harga', 'qty'].find(function (field) {
    return Boolean(errors[field]);
  });

  if (fieldPertama) {
    const input = document.querySelector('#field-' + fieldPertama + ' input');
    if (input) input.focus();
  }
}

/* ---------- 5. Operasi keranjang ---------- */

/** Menambahkan barang ke keranjang (menggabung bila nama & harga sama). */
function tambahKeKeranjang(barang) {
  const kembar = keranjang.find(function (item) {
    return item.nama.toLowerCase() === barang.nama.toLowerCase() && item.harga === barang.harga;
  });

  if (kembar) {
    kembar.qty = Math.min(kembar.qty + barang.qty, KONFIG.QTY_MAKSIMUM);
    tampilkanToast('"' + barang.nama + '" sudah ada, qty diperbarui menjadi ' + kembar.qty + '.', 'info');
  } else {
    keranjang.push({
      id: buatId(),
      nama: barang.nama,
      harga: barang.harga,
      qty: barang.qty,
    });
    tampilkanToast('"' + barang.nama + '" masuk ke keranjang.', 'sukses');
  }

  simpanKeranjang();
  renderSemua();
}

/** Menghapus satu item berdasarkan id. */
function hapusItem(id) {
  const item = keranjang.find(function (barang) {
    return barang.id === id;
  });
  if (!item) return;

  keranjang = keranjang.filter(function (barang) {
    return barang.id !== id;
  });

  simpanKeranjang();
  renderSemua();
  tampilkanToast('"' + item.nama + '" dihapus dari keranjang.', 'info');
}

/** Handler submit form barang: validasi -> tambah -> reset form. */
function tanganiSubmitBarang(event) {
  event.preventDefault();

  const hasil = validasiBarang(
    el.namaBarang.value,
    el.hargaSatuan.value,
    el.qtyBarang.value
  );

  tampilkanSemuaError(hasil.errors);
  if (!hasil.valid) {
    tampilkanToast('Data barang belum valid. Periksa pesan berwarna merah.', 'error');
    return;
  }

  tambahKeKeranjang(hasil.nilai);

  // Form otomatis di-reset setelah data valid masuk keranjang.
  el.formBarang.reset();
  tampilkanSemuaError({});
  el.namaBarang.focus();
}

/* ---------- 6. Perhitungan ---------- */

/** Subtotal satu baris: harga satuan × qty. */
function hitungSubtotal(item) {
  return item.harga * item.qty;
}

/** Total belanja = jumlah seluruh subtotal. */
function hitungTotalBelanja() {
  return keranjang.reduce(function (total, item) {
    return total + hitungSubtotal(item);
  }, 0);
}

/** Total kuantitas seluruh barang (untuk badge). */
function hitungTotalQty() {
  return keranjang.reduce(function (total, item) {
    return total + item.qty;
  }, 0);
}

/**
 * Diskon 10% bila total >= Rp 50.000 (otomatis) atau kode promo HEMAT10 aktif.
 * @param {number} totalBelanja
 * @returns {number} nominal diskon (dibulatkan)
 */
function hitungDiskon(totalBelanja) {
  if (totalBelanja <= 0) return 0;

  const memenuhiMinimal = totalBelanja >= KONFIG.MINIMAL_DISKON;
  if (!memenuhiMinimal && !promoAktif) return 0;

  return Math.round(totalBelanja * KONFIG.PERSEN_DISKON);
}

/** Ringkasan lengkap belanja saat ini. */
function hitungRingkasan() {
  const totalBelanja = hitungTotalBelanja();
  const diskon = hitungDiskon(totalBelanja);

  return {
    totalBelanja: totalBelanja,
    diskon: diskon,
    totalAkhir: totalBelanja - diskon,
    jumlahJenis: keranjang.length,
    totalQty: hitungTotalQty(),
  };
}

/**
 * Menghitung kembalian dari input uang bayar.
 * @returns {{terisi:boolean, valid:boolean, bayar:number, kembalian:number, kurang:number}}
 */
function hitungKembalian() {
  const ringkasan = hitungRingkasan();
  const teksBayar = el.uangBayar.value.trim();

  if (!teksBayar) {
    return {
      terisi: false,
      valid: false,
      bayar: 0,
      kembalian: 0,
      kurang: ringkasan.totalAkhir,
    };
  }

  const bayar = parseAngka(teksBayar);
  if (Number.isNaN(bayar)) {
    return { terisi: true, valid: false, bayar: 0, kembalian: 0, kurang: ringkasan.totalAkhir };
  }

  const selisih = bayar - ringkasan.totalAkhir;

  return {
    terisi: true,
    valid: selisih >= 0,
    bayar: bayar,
    kembalian: selisih > 0 ? selisih : 0,
    kurang: selisih < 0 ? Math.abs(selisih) : 0,
  };
}

/* ---------- 7. Render antarmuka ---------- */

/** Render tabel keranjang belanja. */
function renderKeranjang() {
  const tbody = el.cartBody;

  if (keranjang.length === 0) {
    tbody.innerHTML =
      '<tr class="empty-row"><td colspan="6">Keranjang masih kosong. Tambahkan barang lewat form di samping.</td></tr>';
    return;
  }

  tbody.innerHTML = keranjang
    .map(function (item, indeks) {
      return (
        '<tr>' +
        '<td class="col-no">' + (indeks + 1) + '</td>' +
        '<td><span class="item-name">' + escapeHtml(item.nama) + '</span></td>' +
        '<td class="num">' + formatRupiah(item.harga) + '</td>' +
        '<td class="num"><span class="qty-badge">' + item.qty + '</span></td>' +
        '<td class="num subtotal-cell">' + formatRupiah(hitungSubtotal(item)) + '</td>' +
        '<td class="col-aksi">' +
        '<button type="button" class="btn-hapus" data-hapus="' + escapeHtml(item.id) + '" ' +
        'aria-label="Hapus ' + escapeHtml(item.nama) + ' dari keranjang">Hapus</button>' +
        '</td>' +
        '</tr>'
      );
    })
    .join('');
}

/** Render ringkasan total, diskon, dan total akhir. */
function renderRingkasan() {
  const ringkasan = hitungRingkasan();
  const total = ringkasan.totalBelanja;

  el.totalBelanja.textContent = formatRupiah(total);
  el.nominalDiskon.textContent = ringkasan.diskon > 0 ? '− ' + formatRupiah(ringkasan.diskon) : '− Rp 0';
  el.totalAkhir.textContent = formatRupiah(ringkasan.totalAkhir);

  // Badge persentase + sumber diskon
  if (ringkasan.diskon > 0 && total >= KONFIG.MINIMAL_DISKON) {
    el.diskonLabel.textContent = '10% · otomatis';
    el.diskonLabel.className = 'badge badge-aktif';
  } else if (ringkasan.diskon > 0) {
    el.diskonLabel.textContent = '10% · promo';
    el.diskonLabel.className = 'badge badge-promo';
  } else {
    el.diskonLabel.textContent = '0%';
    el.diskonLabel.className = 'badge badge-muted';
  }

  // Badge jumlah jenis barang
  el.cartCount.textContent = String(ringkasan.jumlahJenis);
  el.cartCount.title = ringkasan.jumlahJenis + ' jenis barang · ' + ringkasan.totalQty + ' pcs';

  // Info promo
  if (promoAktif) {
    el.promoInfo.innerHTML =
      'Kode <strong>' + KONFIG.KODE_PROMO + '</strong> aktif: diskon 10% diterapkan.';
  } else if (total >= KONFIG.MINIMAL_DISKON) {
    el.promoInfo.innerHTML =
      'Selamat! Total belanja ≥ ' + formatRupiah(KONFIG.MINIMAL_DISKON) +
      ' sehingga diskon 10% otomatis diterapkan.';
  } else {
    el.promoInfo.innerHTML =
      'Diskon otomatis 10% untuk total minimal ' + formatRupiah(KONFIG.MINIMAL_DISKON) +
      ', atau gunakan kode <strong>' + KONFIG.KODE_PROMO + '</strong>.';
  }

  // Status tombol aksi
  const kosong = keranjang.length === 0;
  el.btnSelesaikan.disabled = kosong;
  el.btnHapusSemua.disabled = kosong;
}

/** Render status kembalian di bawah input uang bayar. */
function renderKembalian() {
  const hasil = hitungKembalian();

  el.changeBox.classList.remove('is-kurang', 'is-kosong');

  // Tanpa barang di keranjang tidak ada yang perlu dihitung.
  if (keranjang.length === 0) {
    terapkanError('bayar', '');
    el.kembalian.textContent = 'Rp 0';
    el.changeBox.classList.add('is-kosong');
    return;
  }

  if (!hasil.terisi) {
    terapkanError('bayar', '');
    el.kembalian.textContent = 'Rp 0';
    el.changeBox.classList.add('is-kosong');
    return;
  }

  if (Number.isNaN(parseAngka(el.uangBayar.value))) {
    terapkanError('bayar', 'Uang bayar harus berupa angka.');
    el.kembalian.textContent = 'Rp 0';
    el.changeBox.classList.add('is-kosong');
    return;
  }

  if (!hasil.valid) {
    terapkanError('bayar', 'Uang belum mencukupi. Kurang ' + formatRupiah(hasil.kurang) + '.');
    el.kembalian.textContent = 'Kurang ' + formatRupiah(hasil.kurang);
    el.changeBox.classList.add('is-kurang');
    return;
  }

  terapkanError('bayar', '');
  el.kembalian.textContent = formatRupiah(hasil.kembalian);
}

/** Render tabel riwayat transaksi. */
function renderRiwayat() {
  const adaRiwayat = riwayat.length > 0;

  el.historyEmpty.hidden = adaRiwayat;
  el.btnHapusRiwayat.disabled = !adaRiwayat;

  if (!adaRiwayat) {
    el.historyBody.innerHTML = '';
    return;
  }

  el.historyBody.innerHTML = riwayat
    .map(function (transaksi, indeks) {
      const waktu = new Date(transaksi.waktu);
      const waktuTeks = Number.isNaN(waktu.getTime())
        ? '-'
        : waktu.toLocaleString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });

      const rincian = (transaksi.item || [])
        .map(function (item) {
          return escapeHtml(item.nama) + ' ×' + Number(item.qty || 0);
        })
        .join(', ');

      return (
        '<tr>' +
        '<td class="col-no">' + (indeks + 1) + '</td>' +
        '<td><span class="waktu">' + escapeHtml(waktuTeks) + '</span></td>' +
        '<td><span class="rincian">' + rincian + '</span></td>' +
        '<td class="num subtotal-cell">' + formatRupiah(transaksi.totalAkhir) + '</td>' +
        '<td class="num">' + formatRupiah(transaksi.bayar) + '</td>' +
        '<td class="num">' + formatRupiah(transaksi.kembalian) + '</td>' +
        '</tr>'
      );
    })
    .join('');
}

/** Render seluruh bagian yang bergantung pada state. */
function renderSemua() {
  renderKeranjang();
  renderRingkasan();
  renderKembalian();
  renderRiwayat();
}

/* ---------- 8. Aksi transaksi ---------- */

/** Menerapkan kode promo yang diinput kasir. */
function terapkanPromo(event) {
  event.preventDefault();

  const kode = el.kodePromo.value.trim().toUpperCase();

  if (!kode) {
    terapkanError('promo', 'Masukkan kode promo terlebih dahulu.');
    return;
  }

  if (kode !== KONFIG.KODE_PROMO) {
    terapkanError('promo', 'Kode promo tidak dikenal. Gunakan "' + KONFIG.KODE_PROMO + '".');
    return;
  }

  terapkanError('promo', '');
  promoAktif = true;
  el.kodePromo.value = '';
  simpanKeranjang();
  renderSemua();
  tampilkanToast('Kode promo ' + KONFIG.KODE_PROMO + ' berhasil diterapkan (diskon 10%).', 'sukses');
}

/** Mengisi uang bayar lewat tombol nominal cepat. */
function isiNominalCepat(nominal) {
  const ringkasan = hitungRingkasan();
  const nilai = nominal === 'pas' ? ringkasan.totalAkhir : Number(nominal);

  if (!Number.isFinite(nilai) || nilai <= 0) {
    tampilkanToast('Tambahkan barang terlebih dahulu sebelum mengisi uang bayar.', 'info');
    return;
  }

  el.uangBayar.value = String(nilai);
  renderKembalian();
}

/** Menyelesaikan transaksi: simpan ke riwayat lalu kosongkan keranjang. */
function selesaikanTransaksi() {
  const ringkasan = hitungRingkasan();

  if (ringkasan.jumlahJenis === 0) {
    tampilkanToast('Keranjang masih kosong.', 'error');
    return;
  }

  const hasil = hitungKembalian();

  if (!hasil.terisi) {
    terapkanError('bayar', 'Isi uang bayar terlebih dahulu.');
    el.uangBayar.focus();
    tampilkanToast('Uang bayar belum diisi.', 'error');
    return;
  }

  if (!hasil.valid) {
    terapkanError('bayar', 'Uang belum mencukupi. Kurang ' + formatRupiah(hasil.kurang) + '.');
    el.uangBayar.focus();
    tampilkanToast('Transaksi gagal: uang bayar belum mencukupi.', 'error');
    return;
  }

  const transaksi = {
    id: buatId(),
    waktu: new Date().toISOString(),
    item: keranjang.map(function (item) {
      return {
        nama: item.nama,
        harga: item.harga,
        qty: item.qty,
        subtotal: hitungSubtotal(item),
      };
    }),
    totalBelanja: ringkasan.totalBelanja,
    diskon: ringkasan.diskon,
    totalAkhir: ringkasan.totalAkhir,
    bayar: hasil.bayar,
    kembalian: hasil.kembalian,
  };

  riwayat.unshift(transaksi);
  simpanRiwayat();

  kosongkanKeranjang();
  el.uangBayar.value = '';
  renderSemua();
  el.namaBarang.focus();

  tampilkanToast(
    'Transaksi disimpan. Kembalian ' + formatRupiah(hasil.kembalian) + '.',
    'sukses'
  );
}

/** Mengosongkan keranjang + localStorage (dipakai tombol reset & setelah transaksi). */
function kosongkanKeranjang() {
  keranjang = [];
  promoAktif = false;
  el.formBarang.reset();
  el.kodePromo.value = '';
  tampilkanSemuaError({});
  terapkanError('promo', '');
  hapusStorageKeranjang();
  renderSemua();
}

/** Tombol "Transaksi Baru": konfirmasi lalu bersihkan keranjang. */
function resetTransaksi() {
  const adaData = keranjang.length > 0 || promoAktif;

  if (!adaData) {
    kosongkanKeranjang();
    el.uangBayar.value = '';
    tampilkanToast('Keranjang sudah kosong. Siap untuk transaksi baru.', 'info');
    return;
  }

  const setuju = window.confirm(
    'Kosongkan seluruh keranjang belanja dan hapus data di localStorage?\n' +
      'Transaksi ini belum disimpan ke riwayat.'
  );
  if (!setuju) return;

  kosongkanKeranjang();
  el.uangBayar.value = '';
  renderKembalian();
  el.namaBarang.focus();
  tampilkanToast('Keranjang dikosongkan. Transaksi baru dimulai.', 'sukses');
}

/** Menghapus seluruh riwayat transaksi. */
function hapusRiwayat() {
  if (riwayat.length === 0) return;

  const setuju = window.confirm('Hapus seluruh riwayat transaksi dari localStorage?');
  if (!setuju) return;

  riwayat = [];
  try {
    window.localStorage.removeItem(KONFIG.KEY_RIWAYAT);
  } catch (error) {
    console.warn('[KasirKita] Gagal menghapus riwayat:', error);
  }
  renderRiwayat();
  tampilkanToast('Riwayat transaksi dihapus.', 'info');
}

/* ---------- 9. Inisialisasi & event binding ---------- */

/** Mengambil referensi elemen DOM yang dibutuhkan. */
function kumpulkanElemen() {
  el.formBarang = document.getElementById('form-barang');
  el.namaBarang = document.getElementById('nama-barang');
  el.hargaSatuan = document.getElementById('harga-satuan');
  el.qtyBarang = document.getElementById('qty-barang');

  el.formPromo = document.getElementById('form-promo');
  el.kodePromo = document.getElementById('kode-promo');
  el.promoInfo = document.getElementById('promo-info');

  el.cartBody = document.getElementById('cart-body');
  el.cartCount = document.getElementById('cart-count');
  el.totalBelanja = document.getElementById('total-belanja');
  el.nominalDiskon = document.getElementById('nominal-diskon');
  el.totalAkhir = document.getElementById('total-akhir');
  el.diskonLabel = document.getElementById('diskon-label');

  el.uangBayar = document.getElementById('uang-bayar');
  el.kembalian = document.getElementById('kembalian');
  el.changeBox = document.getElementById('change-box');

  el.btnSelesaikan = document.getElementById('btn-selesaikan');
  el.btnReset = document.getElementById('btn-reset');
  el.btnHapusSemua = document.getElementById('btn-hapus-semua');
  el.btnHapusRiwayat = document.getElementById('btn-hapus-riwayat');

  el.historyBody = document.getElementById('history-body');
  el.historyEmpty = document.getElementById('history-empty');
  el.toast = document.getElementById('toast');
}

/** Memasang seluruh event listener. */
function pasangEvent() {
  // Form barang
  el.formBarang.addEventListener('submit', tanganiSubmitBarang);

  // Hapus pesan error saat pengguna mulai memperbaiki input
  el.namaBarang.addEventListener('input', function () {
    if (el.namaBarang.value.trim().length >= 3) terapkanError('nama', '');
  });
  el.hargaSatuan.addEventListener('input', function () {
    if (parseAngka(el.hargaSatuan.value) >= KONFIG.HARGA_MINIMUM) terapkanError('harga', '');
  });
  el.qtyBarang.addEventListener('input', function () {
    if (parseQty(el.qtyBarang.value) >= KONFIG.QTY_MINIMUM) terapkanError('qty', '');
  });

  // Hapus item (event delegation pada tabel keranjang)
  el.cartBody.addEventListener('click', function (event) {
    const tombol = event.target.closest('[data-hapus]');
    if (!tombol) return;
    hapusItem(tombol.getAttribute('data-hapus'));
  });

  // Promo
  el.formPromo.addEventListener('submit', terapkanPromo);

  // Uang bayar & kembalian
  el.uangBayar.addEventListener('input', renderKembalian);

  document.querySelectorAll('.chip[data-nominal]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      isiNominalCepat(chip.getAttribute('data-nominal'));
    });
  });

  // Aksi transaksi
  el.btnSelesaikan.addEventListener('click', selesaikanTransaksi);
  el.btnReset.addEventListener('click', resetTransaksi);
  el.btnHapusSemua.addEventListener('click', resetTransaksi);
  el.btnHapusRiwayat.addEventListener('click', hapusRiwayat);

  // Sinkronisasi antar tab: muat ulang state bila localStorage berubah di tab lain
  window.addEventListener('storage', function (event) {
    if (!event.key || event.key.indexOf('minipos:') !== 0) return;
    muatState();
    renderSemua();
    tampilkanToast('Data keranjang diperbarui dari tab lain.', 'info');
  });
}

/** Titik masuk aplikasi. */
function inisialisasi() {
  kumpulkanElemen();
  muatState();
  pasangEvent();
  renderSemua();
  el.namaBarang.focus();
}

document.addEventListener('DOMContentLoaded', inisialisasi);
