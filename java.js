//DETAIL PRODUK (Modal Detail)
document.querySelectorAll(".btnDetail").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".card");

    //media (gambar atau video)
    const imgEl = card.querySelector("img.card-img-top");
    const videoEl = card.querySelector("video.card-img-top");

    let mediaHTML = "";
    if (imgEl) {
      mediaHTML = `<img src="${imgEl.src}" class="img-fluid rounded">`;
    } else if (videoEl) {
      mediaHTML = videoEl.outerHTML; // agar control video muncul
    }

    //Ambil data
    const judul = card.querySelector(".card-text")?.innerText ?? "";
    const harga = card.querySelector(".harga")?.innerText ?? "";
    const deskripsi =
      card.querySelector(".deskripsi")?.innerHTML ?? "Tidak ada deskripsi.";

    //Masukkan ke dalam modal
    document.querySelector(".modalTitle").innerText = judul;
    document.querySelector(".modalImage").innerHTML = mediaHTML;
    document.querySelector(".modalDeskripsi").innerHTML = deskripsi;
    document.querySelector(".modalHarga").innerText = harga;

    //Tampilkan modal detail
    const modalEl = document.getElementById("exampleModal");
    const bsModal = new bootstrap.Modal(modalEl);
    bsModal.show();
  });
});

//TOMBOL BELI LANGSUNG (CARD)
document.querySelectorAll(".btnBeli").forEach((btn) => {
  btn.addEventListener("click", () => {
    const payModalEl = document.getElementById("paymentModal");
    const bsPay = new bootstrap.Modal(payModalEl);
    bsPay.show();
  });
});

//TOMBOL BELI DI DALAM MODAL DETAIL
document.querySelector(".btnBuyNow")?.addEventListener("click", () => {
  const payModalEl = document.getElementById("paymentModal");
  const bsPay = new bootstrap.Modal(payModalEl);
  bsPay.show();
});
