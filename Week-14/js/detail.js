// js/detail.js - offcanvas detail produk + integrasi ke form kontak
import { formatRupiah } from "./utils.js";

const offcanvasEl = document.querySelector("#detail-produk");
const elemen = {
  gambar: document.querySelector("#detail-gambar"),
  nama: document.querySelector("#detail-nama"),
  kategori: document.querySelector("#detail-kategori .badge"),
  harga: document.querySelector("#detail-harga"),
  id: document.querySelector("#detail-id"),
};
const namaTerpilih = document.querySelector("#nama-terpilih");
const tombolTanya = document.querySelector("#detail-tanya");

let produkAktif = null;
let offcanvas = null;

function ambilOffcanvas() {
  if (!offcanvas && offcanvasEl && window.bootstrap) {
    offcanvas = window.bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
  }
  return offcanvas;
}

/** Mengisi offcanvas dengan data produk lalu menampilkannya. */
export function bukaDetail(produk) {
  produkAktif = produk;

  if (elemen.gambar) {
    elemen.gambar.src = produk.gambar;
    elemen.gambar.alt = `Foto produk ${produk.nama}`;
  }
  if (elemen.nama) elemen.nama.textContent = produk.nama;
  if (elemen.kategori) elemen.kategori.textContent = produk.kategori;
  if (elemen.harga) elemen.harga.textContent = formatRupiah(produk.harga);
  if (elemen.id) elemen.id.textContent = `ID produk: ${produk.id}`;
  if (namaTerpilih) namaTerpilih.textContent = `Produk dipilih: ${produk.nama}`;

  ambilOffcanvas()?.show();
}

// "Tanya produk ini" -> isi form kontak lalu gulir ke sana.
tombolTanya?.addEventListener("click", () => {
  if (!produkAktif) return;

  const kategori = document.querySelector("#kategori");
  const pesan = document.querySelector("#pesan");
  const opsiTersedia = Array.from(kategori?.options ?? []).some(
    (opsi) => opsi.value === produkAktif.kategori
  );

  if (kategori && opsiTersedia) kategori.value = produkAktif.kategori;
  if (pesan) {
    pesan.value = `Saya tertarik dengan produk ${produkAktif.nama} (${formatRupiah(
      produkAktif.harga
    )}). Apakah stok tersedia?`;
  }

  ambilOffcanvas()?.hide();
  document.querySelector("#kontak")?.scrollIntoView({ behavior: "smooth", block: "start" });
  pesan?.focus({ preventScroll: true });
});
