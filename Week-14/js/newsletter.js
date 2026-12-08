// js/newsletter.js - interaksi checkbox buletin
const langganan = document.querySelector("#langganan");
const statusNewsletter = document.querySelector("#status-newsletter");

langganan.addEventListener("change", () => {
  const aktif = langganan.checked;
  statusNewsletter.textContent = aktif
    ? "Terima kasih telah berlangganan buletin."
    : "Langganan buletin dibatalkan.";
  statusNewsletter.className = `status alert alert-${aktif ? "success" : "secondary"} mt-3`;
  statusNewsletter.dataset.state = aktif ? "success" : "empty";
  statusNewsletter.classList.remove("d-none");
});
