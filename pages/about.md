---
layout: page
title: "Tentang Kami"
eyebrow: "Profil Organisasi"
subtitle: "Mengenal visi, misi, nilai dasar, rekam jejak perjalanan, serta informasi kontak dan lokasi kantor sekretariat Nusantara Karya Mandiri."
permalink: /about/
---

<div class="grid-2" style="margin-bottom:2.5rem;">
  <div class="card">
    <span class="badge badge-primary" style="margin-bottom:0.75rem;">Visi Kami</span>
    <h2>Visi Organisasi</h2>
    <p>
      Menjadi lembaga penggerak tata kelola organisasi terbuka dan pemberdayaan komunitas berbasis teknologi yang terpercaya, mandiri, dan berdampak berkelanjutan di seluruh Indonesia pada tahun 2030.
    </p>
  </div>

  <div class="card">
    <span class="badge badge-success" style="margin-bottom:0.75rem;">Misi Kami</span>
    <h2>Misi Organisasi</h2>
    <ul style="padding-left:1.2rem;margin-bottom:0;">
      <li>Mendorong standar transparansi keuangan dan pelaporan publik yang mudah diaudit.</li>
      <li>Memperkuat kapasitas komunitas lokal melalui literasi digital dan manajemen keuangan mikro.</li>
      <li>Menyelenggarakan riset terapan serta forum kolaborasi lintas sektor yang inklusif.</li>
      <li>Mengembangkan ekosistem teknologi terbuka untuk mendukung efisiensi operasional lembaga mitra.</li>
    </ul>
  </div>
</div>

<!-- Nilai-Nilai Organisasi -->
<section style="margin-bottom:3rem;">
  <div class="section-header">
    <div>
      <h2>Nilai-Nilai Inti Organisasi</h2>
      <p>Empat prinsip kerja yang menjadi landasan setiap keputusan dan program kami.</p>
    </div>
  </div>

  <div class="grid-4">
    <div class="card">
      <h3>1. Transparansi</h3>
      <p class="text-muted" style="margin:0;">Setiap alokasi dana, proses pengambilan keputusan, dan capaian program disajikan terbuka kepada publik.</p>
    </div>
    <div class="card">
      <h3>2. Akuntabilitas</h3>
      <p class="text-muted" style="margin:0;">Bertanggung jawab penuh atas setiap amanah mitra dan penerima manfaat melalui audit berkala.</p>
    </div>
    <div class="card">
      <h3>3. Kolaborasi</h3>
      <p class="text-muted" style="margin:0;">Membangun kemitraan setara bersama komunitas, akademisi, dan pemangku kepentingan daerah.</p>
    </div>
    <div class="card">
      <h3>4. Inovasi</h3>
      <p class="text-muted" style="margin:0;">Mengadopsi teknologi digital yang tepat guna, aman, dan mudah diakses hingga ke pelosok.</p>
    </div>
  </div>
</section>

<!-- Sejarah Singkat -->
<section style="margin-bottom:3rem;">
  <div class="card">
    <h2 style="margin-bottom:1.25rem;">Sejarah Singkat Perjalanan</h2>
    <div class="timeline-list">
      <div class="timeline-item">
        <span class="timeline-year">2018 — Pendirian</span>
        <h4>Lahirnya Inisiatif Nusantara Karya Mandiri</h4>
        <p>Didirikan di Jakarta oleh tim akademisi, akuntan publik, dan pegiat komunitas untuk membantu organisasi lokal menyusun tata kelola keuangan yang tertib.</p>
      </div>
      <div class="timeline-item">
        <span class="timeline-year">2021 — Ekspansi Regional</span>
        <h4>Peluncuran Program Pemberdayaan di 10 Provinsi</h4>
        <p>Memperluas jangkauan pendampingan UMKM komunitas dan menerbitkan standar terbuka pelaporan dampak program.</p>
      </div>
      <div class="timeline-item">
        <span class="timeline-year">2024 — Transformasi Digital</span>
        <h4>Sistem Pencatatan &amp; Dashboard Keuangan Terpadu</h4>
        <p>Meluncurkan portal digital keterbukaan informasi yang memungkinkan pemantauan arus kas dan status laporan secara mandiri.</p>
      </div>
      <div class="timeline-item">
        <span class="timeline-year">2026 — Konsolidasi Nasional</span>
        <h4>Jangkauan 18 Provinsi &amp; Simposium Nasional</h4>
        <p>Mengelola program hibah kolaborasi nasional dan melayani lebih dari 120 komunitas mitra dengan opini audit Wajar Tanpa Pengecualian.</p>
      </div>
    </div>
  </div>
</section>

<!-- Informasi Kontak & Lokasi Google Maps -->
<section id="kontak">
  <div class="grid-2">
    <div class="card">
      <h2>Informasi Kontak Lengkap</h2>
      <p class="text-muted">Hubungi sekretariat kami untuk korespondensi resmi, kemitraan, maupun pengajuan proposal program.</p>
      <ul style="list-style:none;padding:0;margin:1.25rem 0 0;display:flex;flex-direction:column;gap:0.85rem;">
        <li>
          <strong>Alamat Kantor Pusat:</strong><br>
          {{ site.organization.address }}
        </li>
        <li>
          <strong>Email Resmi:</strong><br>
          <a href="mailto:{{ site.organization.email }}">{{ site.organization.email }}</a>
        </li>
        <li>
          <strong>Telepon Sekretariat:</strong><br>
          <a href="tel:{{ site.organization.phone | remove: ' ' }}">{{ site.organization.phone }}</a>
        </li>
        <li>
          <strong>Hotline WhatsApp Mitra:</strong><br>
          <span>{{ site.organization.whatsapp }}</span>
        </li>
        <li>
          <strong>Jam Layanan Operasional:</strong><br>
          <span>{{ site.organization.hours }}</span>
        </li>
      </ul>
    </div>

    <div class="card">
      <h2>Lokasi Kantor Pusat</h2>
      <p class="text-muted" style="margin-bottom:1rem;">Kawasan Senayan, Kebayoran Baru, Jakarta Selatan.</p>
      <div class="map-embed-wrap">
        <iframe
          title="Peta Lokasi Kantor {{ site.organization.name }}"
          src="https://www.google.com/maps?q=Jl.+Jenderal+Sudirman+Kav.+52-53,+Jakarta+Selatan&output=embed"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen>
        </iframe>
      </div>
    </div>
  </div>
</section>
