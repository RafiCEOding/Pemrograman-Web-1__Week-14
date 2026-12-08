# Tugas Minggu 14 - Integrasi Bootstrap 5 & jQuery Legacy (Batik-Ku)

Implementasi tugas **Pemrograman Web I (INF2511) - Sub-CPMK10.1.1 (C4)** dengan tema UMKM **Batik-Ku** Kota Pekalongan. Proyek menyatukan modul ES6 minggu 13 ke satu halaman Bootstrap 5 bergaya dashboard: hero, kartu statistik dinamis, pencarian/pengurutan, panel detail **offcanvas**, form, buletin, dan demo **jQuery legacy**. Konten tetap terbaca tanpa JavaScript (*progressive enhancement*).

---

## Cara Menjalankan

ES Modules (`type="module"`) dan `fetch()` tidak berjalan pada protokol `file://`. Jalankan server HTTP lokal dari dalam folder `Week-14`:

```powershell
cd Week-14
python -m http.server 8014
```

Buka `http://localhost:8014` lalu pantau tab **Console** dan **Network** pada DevTools.

- Halaman utama (DOM modern): `http://localhost:8014/index.html`
- Demo jQuery legacy: `http://localhost:8014/jquery-legacy.html`

Seluruh aset (Bootstrap 5.3.3, jQuery 3.7.1, gambar) disimpan lokal di `vendor/` dan `img/`, sehingga aplikasi berjalan **offline**.

---

## Yang Membuat Week-14 Berbeda dari Minggu-13

| Aspek | Minggu-13 | Week-14 |
|-------|-----------|---------|
| Tampilan | CSS kustom penuh | **Bootstrap 5** + CSS identitas tipis di atasnya |
| Layout | `display: grid` manual | `container`, `row`, `col-*`, `g-*`, `d-flex` |
| Header | Header statis | **Sticky header** + badge teknologi |
| Profil | Panel sederhana | **Hero dashboard** dengan CTA dan banner |
| Statistik | Tidak ada | **4 kartu statistik dinamis** dari data JSON |
| Katalog | Filter kategori | Filter + **pencarian** + **pengurutan** + statistik |
| Kartu | `createElement` manual | **`<template>` + `cloneNode`** + `textContent` |
| Detail produk | Teks nama saja | **Offcanvas Bootstrap** + tombol "Tanya produk" |
| Form | Manual | Bootstrap `form-control`/`form-select`, terisi otomatis dari detail |
| Status | Alert kustom | **Alert Bootstrap** + `data-state` + `aria-busy` |
| Tanpa JS | Kosong | **`#daftar-statik`** tetap terbaca |
| jQuery | Tidak ada | **`jquery-legacy.html`** + tabel 6 operasi |

Logika ES6/modul/Fetch sengaja dipakai ulang karena memang prasyarat minggu 13; kebaruan Week-14 ada pada integrasi, komponen Bootstrap, progressive enhancement, dan pembanding legacy.

---

## Struktur Proyek

```text
Week-14/
├─ index.html              # halaman utama (hero, statistik, galeri, form, offcanvas)
├─ jquery-legacy.html      # demo versi jQuery legacy
├─ README.md
├─ css/
│  └─ style.css            # identitas Batik-Ku, dimuat SETELAH Bootstrap
├─ vendor/
│  ├─ bootstrap.min.css
│  ├─ bootstrap.bundle.min.js
│  └─ jquery-3.7.1.min.js
├─ js/
│  ├─ utils.js             # formatRupiah(), formatPesan(), el()
│  ├─ api.js               # ambilJSON() + cek respons.ok & content-type
│  ├─ ui.js                # render kartu dari <template> (DOM modern)
│  ├─ detail.js            # offcanvas detail + prefill form kontak
│  ├─ galeri.js            # data, statistik, cari/urut/filter, 4 state
│  ├─ app.js               # entry point, listener dipasang sekali
│  ├─ form.js              # validasi & submit form kontak
│  ├─ newsletter.js        # interaksi checkbox buletin
│  └─ jquery-legacy.js     # versi jQuery untuk halaman legacy
├─ data/
│  ├─ produk.json          # 6 produk Batik-Ku
│  └─ produk-kosong.json
├─ img/                    # banner + 6 SVG produk
└─ screenshot/             # bukti screenshot otomatis
```

---

## Pemetaan Persyaratan Tugas

