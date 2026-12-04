// Navbar dan footer dipakai semua halaman. Ubah menu / isi footer cukup di file ini.
// Di halaman: <site-nav active="tentang.html"></site-nav> dan <site-footer></site-footer>
const MENU = [
  ["Beranda.html", "Beranda"],
  ["tentang.html", "Tentang Kami"],
  ["produk.html", "Produk"],
  ["layanan.html", "Layanan"],
  ["informasi.html", "Informasi"],
  ["hubungi.html", "Hubungi Kami"]
];

const GELOMBANG = '<svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0 30Q180 0 360 30T720 30T1080 30T1440 30V60H0Z"/></svg>';

// ganti tag <site-...> dengan HTML aslinya, jadi struktur halaman sama seperti ditulis manual
function pasang(tag, render) {
  customElements.define(tag, class extends HTMLElement {
    connectedCallback() {
      const tpl = document.createElement("template");
      tpl.innerHTML = render(this);
      this.replaceWith(tpl.content);
    }
  });
}

// NAVBAR PILL. navbar-expand-lg = menu berjajar di layar >= 992px, di bawahnya jadi tombol menu. fixed-top = melayang di atas halaman. Bentuk kapsulnya diatur di style.css (.tema .pill-nav).
pasang("site-nav", (el) => `
  <nav class="navbar navbar-expand-lg pill-nav fixed-top" aria-label="Menu utama">
    <div class="container pill">
      <a class="navbar-brand d-flex flex-column lh-1" href="Beranda.html">
        <strong class="brand-name">TEFA UHT</strong>
        <small class="brand-sub">Unit Produksi Susu · Polije</small>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Buka menu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="menu">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
          ${MENU.map(([href, nama]) => {
            const aktif = href === el.getAttribute("active");
            return `<li class="nav-item"><a class="nav-link${aktif ? " active" : ""}"${aktif ? ' aria-current="page"' : ""} href="${href}">${nama}</a></li>`;
          }).join("\n          ")}
        </ul>
      </div>
    </div>
  </nav>`);

// FOOTER. GRID: row g-4 = baris dengan jarak antar kolom. col-lg-5 / col-6 col-lg-4 / col-6 col-lg-3 = di layar besar ketiganya sejajar (5+4+3 = 12), di HP kolom pertama penuh dan dua lainnya berdampingan.
pasang("site-footer", () => `
  <div class="wave wave-footer" aria-hidden="true">${GELOMBANG}${GELOMBANG}</div>
  <footer class="footer text-white-50 pt-5">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-5">
          <h4 class="h5 fw-bold text-white">TEFA UHT</h4>
          <p class="small">Teaching Factory UHT Produksi Susu Politeknik Negeri Jember. Ruang belajar, produksi, dan kolaborasi pengolahan susu.</p>
          <p class="small mb-0">Tempat mahasiswa belajar langsung dari proses produksi susu UHT. Terbuka untuk magang dan kerja sama industri.</p>
        </div>
        <div class="col-6 col-lg-4">
          <h5 class="small fw-bold text-white">Jelajahi</h5>
          <ul class="list-unstyled d-flex flex-column row-gap-1 small mb-0">
            ${MENU.map(([href, nama]) => `<li><a href="${href}">${nama}</a></li>`).join("\n            ")}
          </ul>
        </div>
        <div class="col-6 col-lg-3">
          <h5 class="small fw-bold text-white">Mari terhubung</h5>
          <p class="small mb-0">Telepon : 0812 3456 7890<br>Email : tefa-uht@gmail.com</p>
          <p class="small mb-0 mt-3">Alamat : Gedung Teknologi Pertanian, Politeknik Negeri Jember, Lingkungan Panji, Tegalgede, Sumbersari, Kab. Jember</p>
        </div>
      </div>
      <hr class="border-light opacity-25 mt-4">
      <p class="small pb-4 mb-0">© ${new Date().getFullYear()} TEFA UHT · Politeknik Negeri Jember. Purwarupa website institusional. Detail produk, layanan, dan kontak bertanda contoh perlu diverifikasi sebelum digunakan.</p>
    </div>
  </footer>`);
