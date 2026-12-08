// js/utils.js - utilitas lintas modul (named export)

/** Memformat angka menjadi string mata uang Rupiah Indonesia. */
export function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

/** Menyusun kalimat ringkasan pesan dari objek data form kontak. */
export function formatPesan({ nama, kategori, pesan }) {
  return `Halo, saya ${nama} ingin menyampaikan pesan mengenai ${kategori}: ${pesan}`;
}

/** Membuat elemen DOM baru beserta class dan teks opsional. */
export function el(tag, className, teks = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (teks) node.textContent = teks;
  return node;
}
