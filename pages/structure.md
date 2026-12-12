---
layout: page
title: "Struktur Organisasi"
eyebrow: "Kepengurusan & Tata Kelola"
subtitle: "Diagram hierarki interaktif jajaran pengurus, divisi operasional, tanggung jawab utama, serta kontak langsung. Arahkan kursor atau klik kartu anggota untuk melihat profil lengkap."
permalink: /structure/
---

{% assign divisions = "" | split: "" %}
{% for member in site.data.organization %}
  {% unless divisions contains member.division %}
    {% assign divisions = divisions | push: member.division %}
  {% endunless %}
{% endfor %}

<div class="filter-toolbar" role="region" aria-label="Filter Divisi Organisasi">
  <div>
    <strong>Diagram Hierarki Interaktif</strong>
    <p class="text-muted" style="margin:0;font-size:0.86rem;">Klik atau tekan Enter pada kartu anggota untuk membuka rincian tanggung jawab dan kontak.</p>
  </div>
  <div class="filter-group">
    <label for="orgDivisionFilter" class="sr-only">Filter Divisi</label>
    <select id="orgDivisionFilter" class="form-control" style="width:auto;min-width:210px;">
      <option value="all">Semua Divisi (Tampilan Hierarki)</option>
      {% for div in divisions %}
      <option value="{{ div | escape }}">{{ div }}</option>
      {% endfor %}
    </select>
  </div>
</div>

<div id="orgTreeView" class="org-tree-container" aria-live="polite">
  <!-- Dirender secara interaktif oleh assets/js/main.js -->
</div>

<section class="section-alt card" style="margin-top:1.5rem;">
  <h2 style="margin-bottom:1rem;">Direktori Kontak Pengurus</h2>
  <div class="table-responsive">
    <table class="data-table">
      <thead>
        <tr>
          <th>Nama</th>
          <th>Jabatan</th>
          <th>Divisi</th>
          <th>Email</th>
          <th>Telepon</th>
        </tr>
      </thead>
      <tbody>
        {% for member in site.data.organization %}
        <tr>
          <td><strong>{{ member.name }}</strong></td>
          <td>{{ member.role }}</td>
          <td><span class="badge badge-primary">{{ member.division }}</span></td>
          <td><a href="mailto:{{ member.email }}">{{ member.email }}</a></td>
          <td><a href="tel:{{ member.phone | remove: ' ' }}">{{ member.phone }}</a></td>
        </tr>
        {% endfor %}
      </tbody>
    </table>
  </div>
</section>

<script>
  window.NKM_ORG = {{ site.data.organization | jsonify }};
</script>
