---
layout: page
title: "Pencatatan Laporan"
eyebrow: "Administrasi & Pelaporan"
subtitle: "Catat laporan operasional, keuangan, kegiatan, audit, maupun insiden. Dilengkapi pelacakan status (pending, proses, selesai), riwayat perubahan, serta ekspor ke PDF dan Excel/CSV."
permalink: /reports/
---

<div id="reportsApp">
  <!-- Ringkasan Status Laporan -->
  <div class="grid-4" style="margin-bottom:2rem;">
    <div class="card stat-card">
      <span class="stat-label">Total Laporan</span>
      <span class="stat-value" id="repTotalCount">0</span>
      <span class="stat-note">Tersimpan di portal</span>
    </div>
    <div class="card stat-card">
      <span class="stat-label">Status Pending</span>
      <span class="stat-value" id="repPendingCount">0</span>
      <span class="stat-note">Menunggu peninjauan</span>
    </div>
    <div class="card stat-card">
      <span class="stat-label">Sedang Proses</span>
      <span class="stat-value" id="repProsesCount">0</span>
      <span class="stat-note">Dalam tindak lanjut</span>
    </div>
    <div class="card stat-card">
      <span class="stat-label">Selesai</span>
      <span class="stat-value" id="repSelesaiCount">0</span>
      <span class="stat-note">Telah diverifikasi</span>
    </div>
  </div>

  <!-- Form Input Laporan -->
  <section id="form-laporan" class="card no-print" style="margin-bottom:2rem;">
    <div class="section-header" style="margin-bottom:1.25rem;">
      <div>
        <h2>Formulir Pencatatan Laporan Baru</h2>
        <p>Data disimpan langsung pada LocalStorage browser dan otomatis masuk ke tabel riwayat.</p>
      </div>
    </div>

    <form id="reportForm" class="form-grid" novalidate>
      <div class="form-field">
        <label for="repDate">Tanggal Laporan *</label>
        <input type="date" id="repDate" class="form-control" required>
      </div>

      <div class="form-field">
        <label for="repType">Jenis Laporan *</label>
        <select id="repType" class="form-control" required>
          <option value="Operasional">Operasional</option>
          <option value="Keuangan">Keuangan</option>
          <option value="Kegiatan">Kegiatan</option>
          <option value="Audit">Audit</option>
          <option value="Insiden">Insiden</option>
        </select>
      </div>

      <div class="form-field">
        <label for="repTitle">Judul Laporan *</label>
        <input type="text" id="repTitle" class="form-control" placeholder="Contoh: Laporan Kegiatan Pelatihan Regional" required>
      </div>

      <div class="form-field">
        <label for="repReporter">Nama Pelapor / Divisi *</label>
        <input type="text" id="repReporter" class="form-control" placeholder="Contoh: Fajar Nugroho" required>
      </div>

      <div class="form-field full-width">
        <label for="repDescription">Deskripsi &amp; Rincian *</label>
        <textarea id="repDescription" class="form-control" rows="3" placeholder="Jelaskan ringkasan laporan, temuan, atau tindak lanjut yang diperlukan..." required></textarea>
      </div>

      <div class="form-field">
        <label for="repAttachment">Lampiran File (Opsional)</label>
        <input type="file" id="repAttachment" class="form-control" accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.png,.jpg">
      </div>

      <div class="form-field" style="justify-content:flex-end;align-items:flex-end;">
        <button type="submit" class="btn btn-primary">Simpan Laporan</button>
      </div>
    </form>
  </section>

  <!-- Filter, Sorting & Export Toolbar -->
  <div class="filter-toolbar no-print" role="region" aria-label="Filter dan Ekspor Laporan">
    <div class="filter-group" style="flex:1;">
      <label for="reportSearchInput" class="sr-only">Cari laporan</label>
      <input type="search" id="reportSearchInput" class="form-control" placeholder="Cari ID, judul, atau pelapor..." style="min-width:210px;flex:1;">

      <label for="reportStatusFilter" class="sr-only">Filter Status</label>
      <select id="reportStatusFilter" class="form-control" style="width:auto;">
        <option value="all">Semua Status</option>
        <option value="pending">Pending</option>
        <option value="proses">Proses</option>
        <option value="selesai">Selesai</option>
      </select>

      <label for="reportTypeFilter" class="sr-only">Filter Jenis</label>
      <select id="reportTypeFilter" class="form-control" style="width:auto;">
        <option value="all">Semua Jenis</option>
        <option value="Operasional">Operasional</option>
        <option value="Keuangan">Keuangan</option>
        <option value="Kegiatan">Kegiatan</option>
        <option value="Audit">Audit</option>
        <option value="Insiden">Insiden</option>
      </select>
    </div>

    <div class="filter-group">
      <button type="button" id="exportReportsExcelBtn" class="btn btn-outline btn-sm">Export Excel (CSV)</button>
      <button type="button" id="exportReportsPdfBtn" class="btn btn-primary btn-sm">Export PDF / Cetak</button>
      <button type="button" id="resetReportsBtn" class="btn btn-ghost btn-sm">Reset Data</button>
    </div>
  </div>

  <!-- Tabel Daftar Laporan -->
  <div class="table-responsive">
    <table class="data-table">
      <thead>
        <tr>
          <th><button type="button" class="sort-btn" data-sort-field="date">ID &amp; Tanggal &#8693;</button></th>
          <th><button type="button" class="sort-btn" data-sort-field="type">Jenis &#8693;</button></th>
          <th><button type="button" class="sort-btn" data-sort-field="title">Judul &amp; Deskripsi &#8693;</button></th>
          <th><button type="button" class="sort-btn" data-sort-field="reporter">Pelapor &#8693;</button></th>
          <th>Lampiran</th>
          <th><button type="button" class="sort-btn" data-sort-field="status">Status &#8693;</button></th>
          <th class="no-print">Aksi</th>
        </tr>
      </thead>
      <tbody id="reportsTableBody">
        <!-- Dirender oleh assets/js/main.js -->
      </tbody>
    </table>
  </div>
</div>

<script>
  window.NKM_INITIAL_REPORTS = {{ site.data.reports | jsonify }};
</script>
