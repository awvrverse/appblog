---
layout: home
title: "Beranda"
permalink: /
---
<section class="hero-section">
  <div class="container">
    <div class="hero-grid">
      <div>
        <span class="hero-kicker">
          <img src="{{ '/assets/images/logo.svg' | relative_url }}" alt="" width="20" height="20">
          Portal Resmi {{ site.organization.name }}
        </span>
        <h1 class="hero-title">Membangun Tata Kelola Organisasi yang Modern, Transparan, dan Berdampak</h1>
        <p class="hero-desc">
          {{ site.organization.name }} ({{ site.organization.short_name }}) adalah organisasi nirlaba profesional yang berfokus pada pemberdayaan masyarakat, riset tata kelola terbuka, dan literasi keuangan sejak {{ site.organization.founded }}.
        </p>
        <div class="hero-actions">
          <a href="{{ '/finances/' | relative_url }}" class="btn btn-primary btn-lg">Lihat Laporan Keuangan</a>
          <a href="{{ '/announcements/' | relative_url }}" class="btn btn-outline btn-lg">Pengumuman Terbaru</a>
        </div>
      </div>

      <div class="hero-visual">
        <img src="{{ '/assets/images/hero-illustration.svg' | relative_url }}" alt="Ilustrasi Portal Data dan Transparansi {{ site.organization.short_name }}" loading="eager">
      </div>
    </div>
  </div>
</section>

<!-- Statistik / Overview Singkat -->
<section class="section" aria-label="Ringkasan Statistik Organisasi">
  <div class="container">
    {% assign total_in = 0 %}
    {% assign total_out = 0 %}
    {% for tx in site.data.finances.transactions %}
      {% if tx.type == 'pemasukan' %}
        {% assign total_in = total_in | plus: tx.amount %}
      {% else %}
        {% assign total_out = total_out | plus: tx.amount %}
      {% endif %}
    {% endfor %}
    <div class="grid-4">
      <div class="card stat-card">
        <span class="stat-label">Tahun Berdiri</span>
        <span class="stat-value">{{ site.organization.founded }}</span>
        <span class="stat-note">8+ tahun melayani 18 provinsi</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Pengumuman Aktif</span>
        <span class="stat-value">{{ site.data.announcements.size }}</span>
        <span class="stat-note">Pembaruan resmi organisasi</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Laporan Tercatat</span>
        <span class="stat-value">{{ site.data.reports.size }}</span>
        <span class="stat-note">Terpantau dengan audit trail</span>
      </div>
      <div class="card stat-card">
        <span class="stat-label">Transaksi Terverifikasi</span>
        <span class="stat-value">{{ site.data.finances.transactions.size }}</span>
        <span class="stat-note">Tahun anggaran {{ site.data.finances.fiscal_year }}</span>
      </div>
    </div>
  </div>
</section>

<!-- Quick Links ke Halaman Penting -->
<section class="section section-alt" aria-label="Akses Cepat Layanan">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>Akses Cepat Portal</h2>
        <p>Navigasi langsung menuju seluruh layanan informasi, pelaporan, dan transparansi publik.</p>
      </div>
    </div>

    <div class="grid-3">
      <a href="{{ '/about/' | relative_url }}" class="card card-interactive quick-link-card">
        <div>
          <div class="ql-icon" aria-hidden="true">&#8505;</div>
          <h3>Tentang Kami &amp; Kontak</h3>
          <p>Visi, misi, nilai inti organisasi, sejarah perjalanan, dan peta lokasi kantor pusat.</p>
        </div>
        <span class="ql-cta">Pelajari Profil &rarr;</span>
      </a>

      <a href="{{ '/announcements/' | relative_url }}" class="card card-interactive quick-link-card">
        <div>
          <div class="ql-icon" aria-hidden="true">&#128227;</div>
          <h3>Pengumuman Resmi</h3>
          <p>Informasi darurat, agenda rapat penting, serta pengumuman umum dengan filter kategori.</p>
        </div>
        <span class="ql-cta">Buka Pengumuman &rarr;</span>
      </a>

      <a href="{{ '/blog/' | relative_url }}" class="card card-interactive quick-link-card">
        <div>
          <div class="ql-icon" aria-hidden="true">&#128240;</div>
          <h3>Blog &amp; Publikasi</h3>
          <p>Artikel riset, dokumentasi program lapangan, dan panduan hibah untuk mitra komunitas.</p>
        </div>
        <span class="ql-cta">Baca Artikel &rarr;</span>
      </a>

      <a href="{{ '/structure/' | relative_url }}" class="card card-interactive quick-link-card">
        <div>
          <div class="ql-icon" aria-hidden="true">&#128101;</div>
          <h3>Struktur Organisasi</h3>
          <p>Diagram hierarki interaktif, tanggung jawab tiap divisi, dan kontak langsung pimpinan.</p>
        </div>
        <span class="ql-cta">Lihat Struktur &rarr;</span>
      </a>

      <a href="{{ '/reports/' | relative_url }}" class="card card-interactive quick-link-card">
        <div>
          <div class="ql-icon" aria-hidden="true">&#128203;</div>
          <h3>Pencatatan Laporan</h3>
          <p>Formulir pelaporan kegiatan &amp; insiden, pelacakan status, riwayat perubahan, dan ekspor.</p>
        </div>
        <span class="ql-cta">Kelola Laporan &rarr;</span>
      </a>

      <a href="{{ '/finances/' | relative_url }}" class="card card-interactive quick-link-card">
        <div>
          <div class="ql-icon" aria-hidden="true">&#128202;</div>
          <h3>Laporan Keuangan</h3>
          <p>Dashboard grafik interaktif arus kas, alokasi anggaran, rincian transaksi, dan unduhan PDF.</p>
        </div>
        <span class="ql-cta">Buka Dashboard &rarr;</span>
      </a>
    </div>
  </div>
