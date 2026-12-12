---
layout: page
title: "Laporan Keuangan Terperinci"
eyebrow: "Akuntabilitas Fiskal"
subtitle: "Dashboard visualisasi arus kas, alokasi anggaran, perbandingan bulanan, dan tabel rincian transaksi terverifikasi beserta bukti transaksi untuk Tahun Anggaran 2026."
permalink: /finances/
include_charts: true
---

<!-- Summary Cards -->
<section aria-label="Ringkasan Keuangan" style="margin-bottom:2rem;">
  <div class="grid-4">
    <div class="card stat-card">
      <span class="stat-label">Total Pemasukan</span>
      <span class="stat-value text-success" id="summaryTotalIncome">Rp 0</span>
      <span class="stat-note">Dana hibah, kemitraan &amp; donasi</span>
    </div>
    <div class="card stat-card">
      <span class="stat-label">Total Pengeluaran</span>
      <span class="stat-value text-danger" id="summaryTotalExpense">Rp 0</span>
      <span class="stat-note">Realisasi program &amp; operasional</span>
    </div>
    <div class="card stat-card">
      <span class="stat-label">Surplus / Saldo Periode</span>
      <span class="stat-value" id="summaryBalance">Rp 0</span>
      <span class="stat-note">Selisih pemasukan &amp; pengeluaran</span>
    </div>
    <div class="card stat-card">
      <span class="stat-label">Cakupan Data</span>
      <span class="stat-value" style="font-size:1.35rem;" id="summaryTxCount">0 transaksi</span>
      <span class="stat-note">Opini Audit Internal: WTP</span>
    </div>
  </div>
</section>

<!-- Filter Periode & Unduhan -->
<div class="filter-toolbar no-print" role="region" aria-label="Filter Periode Keuangan">
  <div class="filter-group" style="flex:1;">
    <label for="financePeriodType" class="sr-only">Jenis Periode</label>
    <select id="financePeriodType" class="form-control" style="width:auto;">
      <option value="tahunan">Laporan Tahunan</option>
      <option value="triwulan">Per Triwulan</option>
      <option value="bulanan">Per Bulan</option>
    </select>

    <label for="financePeriodSub" class="sr-only">Pilih Sub Periode</label>
    <select id="financePeriodSub" class="form-control" style="width:auto;min-width:190px;">
      <option value="2026">Tahun Anggaran 2026</option>
    </select>

    <label for="financeTypeFilter" class="sr-only">Kategori Arus Kas</label>
    <select id="financeTypeFilter" class="form-control" style="width:auto;">
      <option value="all">Semua Transaksi</option>
      <option value="pemasukan">Pemasukan Saja</option>
      <option value="pengeluaran">Pengeluaran Saja</option>
    </select>

    <label for="financeSearchInput" class="sr-only">Cari transaksi</label>
    <input type="search" id="financeSearchInput" class="form-control" placeholder="Cari deskripsi, kategori, atau bukti..." style="min-width:200px;flex:1;">
  </div>

  <div class="filter-group">
    <button type="button" id="exportFinanceCsvBtn" class="btn btn-outline btn-sm">Unduh CSV / Excel</button>
    <button type="button" id="exportFinancePdfBtn" class="btn btn-primary btn-sm">Unduh Laporan PDF</button>
  </div>
</div>

<!-- Grafik Visualisasi (Chart.js) -->
{% include charts.html %}

<!-- Tabel Rincian Transaksi -->
<section aria-label="Tabel Rincian Transaksi Keuangan">
  <div class="section-header" style="margin-bottom:1rem;">
    <div>
      <h2>Tabel Transaksi Detail</h2>
      <p>Klik kode bukti transaksi untuk melihat rincian dokumen pertanggungjawaban dan pejabat verifikator.</p>
    </div>
  </div>

  <div class="table-responsive">
    <table class="data-table">
      <thead>
        <tr>
          <th>Tanggal &amp; ID</th>
          <th>Deskripsi Transaksi</th>
          <th>Kategori</th>
          <th>Jumlah</th>
          <th>Bukti Transaksi</th>
          <th>Verifikator</th>
        </tr>
      </thead>
      <tbody id="financeTableBody">
        <!-- Dirender oleh assets/js/charts.js -->
      </tbody>
    </table>
  </div>
</section>

<script>
  window.NKM_FINANCES = {{ site.data.finances | jsonify }};
</script>
