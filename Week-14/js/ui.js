// js/ui.js - komponen kartu produk berbasis <template> (DOM modern)
import { formatRupiah } from "./utils.js";

const template = document.querySelector("#template-produk");

/**
 * Mengisi klon template kartu Bootstrap dengan data satu produk.
 * Memakai textContent (bukan innerHTML) agar aman dari XSS.
 */
function isiKartu(kartu, produk, onPilih) {
  const { id, nama, kategori, harga, gambar } = produk;
  const gambarEl = kartu.querySelector(".kartu__gambar");

  gambarEl.src = gambar;
  gambarEl.alt = `Foto produk ${nama}`;
  kartu.querySelector(".kartu__judul").textContent = nama;
  kartu.querySelector(".kartu__kategori").textContent = kategori;
  kartu.querySelector(".kartu__harga").textContent = formatRupiah(harga);
  kartu.dataset.id = String(id);

  const pilih = () => {
    document
      .querySelectorAll(".kartu--aktif")
      .forEach((lain) => lain.classList.remove("kartu--aktif"));
    kartu.classList.add("kartu--aktif");
    if (typeof onPilih === "function") onPilih(produk);
  };

  gambarEl.addEventListener("click", pilih);
  kartu.querySelector(".kartu__detail").addEventListener("click", pilih);

  return kartu;
}

/** Membangun satu fragmen DOM berisi kolom + kartu produk. */
export function kartuProduk(produk, onPilih) {
  const fragmen = template.content.cloneNode(true);
  const kartu = fragmen.querySelector(".kartu");
  isiKartu(kartu, produk, onPilih);
  return fragmen;
}
