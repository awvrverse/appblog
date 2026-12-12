---
layout: page
title: "Mode Offline"
eyebrow: "Koneksi Terputus"
subtitle: "Anda sedang tidak terhubung ke internet. Halaman yang sudah tersimpan di cache dan catatan laporan lokal Anda tetap dapat diakses."
permalink: /offline/
---

<div class="card" style="max-width:680px;margin:0 auto;text-align:center;padding:2.5rem 1.75rem;">
  <div style="font-size:2.5rem;margin-bottom:0.75rem;" aria-hidden="true">&#128268;</div>
  <h2>Tidak Ada Koneksi Internet</h2>
  <p class="text-muted">
    Portal {{ site.organization.name }} berjalan sebagai Progressive Web App (PWA). Anda tetap dapat membuka halaman yang sudah tersimpan atau mencatat laporan baru secara lokal di browser.
  </p>

  <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;margin-top:1.5rem;">
    <button type="button" class="btn btn-primary" onclick="window.location.reload()">Coba Muat Ulang</button>
    <a href="{{ '/' | relative_url }}" class="btn btn-outline">Kembali ke Beranda</a>
    <a href="{{ '/reports/' | relative_url }}" class="btn btn-outline">Buka Pencatatan Laporan</a>
  </div>
</div>
