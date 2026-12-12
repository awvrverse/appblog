---
layout: page
title: "Pengumuman Resmi"
eyebrow: "Pusat Informasi"
subtitle: "Daftar pengumuman resmi organisasi berdasarkan kategori Darurat, Penting, dan Umum. Klik 'Baca Detail' untuk melihat informasi lengkap pada jendela popup."
permalink: /announcements/
---

<div class="filter-toolbar" role="region" aria-label="Filter Pengumuman">
  <div class="filter-group" role="group" aria-label="Filter Kategori Pengumuman">
    <button type="button" class="chip-btn active" data-ann-cat="all">Semua</button>
    <button type="button" class="chip-btn" data-ann-cat="darurat">Darurat</button>
    <button type="button" class="chip-btn" data-ann-cat="penting">Penting</button>
    <button type="button" class="chip-btn" data-ann-cat="umum">Umum</button>
  </div>

  <div class="filter-group">
    <label for="annMonthFilter" class="sr-only">Filter Bulan</label>
    <input type="month" id="annMonthFilter" class="form-control" style="width:auto;" aria-label="Filter berdasarkan bulan">
    <label for="annSearchInput" class="sr-only">Cari pengumuman</label>
    <input type="search" id="annSearchInput" class="form-control" placeholder="Cari judul atau penerbit..." style="min-width:220px;">
  </div>
</div>

<p id="annResultCount" class="text-muted" style="margin-bottom:1rem;font-size:0.9rem;"></p>

<div id="announcementsList" class="grid-2" aria-live="polite">
  <!-- Dirender secara dinamis oleh assets/js/main.js -->
</div>

<script>
  window.NKM_ANNOUNCEMENTS = {{ site.data.announcements | jsonify }};
</script>
