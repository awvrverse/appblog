# Nusantara Karya Mandiri — Portal GitHub Pages (Jekyll)

Website organisasi profesional berbasis **Jekyll** dan **GitHub Pages** dengan desain modern, responsif, dukungan *dark mode*, grafik interaktif Chart.js, sistem modal aksesibel, dan penyimpanan lokal (*LocalStorage*) untuk pencatatan laporan.

## Struktur Proyek

```text
├── _config.yml
├── Gemfile
├── _layouts/
│   ├── default.html
│   ├── home.html
│   ├── page.html
│   └── post.html
├── _includes/
│   ├── breadcrumb.html
│   ├── charts.html
│   ├── footer.html
│   ├── header.html
│   ├── modal.html
│   └── navbar.html
├── _data/
│   ├── announcements.json
│   ├── finances.json
│   ├── organization.json
│   └── reports.json
├── _posts/
├── assets/
│   ├── css/style.scss
│   ├── images/
│   └── js/
│       ├── charts.js
│       ├── main.js
│       └── modals.js
└── pages/
    ├── index.md
    ├── about.md
    ├── announcements.md
    ├── blog.md
    ├── structure.md
    ├── reports.md
    └── finances.md
```

## Menjalankan Secara Lokal

1. Pastikan Ruby dan Bundler terpasang:
   ```bash
   bundle install
   ```
2. Jalankan server pengembangan Jekyll:
   ```bash
   bundle exec jekyll serve --livereload
   ```
3. Buka `http://localhost:4000` di browser.

## Deployment ke GitHub Pages

1. Sesuaikan `url` dan `baseurl` pada `_config.yml` (gunakan `baseurl: "/nama-repo"` jika menggunakan Project Pages).
2. Push repositori ke GitHub pada branch `main`.
3. Buka **Settings > Pages**, pilih sumber **Deploy from a branch** (`main` / `/root`).