</section>

<!-- Pengumuman Terbaru (4 Item) -->
<section class="section" aria-label="Pengumuman Terbaru">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>Pengumuman Terbaru</h2>
        <p>Pembaruan penting dan informasi terkini dari sekretariat organisasi.</p>
      </div>
      <a href="{{ '/announcements/' | relative_url }}" class="btn btn-outline">Semua Pengumuman &rarr;</a>
    </div>

    <div class="grid-2">
      {% for item in site.data.announcements limit:4 %}
      <article class="card card-interactive announcement-card" data-category="{{ item.category }}">
        <div>
          <div class="announcement-meta">
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <span class="badge {% if item.category == 'darurat' %}badge-danger{% elsif item.category == 'penting' %}badge-warning{% else %}badge-info{% endif %}">{{ item.category }}</span>
              {% if item.is_new %}<span class="badge badge-new">Baru</span>{% endif %}
            </div>
            <span class="announcement-date">{{ item.date }}</span>
          </div>
          <h3 class="announcement-title" style="margin-top:0.75rem;">{{ item.title }}</h3>
          <p class="announcement-summary">{{ item.summary }}</p>
        </div>
        <div class="announcement-footer">
          <span class="text-muted" style="font-size:0.82rem;">{{ item.author }}</span>
          <button type="button" class="btn btn-outline btn-sm" data-open-announcement="{{ item.id }}">Baca Detail</button>
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>

<!-- Publikasi Terbaru -->
<section class="section section-alt" aria-label="Artikel Terbaru">
  <div class="container">
    <div class="section-header">
      <div>
        <h2>Publikasi &amp; Artikel Pilihan</h2>
        <p>Wawasan terbaru mengenai tata kelola, program pemberdayaan, dan transparansi.</p>
      </div>
      <a href="{{ '/blog/' | relative_url }}" class="btn btn-outline">Jelajahi Blog &rarr;</a>
    </div>

    <div class="blog-grid">
      {% for post in site.posts limit:2 %}
      <article class="card card-interactive blog-card">
        {% if post.image %}
        <a href="{{ post.url | relative_url }}" class="blog-thumb">
          <img src="{{ post.image | relative_url }}" alt="{{ post.title | escape }}" loading="lazy">
        </a>
        {% endif %}
        <div class="blog-card-body">
          <div class="blog-meta">
            {% for cat in post.categories %}
            <span class="badge badge-primary">{{ cat }}</span>
            {% endfor %}
            <span>{{ post.date | date: "%d %b %Y" }}</span>
          </div>
          <h3 class="blog-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
          <p class="blog-excerpt">{{ post.excerpt | strip_html | truncate: 150 }}</p>
          <div class="blog-card-footer">
            <span class="text-muted">Oleh {{ post.author }}</span>
            <a href="{{ post.url | relative_url }}" class="btn btn-outline btn-sm">Read More &rarr;</a>
          </div>
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>

<script>
  window.NKM_ANNOUNCEMENTS = {{ site.data.announcements | jsonify }};
</script>
