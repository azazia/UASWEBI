// =====================================================
// GerakSehat — script.js
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
  highlightWaktuAktif();
  setupScrollReveal();
  setupKalkulatorBMI();
  setupFormKontak();
});

/* -----------------------------------------------------
   1. Highlight blok "Waktu Gerak" sesuai jam saat ini
   ----------------------------------------------------- */
function highlightWaktuAktif() {
  const slots = document.querySelectorAll(".waktu-slot");
  if (slots.length === 0) return;

  const jamSekarang = new Date().getHours();

  // Rentang jam tiap slot, harus selaras dengan data-mulai/data-selesai di HTML
  slots.forEach(function (slot) {
    const mulai = parseInt(slot.dataset.mulai, 10);
    const selesai = parseInt(slot.dataset.selesai, 10);
    const aktif = jamSekarang >= mulai && jamSekarang < selesai;
    slot.classList.toggle("aktif", aktif);
  });
}

/* -----------------------------------------------------
   2. Scroll reveal sederhana untuk elemen .reveal
   ----------------------------------------------------- */
function setupScrollReveal() {
  const elemen = document.querySelectorAll(".reveal");
  if (elemen.length === 0) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elemen.forEach(function (el) { observer.observe(el); });
}

/* -----------------------------------------------------
   3. Kalkulator BMI (hanya jalan di kalkulator.html)
   ----------------------------------------------------- */
function setupKalkulatorBMI() {
  const form = document.getElementById("form-bmi");
  if (!form) return;

  const hasilWrap = document.getElementById("hasil-bmi-wrap");
  const hasilKosong = document.getElementById("hasil-kosong");
  const angkaEl = document.getElementById("bmi-angka");
  const kategoriEl = document.getElementById("bmi-kategori");
  const saranEl = document.getElementById("bmi-saran");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const tinggiCm = parseFloat(document.getElementById("tinggi").value);
    const beratKg = parseFloat(document.getElementById("berat").value);

    if (!tinggiCm || !beratKg || tinggiCm <= 0 || beratKg <= 0) {
      hasilWrap.classList.add("d-none");
      alert("Isi tinggi dan berat badan dengan angka yang valid ya.");
      return;
    }

    const tinggiM = tinggiCm / 100;
    const bmi = beratKg / (tinggiM * tinggiM);

    let kategori = "";
    let saran = "";

    if (bmi < 18.5) {
      kategori = "Kurus";
      saran = "Berat badan di bawah rentang umum. Pertimbangkan konsultasi ke tenaga kesehatan untuk saran yang sesuai kondisimu.";
    } else if (bmi < 25) {
      kategori = "Normal";
      saran = "Berat badan ada di rentang umum. Pertahankan dengan gerak rutin dan pola makan seimbang.";
    } else if (bmi < 30) {
      kategori = "Gemuk";
      saran = "Berat badan di atas rentang umum. Menambah aktivitas fisik ringan secara rutin bisa membantu.";
    } else {
      kategori = "Obesitas";
      saran = "Ada baiknya konsultasi dengan tenaga kesehatan untuk rencana yang aman dan sesuai kondisimu.";
    }

    angkaEl.textContent = bmi.toFixed(1);
    kategoriEl.textContent = kategori;
    saranEl.textContent = saran;
    hasilWrap.classList.remove("d-none");
    if (hasilKosong) hasilKosong.classList.add("d-none");
    hasilWrap.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* -----------------------------------------------------
   4. Validasi form kontak (hanya jalan di kontak.html)
   ----------------------------------------------------- */
function setupFormKontak() {
  const form = document.getElementById("form-kontak");
  if (!form) return;

  const pesanStatus = document.getElementById("status-kirim");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nama === "" || pesan === "") {
      pesanStatus.textContent = "Nama dan pesan wajib diisi.";
      pesanStatus.className = "mt-3 text-danger fw-semibold";
      return;
    }

    if (!emailRegex.test(email)) {
      pesanStatus.textContent = "Format email belum valid, coba cek lagi.";
      pesanStatus.className = "mt-3 text-danger fw-semibold";
      return;
    }

    // Catatan: ini situs statis tanpa backend, jadi submit disimulasikan di sisi browser.
    // Untuk pengiriman sungguhan, hubungkan form ini ke layanan seperti Formspree,
    // atau ke backend kamu sendiri.
    pesanStatus.textContent = "Pesan kamu berhasil dikirim (simulasi). Terima kasih, " + nama + "!";
    pesanStatus.className = "mt-3 text-success fw-semibold";
    form.reset();
  });
}
