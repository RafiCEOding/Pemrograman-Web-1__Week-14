// js/jquery-legacy.js - demonstrasi pendekatan jQuery legacy (bukan pola default)
$(function () {
  console.log("jQuery legacy aktif: versi " + $.fn.jquery);

  const $grid = $("#grid-produk");
  const $status = $("#status-galeri");
  const $statik = $("#daftar-statik");
  const $pilihan = $("#nama-terpilih");

  const KELAS_ALERT = {
    loading: "alert-info",
    empty: "alert-secondary",
    success: "alert-success",
    error: "alert-danger",
  };

  // Padanan: addEventListener("..." ) -> .on("...")
  $grid.on("click", ".kartu__detail", function () {
    $grid.find(".kartu").removeClass("kartu--aktif"); // classList.remove
    $(this).closest(".kartu").addClass("kartu--aktif"); // classList.add
    const nama = $(this).closest(".kartu").find(".kartu__judul").text(); // textContent
    $pilihan.text("Produk dipilih: " + nama); // textContent =
  });

  function aturStatus(pesan, state) {
    $status
      .removeClass("alert-info alert-secondary alert-success alert-danger")
      .addClass("alert " + (KELAS_ALERT[state] || "alert-info"))
      .attr("data-state", state)
      .text(pesan); // .text() -> textContent
  }

  function render(data) {
    $grid.empty(); // .empty() -> replaceChildren()

    if (!data.length) {
      $statik.removeClass("d-none");
      aturStatus("Belum ada produk untuk ditampilkan.", "empty");
      return;
    }

    $statik.addClass("d-none");

    $.each(data, function (index, produk) {
      const $col = $("<div>").addClass("col");
      const $kartu = $("<article>")
        .addClass("card h-100 kartu")
        .attr("data-id", produk.id);

      const $gambar = $("<img>")
        .addClass("card-img-top kartu__gambar")
        .attr("src", produk.gambar)
        .attr("alt", "Foto produk " + produk.nama)
        .attr("width", 320)
        .attr("height", 200);

      const $body = $("<div>").addClass("card-body d-flex flex-column");
      $("<h3>").addClass("h6 card-title kartu__judul").text(produk.nama).appendTo($body);
      $("<p>")
        .addClass("mb-1")
        .append(
          $("<span>")
            .addClass("badge text-bg-secondary kartu__kategori")
            .text(produk.kategori)
        )
        .appendTo($body);
      $("<p>")
        .addClass("fw-bold kartu__harga mt-auto mb-2")
        .text("Rp" + produk.harga.toLocaleString("id-ID"))
        .appendTo($body);
      $("<button>")
        .attr("type", "button")
        .addClass("btn btn-sm btn-outline-primary kartu__detail")
        .text("Lihat detail")
        .appendTo($body);

      $kartu.append($gambar, $body);
      $col.append($kartu);
      $grid.append($col);
    });

    aturStatus(data.length + " produk berhasil dimuat.", "success");
  }

  function muat(url) {
    aturStatus("Memuat produk...", "loading");
    $grid.empty();
    $statik.removeClass("d-none");

    // Padanan: fetch + await -> $.getJSON(...).done(...).fail(...)
    $.getJSON(url)
      .done(function (data) {
        render(Array.isArray(data) ? data : []);
      })
      .fail(function (xhr, status, galat) {
        $grid.empty();
        $statik.removeClass("d-none");
        const pesan = xhr.status ? "HTTP " + xhr.status : galat;
        aturStatus("Gagal memuat data: " + pesan + ". Periksa koneksi lalu coba lagi.", "error");
      });
  }

  $("#btn-muat").on("click", function () {
    muat("data/produk.json");
  });
  $("#btn-kosong").on("click", function () {
    muat("data/produk-kosong.json");
  });
  $("#btn-error").on("click", function () {
    muat("data/tidak-ada.json");
  });

  muat("data/produk.json");
});