| No | Persyaratan | Implementasi | Bukti |
|----|-------------|--------------|-------|
| 1 | Integrasi modul JS ke satu halaman Bootstrap 5 tanpa konflik | `app.js` mengimpor `galeri.js` & `detail.js`; listener dipasang sekali; satu `id` satu elemen; `ui.js` hanya mengganti isi `#grid-produk` | `js/app.js`, `js/galeri.js`, `js/ui.js`, `js/detail.js` |
| 2 | Minimal 3 utilities + 2 komponen Bootstrap | Utilities: `container`, `row`, `col-*`, `g-*`, `d-flex`, `flex-wrap`, `gap-2/3`, `my-3`, `ms-auto`, `mt-auto`, `h-100`, `text-truncate`, `d-none`, `sticky-top`, `visually-hidden-focusable`. Komponen: `card`, `button`, `badge`, `alert`, `collapse`, `offcanvas`, `list-group`, `table`, form controls | `index.html` |
| 3 | Konten dasar tetap terbaca saat JS dimatikan | Blok `#daftar-statik` berisi daftar 6 produk + harga langsung di HTML; disembunyikan hanya saat data dinamis sukses | `index.html`, `js/galeri.js` |
| 4 | Empat state dengan `data-state` + `aria-live` | `#status-galeri` memakai `role="status"`, `aria-live="polite"`, `aria-busy`, dan `data-state="loading\|empty\|success\|error"`; tombol **Coba lagi** saat error | `index.html`, `js/galeri.js` |
| 5 | Tabel perbandingan 6 operasi DOM modern vs jQuery | Tabel di bagian `#perbandingan` + tabel di README ini | `index.html`, README |

### Utilities & komponen yang dipakai

- **Utilities:** `container`, `row`, `col-*`, `g-3`, `d-flex`, `flex-wrap`, `gap-2/3`, `my-3`, `ms-auto`, `mt-auto`, `h-100`, `text-nowrap`, `text-truncate`, `text-secondary`, `d-none`, `sticky-top`, `visually-hidden-focusable`, `table-responsive`.
- **Komponen:** `card` (+`card-body`, `card-title`, `card-img-top`), `button` (`btn`, `btn-primary`, `btn-outline-*`, `btn-lg`, `btn-sm`), `badge` + `text-bg-*`, `alert` (`alert-info/secondary/success/danger`), `collapse`, **`offcanvas`**, `list-group`, `table`, `form-control`, `form-select`, `form-check`.

---

## Empat State Galeri

| State | Pemicu | Tampilan |
|-------|--------|----------|
| `loading` | Saat halaman dimuat / klik **Muat ulang** | Alert info "Memuat produk..." + `aria-busy="true"` |
| `success` | Data `data/produk.json` berhasil dimuat | 6 kartu produk, daftar statik disembunyikan |
| `empty` | Klik **Uji data kosong** atau pencarian tanpa hasil | Alert secondary + daftar statik tampil sebagai fallback |
| `error` | Klik **Uji error 404** | Alert danger + tombol **Coba lagi** |

---

## Fitur Interaktif Tambahan

- **Kartu statistik** menghitung total produk, jumlah kategori, rata-rata harga, dan produk termahal langsung dari JSON.
- **Pencarian** memfilter berdasarkan nama dan kategori (case-insensitive).
- **Pengurutan** berdasarkan harga termurah/termahal atau nama A-Z.
- **Offcanvas detail** menampilkan gambar, kategori, harga, dan ID produk.
- **Tanya produk** mengisi kategori + pesan pada form kontak lalu menggulir ke form.
- **Collapse** "Petunjuk integrasi" dan **offcanvas** membuktikan `bootstrap.bundle.min.js` termuat lokal.

---

## Progressive Enhancement

Konten produk ditulis dua kali dengan peran berbeda:

1. **HTML statik** (`#daftar-statik`) - konten dasar yang tetap terbaca bila JavaScript mati atau gagal dimuat.
2. **HTML dinamis** (`#grid-produk` + `<template>`) - pengayaan oleh Fetch API dan DOM modern.

Jika JavaScript mati, pengguna tetap melihat nama, kategori, dan harga seluruh produk. Jika data kosong/error, daftar statik kembali ditampilkan sebagai fallback.

---

## Tabel Perbandingan: DOM Modern vs jQuery Legacy

| Tugas | jQuery legacy | DOM modern |
|-------|---------------|------------|
| Inisialisasi | `$(function () { ... })` | `document.addEventListener("DOMContentLoaded", ...)` |
| Pilih banyak elemen | `$(".card")` | `document.querySelectorAll(".card")` |
| Tambah kelas | `$el.addClass("aktif")` | `el.classList.add("aktif")` |
| Hapus semua anak | `$el.empty()` | `el.replaceChildren()` |
| Ambil JSON | `$.getJSON(url, callback)` | `await (await fetch(url)).json()` |
| Tulis teks | `$el.text(teks)` | `el.textContent = teks` |

Demo nyata versi jQuery ada di `jquery-legacy.html` (`js/jquery-legacy.js`). jQuery hanya dibaca sebagai konteks pemeliharaan proyek lama, bukan pola default proyek baru.

---

## Lembar Observasi / Checklist Pengujian

