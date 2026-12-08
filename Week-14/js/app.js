// js/app.js - titik masuk (entry point) dan penghubung seluruh modul
import {
  muatGaleri,
  aturFilterKategori,
  aturPencarian,
  aturUrutan,
  resetFilter,
  setPilihHandler,
} from "./galeri.js";
import { bukaDetail } from "./detail.js";

const tombolMuat = document.querySelector("#btn-muat");
const tombolKosong = document.querySelector("#btn-kosong");
const tombolError = document.querySelector("#btn-error");
const tombolFilter = document.querySelectorAll(".filter-btn");
const inputCari = document.querySelector("#cari-produk");
const inputUrut = document.querySelector("#urutkan-produk");

// Detail produk dibuka di offcanvas Bootstrap saat kartu dipilih.
setPilihHandler(bukaDetail);

function perbaruiTombolFilter(kategoriAktif) {
  tombolFilter.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.kategori === kategoriAktif));
  });
}

// Satu listener per kontrol, dipasang sekali saat inisialisasi.
tombolMuat.addEventListener("click", () => {
  perbaruiTombolFilter("semua");
  resetFilter();
  if (inputCari) inputCari.value = "";
  if (inputUrut) inputUrut.value = "default";
  muatGaleri();
});

tombolKosong.addEventListener("click", () => muatGaleri("data/produk-kosong.json"));
tombolError.addEventListener("click", () => muatGaleri("data/tidak-ada.json"));

tombolFilter.forEach((btn) => {
  btn.addEventListener("click", () => {
    const kategori = btn.dataset.kategori ?? "semua";
    perbaruiTombolFilter(kategori);
    aturFilterKategori(kategori);
  });
});

inputCari?.addEventListener("input", (event) => aturPencarian(event.target.value));
inputUrut?.addEventListener("change", (event) => aturUrutan(event.target.value));

// Muat data saat halaman pertama kali dibuka.
muatGaleri();
