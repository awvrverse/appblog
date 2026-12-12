---
layout: page
title: "Blog & Artikel"
eyebrow: "Publikasi & Wawasan"
subtitle: "Kumpulan artikel, laporan dampak lapangan, kajian tata kelola terbuka, dan panduan kemitraan organisasi."
permalink: /blog/
---

{% assign all_categories = "" | split: "" %}
{% assign all_tags = "" | split: "" %}
{% for post in site.posts %}
  {% for cat in post.categories %}
    {% unless all_categories contains cat %}
      {% assign all_categories = all_categories | push: cat %}
    {% endunless %}
  {% endfor %}
  {% for tag in post.tags %}
    {% unless all_tags contains tag %}
      {% assign all_tags = all_tags | push: tag %}
    {% endunless %}
  {% endfor %}
{% endfor %}

<div class="filter-toolbar" role="region" aria-label="Pencarian dan Filter Blog">
  <div class="filter-group" style="flex:1;">
    <label for="blogSearchInput" class="sr-only">Cari artikel</label>
    <input type="search" id="blogSearchInput" class="form-control" placeholder="Cari judul, penulis, atau kata kunci..." style="min-width:240px;flex:1;">
    <label for="blogCategorySelect" class="sr-only">Pilih Kategori</label>
    <select id="blogCategorySelect" class="form-control" style="width:auto;min-width:170px;">
      <option value="all">Semua Kategori</option>
      {% for cat in all_categories %}
      <option value="{{ cat | escape }}">{{ cat }}</option>
      {% endfor %}
    </select>
  </div>
</div>

<div id="blogTagFilter" class="filter-group" style="margin-bottom:1.25rem;" aria-label="Filter Tag Artikel">
  <span class="text-muted" style="font-size:0.86rem;font-weight:600;">Tag:</span>
  <button type="button" class="tag-pill active" data-tag-btn="all">Semua</button>
  {% for tag in all_tags %}
  <button type="button" class="tag-pill" data-tag-btn="{{ tag | escape }}">#{{ tag }}</button>
  {% endfor %}
</div>

<p id="blogResultCount" class="text-muted" style="margin-bottom:1rem;font-size:0.9rem;"></p>

<div id="blogGrid" class="blog-grid" aria-live="polite">
  <!-- Dirender oleh assets/js/main.js dengan pagination -->
</div>

<nav id="blogPagination" class="pagination-bar" aria-label="Navigasi Halaman Blog"></nav>

<script>
  window.NKM_POSTS = [
    {% for post in site.posts %}
    {
      "title": {{ post.title | jsonify }},
      "url": {{ post.url | relative_url | jsonify }},
      "date": {{ post.date | date: "%Y-%m-%d" | jsonify }},
      "date_formatted": {{ post.date | date: "%d %b %Y" | jsonify }},
      "author": {{ post.author | default: site.organization.name | jsonify }},
      "categories": {{ post.categories | jsonify }},
      "tags": {{ post.tags | jsonify }},
      "image": {{ post.image | default: '/assets/images/post-governance.svg' | relative_url | jsonify }},
      "excerpt": {{ post.excerpt | strip_html | normalize_whitespace | truncate: 155 | jsonify }}
    }{% unless forloop.last %},{% endunless %}
    {% endfor %}
  ];
</script>