| No | Langkah / State | Aksi | Hasil yang Diharapkan | Status |
|----|-----------------|------|-----------------------|--------|
| 1 | `success` | Buka halaman / klik **Muat ulang** | `data-state="success"`, 6 kartu tampil, daftar statik tersembunyi | [ ] |
| 2 | Statistik | Setelah data termuat | Total 6, kategori 2, rata-rata & termahal terisi | [ ] |
| 3 | Pencarian | Ketik `batik` pada **Cari produk** | Hanya produk yang cocok tampil | [ ] |
| 4 | Pengurutan | Pilih **Harga termurah** | Kartu terurut dari Rp65.000 | [ ] |
| 5 | Filter | Klik **Fashion & Pakaian** | 3 kartu, `aria-pressed="true"` berpindah | [ ] |
| 6 | `empty` | Klik **Uji data kosong** | `data-state="empty"`, daftar statik muncul | [ ] |
| 7 | `error` | Klik **Uji error 404** | `data-state="error"`, tombol **Coba lagi** | [ ] |
| 8 | Recovery | Klik **Coba lagi** | Kembali ke `success` dengan 6 kartu | [ ] |
| 9 | Detail | Klik **Lihat detail** | Offcanvas terbuka berisi data produk | [ ] |
| 10 | Integrasi | Klik **Tanya produk ini** | Form terisi, halaman menggulir ke kontak | [ ] |
| 11 | Tanpa JS | Matikan JavaScript lalu muat ulang | Daftar statik 6 produk tetap terbaca | [ ] |
| 12 | Bootstrap collapse | Klik **Petunjuk integrasi** | Panel collapse membuka | [ ] |
| 13 | Form | Submit kosong lalu valid | Alert danger, lalu success + form reset | [ ] |
| 14 | Buletin | Centang lalu batal | Alert success, lalu alert secondary | [ ] |
| 15 | Console | Seluruh pengujian | Tidak ada error runtime (kecuali 404 uji `data/tidak-ada.json`) | [ ] |
| 16 | Aksesibilitas | `Tab` + `Enter` pada tombol/field | Fokus terlihat, status diumumkan `aria-live` | [ ] |

---

## Bukti Screenshot

Semua bukti di bawah dihasilkan otomatis dari halaman yang berjalan di
`http://127.0.0.1:8014` memakai Chrome headless. Gambar tersimpan di folder
`screenshot/` sehingga langsung tampil saat README dibuka di repository.

### Tiga state wajib

**State sukses** - 6 kartu produk, statistik terisi, dan `data-state="success"`.

![State sukses: 6 kartu dan statistik](screenshot/success.png)

**State data kosong** - status kosong dan daftar statik tampil sebagai fallback.

![State data kosong dengan daftar statik](screenshot/empty.png)

**State error 404** - alert merah beserta tombol **Coba lagi**.

![State error 404 dengan tombol Coba lagi](screenshot/error.png)

### Bukti interaksi dan aksesibilitas

**Offcanvas detail produk** - menampilkan gambar, kategori, harga, dan ID produk.

![Offcanvas detail produk](screenshot/offcanvas.png)

**Integrasi form** - tombol **Tanya produk ini** mengisi kategori dan pesan otomatis.

![Form kontak terisi otomatis dari produk](screenshot/form-prefill.png)

**Pencarian dan pengurutan** - pencarian "batik" + urutan harga termurah.

![Hasil pencarian batik diurutkan harga termurah](screenshot/search-sort-filter.png)

**Progressive enhancement** - JavaScript dimatikan, daftar statik tetap terbaca.

![Daftar statik tetap terbaca tanpa JavaScript](screenshot/js-disabled.png)

**Tampilan responsif (375 px)**

<img src="screenshot/responsive-mobile.png" alt="Tampilan responsif pada lebar 375 piksel" width="300">

### Console jQuery legacy

Keluaran Console: `jQuery legacy aktif: versi 3.7.1`.

![Cuplikan Console jQuery legacy](screenshot/console-jquery.png)

**Halaman demo jQuery legacy**

![Halaman demo jQuery legacy](screenshot/jquery-legacy.png)

> Catatan: `console-jquery.png` adalah render dari keluaran Console asli yang
> ditangkap headless, bukan tangkapan jendela DevTools.

Sertakan juga tautan repository dan tabel perbandingan saat mengunggah ke LMS.

---

## Pemetaan Rubrik (100 poin)

| Aspek | Poin | Implementasi |
|-------|------|--------------|
| Integrasi tanpa konflik | 25 | Satu `id` per elemen, listener terpasang sekali di `app.js`, render hanya mengganti grid, detail lewat `detail.js` |
| Bootstrap selektif | 20 | Utilities dan komponen secukupnya, CSS identitas terpisah tanpa `!important` |
| Progressive enhancement | 20 | `#daftar-statik` tetap terbaca tanpa JS, fallback pada empty/error |
| Padanan jQuery legacy | 15 | `jquery-legacy.html` + `js/jquery-legacy.js` + tabel 6 operasi |
| Aksesibilitas & bukti | 20 | `role="status"`, `aria-live`, `aria-busy`, label form, fokus terlihat, checklist + screenshot |

Catatan penilaian: tidak ada `inline style` maupun `onclick` di HTML; seluruh interaksi memakai `addEventListener`/`.on()` di modul terpisah.
