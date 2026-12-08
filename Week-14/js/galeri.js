// js/galeri.js - data, statistik, pencarian, pengurutan, filter, dan empat state
import { ambilJSON } from "./api.js";
import { kartuProduk } from "./ui.js";
import { formatRupiah } from "./utils.js";

const grid = document.querySelector("#grid-produk");
const statusBox = document.querySelector("#status-galeri");
const namaTerpilih = document.querySelector("#nama-terpilih");
const daftarStatik = document.querySelector("#daftar-statik");

const statTotal = document.querySelector("#stat-total");
const statKategori = document.querySelector("#stat-kategori");
const statRata = document.querySelector("#stat-rata");
const statTermahal = document.querySelector("#stat-termahal");

// Kelas alert Bootstrap dipadukan dengan penanda status kustom.
const KELAS_STATUS = {
  loading: "status alert alert-info",
  empty: "status alert alert-secondary",
  success: "status alert alert-success",
  error: "status alert alert-danger",
};

let daftarProduk = [];
let kategoriAktif = "semua";
let kataKunci = "";
let urutan = "default";
let onPilihProduk = tampilkanProdukTerpilih;

function tampilkanProdukTerpilih({ nama }) {
  namaTerpilih.textContent = `Produk dipilih: ${nama}`;
}

/** Menetapkan handler saat pengguna memilih produk (dipakai offcanvas detail). */
export function setPilihHandler(handler) {
  if (typeof handler === "function") onPilihProduk = handler;
}

function aturStatus(pesan, state, onCobaLagi) {
  statusBox.className = KELAS_STATUS[state] ?? "status alert alert-info";
  statusBox.textContent = pesan;
  statusBox.dataset.state = state;

  if (state === "error" && typeof onCobaLagi === "function") {
    const tombolCobaLagi = document.createElement("button");
    tombolCobaLagi.type = "button";
    tombolCobaLagi.id = "btn-coba-lagi";
    tombolCobaLagi.className = "btn btn-sm btn-danger ms-2 btn-retry";
    tombolCobaLagi.textContent = "Coba lagi";
    tombolCobaLagi.addEventListener("click", onCobaLagi);
    statusBox.append(" ", tombolCobaLagi);
  }
}

function tampilkanDaftarStatik() {
  daftarStatik?.classList.remove("d-none");
}

function sembunyikanDaftarStatik() {
  daftarStatik?.classList.add("d-none");
}

function perbaruiStatistik(data) {
  const total = data.length;
  const kategori = new Set(data.map(({ kategori: nilai }) => nilai)).size;
  const jumlahHarga = data.reduce((jumlah, { harga }) => jumlah + Number(harga || 0), 0);
  const rataRata = total > 0 ? Math.round(jumlahHarga / total) : 0;
  const termahal = data.reduce(
    (tertinggi, produk) =>
      Number(produk.harga) > Number(tertinggi.harga) ? produk : tertinggi,
    { nama: "-", harga: 0 }
  );

  if (statTotal) statTotal.textContent = String(total);
  if (statKategori) statKategori.textContent = String(kategori);
  if (statRata) statRata.textContent = formatRupiah(rataRata);
  if (statTermahal) statTermahal.textContent = termahal.nama;
}

function saringProduk() {
  let hasil = [...daftarProduk];

  if (kategoriAktif !== "semua") {
    hasil = hasil.filter(({ kategori }) => kategori === kategoriAktif);
  }

  if (kataKunci) {
    hasil = hasil.filter(({ nama, kategori }) =>
      `${nama} ${kategori}`.toLowerCase().includes(kataKunci)
    );
  }

  if (urutan === "termurah") {
    hasil.sort((a, b) => a.harga - b.harga);
  } else if (urutan === "termahal") {
    hasil.sort((a, b) => b.harga - a.harga);
  } else if (urutan === "nama") {
    hasil.sort((a, b) => a.nama.localeCompare(b.nama, "id"));
  }

  return hasil;
}

function renderGaleri() {
  if (daftarProduk.length === 0) {
    grid.replaceChildren();
    aturStatus("Belum ada produk untuk ditampilkan.", "empty");
    tampilkanDaftarStatik();
    return;
  }

  const hasil = saringProduk();

  if (hasil.length === 0) {
    grid.replaceChildren();
    aturStatus("Tidak ada produk yang cocok dengan pencarian atau filter.", "empty");
    return;
  }

  const daftarKartu = hasil.map((item) => kartuProduk(item, onPilihProduk));
  grid.replaceChildren(...daftarKartu);

  const bagian = [];
  if (kategoriAktif !== "semua") bagian.push(`kategori ${kategoriAktif}`);
  if (kataKunci) bagian.push(`pencarian "${kataKunci}"`);
  const info = bagian.length > 0 ? ` (${bagian.join(", ")})` : "";
  aturStatus(`${hasil.length} produk berhasil dimuat${info}.`, "success");
}

function siapDirender() {
  return statusBox.dataset.state === "success" || statusBox.dataset.state === "empty";
}

/** Mengubah filter kategori aktif dan merender ulang kartu yang cocok. */
export function aturFilterKategori(kategori = "semua") {
  kategoriAktif = kategori;
  if (siapDirender()) renderGaleri();
}

/** Mengubah kata kunci pencarian dan merender ulang kartu yang cocok. */
export function aturPencarian(teks = "") {
  kataKunci = String(teks).trim().toLowerCase();
  if (siapDirender()) renderGaleri();
}

/** Mengubah urutan tampilan produk. */
export function aturUrutan(nilai = "default") {
  urutan = nilai;
  if (siapDirender()) renderGaleri();
}

/** Mengembalikan seluruh state filter ke nilai awal tanpa memuat ulang data. */
export function resetFilter() {
  kategoriAktif = "semua";
  kataKunci = "";
  urutan = "default";
}

/** Memuat data JSON produk dan memperbarui keempat state antarmuka galeri. */
export async function muatGaleri(url = "data/produk.json") {
  aturStatus("Memuat produk...", "loading");
  statusBox.setAttribute("aria-busy", "true");
  grid.replaceChildren();
  tampilkanDaftarStatik();

  try {
    const data = await ambilJSON(url);
    daftarProduk = Array.isArray(data) ? data : [];
    perbaruiStatistik(daftarProduk);

    if (daftarProduk.length === 0) {
      aturStatus("Belum ada produk untuk ditampilkan.", "empty");
      tampilkanDaftarStatik();
      return;
    }

    // Data dinamis siap: sembunyikan daftar statik (progressive enhancement).
    sembunyikanDaftarStatik();
    renderGaleri();
  } catch (galat) {
    daftarProduk = [];
    perbaruiStatistik([]);
    tampilkanDaftarStatik();
    aturStatus(
      `Gagal memuat data: ${galat.message}. Periksa koneksi lalu coba lagi.`,
      "error",
      () => muatGaleri()
    );
  } finally {
    statusBox.setAttribute("aria-busy", "false");
  }
}
