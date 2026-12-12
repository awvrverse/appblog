(function (window, document) {
  'use strict';

  var esc = function (v) {
    return window.NKMModal ? window.NKMModal.escapeHtml(v) : String(v || '');
  };

  function formatDateID(dateStr) {
    if (!dateStr) return '-';
    var parts = String(dateStr).split('-');
    if (parts.length !== 3) return dateStr;
    var months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
      'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
    ];
    var mIdx = parseInt(parts[1], 10) - 1;
    return parseInt(parts[2], 10) + ' ' + (months[mIdx] || parts[1]) + ' ' + parts[0];
  }

  // =========================================================================
  // 1. Theme, Navbar, Dropdowns, Back-to-Top & Newsletter
  // =========================================================================

  function initThemeToggle() {
    var buttons = document.querySelectorAll('#themeToggle, #themeToggleMobile');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        var next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem('nkm_theme', next);
        } catch (e) {}
        window.dispatchEvent(new CustomEvent('nkm:themechange', { detail: { theme: next } }));
      });
    });
  }

  function initNavigation() {
    var header = document.getElementById('siteHeader');
    var navToggle = document.getElementById('navToggle');
    var primaryNav = document.getElementById('primaryNav');
    var backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function () {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('scrolled', y > 10);
      if (backToTop) backToTop.classList.toggle('visible', y > 320);
    }, { passive: true });

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (navToggle && primaryNav) {
      navToggle.addEventListener('click', function () {
        var expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        primaryNav.classList.toggle('is-open', !expanded);
      });
    }

    var dropdownButtons = document.querySelectorAll('.has-dropdown > .dropdown-toggle');
    dropdownButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var parent = btn.parentElement;
        var isOpen = parent.classList.contains('open');
        document.querySelectorAll('.has-dropdown.open').forEach(function (item) {
          if (item !== parent) {
            item.classList.remove('open');
            var toggle = item.querySelector('.dropdown-toggle');
            if (toggle) toggle.setAttribute('aria-expanded', 'false');
          }
        });
        parent.classList.toggle('open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.has-dropdown')) {
        document.querySelectorAll('.has-dropdown.open').forEach(function (item) {
          item.classList.remove('open');
          var toggle = item.querySelector('.dropdown-toggle');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  function initNewsletterAndPostShare() {
    var newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = document.getElementById('newsletterEmail');
        var email = input ? input.value.trim() : '';
        if (!email || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
          window.NKMModal.toast('Mohon masukkan alamat email yang valid.', 'danger');
          return;
        }
        window.NKMModal.open({
          title: 'Langganan Buletin Berhasil',
          badge: 'Terkonfirmasi',
          badgeClass: 'badge-success',
          bodyHtml: '<p>Terima kasih! Alamat <strong>' + esc(email) + '</strong> telah terdaftar untuk menerima ringkasan pengumuman dan laporan triwulanan organisasi.</p>'
        });
        newsletterForm.reset();
      });
    }

    var copyBtn = document.getElementById('copyPostLinkBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            window.NKMModal.toast('Tautan artikel berhasil disalin.', 'success');
          });
        } else {
          window.NKMModal.toast('Tautan siap dibagikan: ' + url, 'info');
        }
      });
    }
  }

  // =========================================================================
  // 2. Announcements Module (Home & Announcements Page)
  // =========================================================================

  function getCategoryBadgeClass(category) {
    if (category === 'darurat') return 'badge-danger';
    if (category === 'penting') return 'badge-warning';
    return 'badge-info';
  }

  function openAnnouncementDetail(item) {
    if (!item || !window.NKMModal) return;
    var paragraphs = String(item.content || '')
      .split('\n\n')
      .map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; })
      .join('');

    var attachmentHtml = item.attachment
      ? '<div class="card" style="margin-top:1rem;padding:0.9rem 1rem;background:var(--bg-alt);">' +
        '<strong>Lampiran Dokumen:</strong> ' + esc(item.attachment) +
        '</div>'
      : '';

    window.NKMModal.open({
      title: item.title,
      badge: item.category,
      badgeClass: getCategoryBadgeClass(item.category),
      bodyHtml:
        '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;font-size:0.86rem;color:var(--text-muted);">' +
          '<span><strong>Tanggal:</strong> ' + esc(formatDateID(item.date)) + '</span>' +
          '<span>&bull;</span>' +
          '<span><strong>Penerbit:</strong> ' + esc(item.author) + '</span>' +
          '<span>&bull;</span>' +
          '<span><strong>ID:</strong> ' + esc(item.id) + '</span>' +
        '</div>' +
        '<div class="prose">' + paragraphs + '</div>' +
        attachmentHtml
    });
  }

  function initAnnouncements() {
    var listData = window.NKM_ANNOUNCEMENTS;
    if (!Array.isArray(listData)) return;

    document.querySelectorAll('[data-open-announcement]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-open-announcement');
        var found = listData.find(function (a) { return a.id === id; });
        openAnnouncementDetail(found);
      });
    });

    var container = document.getElementById('announcementsList');
    if (!container) return;

    var catBtns = document.querySelectorAll('[data-ann-cat]');
    var searchInput = document.getElementById('annSearchInput');
    var monthInput = document.getElementById('annMonthFilter');
    var countEl = document.getElementById('annResultCount');
    var activeCategory = 'all';

    function render() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var monthVal = monthInput ? monthInput.value : '';

      var filtered = listData.filter(function (item) {
        var matchCat = activeCategory === 'all' || item.category === activeCategory;
        var matchMonth = !monthVal || String(item.date).indexOf(monthVal) === 0;
        var matchText = !q ||
          item.title.toLowerCase().indexOf(q) !== -1 ||
          item.summary.toLowerCase().indexOf(q) !== -1 ||
          item.author.toLowerCase().indexOf(q) !== -1;
        return matchCat && matchMonth && matchText;
      });

      if (countEl) {
        countEl.textContent = 'Menampilkan ' + filtered.length + ' dari ' + listData.length + ' pengumuman';
      }

      if (filtered.length === 0) {
        container.innerHTML = '<div class="card empty-state">Tidak ada pengumuman yang cocok dengan filter yang dipilih.</div>';
        return;
      }

      container.innerHTML = filtered.map(function (item) {
        var newBadge = item.is_new ? '<span class="badge badge-new">Baru</span>' : '';
        return (
          '<article class="card card-interactive announcement-card" data-category="' + esc(item.category) + '">' +
            '<div>' +
              '<div class="announcement-meta">' +
                '<div style="display:flex;gap:0.4rem;flex-wrap:wrap;">' +
                  '<span class="badge ' + getCategoryBadgeClass(item.category) + '">' + esc(item.category) + '</span>' +
                  newBadge +
                '</div>' +
                '<span class="announcement-date">' + esc(formatDateID(item.date)) + '</span>' +
              '</div>' +
              '<h3 class="announcement-title" style="margin-top:0.75rem;">' + esc(item.title) + '</h3>' +
              '<p class="announcement-summary">' + esc(item.summary) + '</p>' +
            '</div>' +
            '<div class="announcement-footer">' +
              '<span class="text-muted" style="font-size:0.82rem;">' + esc(item.author) + '</span>' +
              '<button type="button" class="btn btn-outline btn-sm" data-modal-ann-id="' + esc(item.id) + '">Baca Detail</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      container.querySelectorAll('[data-modal-ann-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-modal-ann-id');
          var found = listData.find(function (a) { return a.id === id; });
          openAnnouncementDetail(found);
        });
      });
    }

    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        catBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-ann-cat');
        render();
      });
    });

    if (searchInput) searchInput.addEventListener('input', render);
    if (monthInput) monthInput.addEventListener('change', render);
    render();
  }

  // =========================================================================
  // 3. Blog / Artikel Module (Search, Category/Tag Filter & Pagination)
  // =========================================================================

  function initBlog() {
    var container = document.getElementById('blogGrid');
    var posts = window.NKM_POSTS;
    if (!container || !Array.isArray(posts)) return;

    var searchInput = document.getElementById('blogSearchInput');
    var categorySelect = document.getElementById('blogCategorySelect');
    var tagFilterEl = document.getElementById('blogTagFilter');
    var paginationEl = document.getElementById('blogPagination');
    var statusEl = document.getElementById('blogResultCount');

    var params = new URLSearchParams(window.location.search);
    var activeCategory = params.get('category') || 'all';
    var activeTag = params.get('tag') || 'all';
    var currentPage = 1;
    var perPage = 4;

    if (categorySelect && activeCategory !== 'all') {
      categorySelect.value = activeCategory;
    }

    function render() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var filtered = posts.filter(function (post) {
        var matchCat = activeCategory === 'all' || (post.categories && post.categories.indexOf(activeCategory) !== -1);
        var matchTag = activeTag === 'all' || (post.tags && post.tags.indexOf(activeTag) !== -1);
        var matchQ = !q ||
          post.title.toLowerCase().indexOf(q) !== -1 ||
          post.excerpt.toLowerCase().indexOf(q) !== -1 ||
          post.author.toLowerCase().indexOf(q) !== -1 ||
          (post.tags && post.tags.join(' ').toLowerCase().indexOf(q) !== -1);
        return matchCat && matchTag && matchQ;
      });

      var totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
      if (currentPage > totalPages) currentPage = totalPages;

      var start = (currentPage - 1) * perPage;
      var pageItems = filtered.slice(start, start + perPage);

      if (statusEl) {
        statusEl.textContent = 'Menampilkan ' + pageItems.length + ' dari ' + filtered.length + ' artikel';
      }

      if (pageItems.length === 0) {
        container.innerHTML = '<div class="card empty-state" style="grid-column:1/-1;">Tidak ada artikel yang sesuai dengan pencarian Anda.</div>';
      } else {
        container.innerHTML = pageItems.map(function (post) {
          var cats = (post.categories || []).map(function (c) {
            return '<span class="badge badge-primary">' + esc(c) + '</span>';
          }).join('');
          var tags = (post.tags || []).map(function (t) {
            return '<button type="button" class="tag-pill" data-select-tag="' + esc(t) + '">#' + esc(t) + '</button>';
          }).join('');
          return (
            '<article class="card card-interactive blog-card">' +
              '<a href="' + esc(post.url) + '" class="blog-thumb">' +
                '<img src="' + esc(post.image) + '" alt="' + esc(post.title) + '" loading="lazy">' +
              '</a>' +
              '<div class="blog-card-body">' +
                '<div class="blog-meta">' +
                  cats +
                  '<span>' + esc(post.date_formatted) + '</span>' +
                '</div>' +
                '<h3 class="blog-title"><a href="' + esc(post.url) + '">' + esc(post.title) + '</a></h3>' +
                '<p class="blog-excerpt">' + esc(post.excerpt) + '</p>' +
                '<div class="blog-tags">' + tags + '</div>' +
                '<div class="blog-card-footer">' +
                  '<span class="text-muted">Oleh ' + esc(post.author) + '</span>' +
                  '<a href="' + esc(post.url) + '" class="btn btn-outline btn-sm">Read More &rarr;</a>' +
                '</div>' +
              '</div>' +
            '</article>'
          );
        }).join('');

        container.querySelectorAll('[data-select-tag]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activeTag = btn.getAttribute('data-select-tag');
            currentPage = 1;
            syncTagPills();
            render();
          });
        });
      }

      if (paginationEl) {
        if (totalPages <= 1) {
          paginationEl.innerHTML = '';
        } else {
          var btns = [];
          btns.push('<button type="button" class="btn btn-outline btn-sm" ' + (currentPage === 1 ? 'disabled' : '') + ' data-page="' + (currentPage - 1) + '">&laquo; Sebelumnya</button>');
          for (var i = 1; i <= totalPages; i++) {
            btns.push('<button type="button" class="btn btn-sm ' + (i === currentPage ? 'btn-primary' : 'btn-outline') + '" data-page="' + i + '">' + i + '</button>');
          }
          btns.push('<button type="button" class="btn btn-outline btn-sm" ' + (currentPage === totalPages ? 'disabled' : '') + ' data-page="' + (currentPage + 1) + '">Berikutnya &raquo;</button>');
          paginationEl.innerHTML = btns.join('');
          paginationEl.querySelectorAll('[data-page]').forEach(function (b) {
            b.addEventListener('click', function () {
              currentPage = parseInt(b.getAttribute('data-page'), 10);
              render();
              container.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          });
        }
      }
    }

    function syncTagPills() {
      if (!tagFilterEl) return;
      tagFilterEl.querySelectorAll('[data-tag-btn]').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-tag-btn') === activeTag);
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        currentPage = 1;
        render();
      });
    }
    if (categorySelect) {
      categorySelect.addEventListener('change', function () {
        activeCategory = categorySelect.value;
        currentPage = 1;
        render();
      });
    }
    if (tagFilterEl) {
      tagFilterEl.querySelectorAll('[data-tag-btn]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeTag = btn.getAttribute('data-tag-btn');
          currentPage = 1;
          syncTagPills();
          render();
        });
      });
      syncTagPills();
    }

    render();
  }

  // =========================================================================
  // 4. Organization Structure Module (Interactive Hierarchy & Profile Modal)
  // =========================================================================

  function initOrganization() {
    var treeEl = document.getElementById('orgTreeView');
    var members = window.NKM_ORG;
    if (!treeEl || !Array.isArray(members)) return;

    var baseurl = (window.SITE_CONFIG && window.SITE_CONFIG.baseurl) || '';
    var divisionFilter = document.getElementById('orgDivisionFilter');

    function openMemberModal(member) {
      if (!member || !window.NKMModal) return;
      var respHtml = (member.responsibilities || []).map(function (r) {
        return '<li>' + esc(r) + '</li>';
      }).join('');
      window.NKMModal.open({
        title: member.name,
        badge: member.division,
        badgeClass: 'badge-primary',
        bodyHtml:
          '<div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.25rem;">' +
            '<img src="' + esc(baseurl + member.photo) + '" alt="' + esc(member.name) + '" width="76" height="76" style="border-radius:50%;border:2px solid var(--border);">' +
            '<div>' +
              '<p style="margin:0;font-weight:700;color:var(--primary);">' + esc(member.role) + '</p>' +
              '<p style="margin:0.25rem 0 0;font-size:0.9rem;color:var(--text-secondary);">' + esc(member.bio) + '</p>' +
            '</div>' +
          '</div>' +
          '<h4>Tanggung Jawab Utama</h4>' +
          '<ul>' + respHtml + '</ul>' +
          '<div class="card" style="background:var(--bg-alt);padding:0.9rem 1rem;margin-top:1rem;">' +
            '<strong>Kontak Langsung:</strong><br>' +
            'Email: <a href="mailto:' + esc(member.email) + '">' + esc(member.email) + '</a><br>' +
            'Telepon: <a href="tel:' + esc(member.phone.replace(/\s+/g, '')) + '">' + esc(member.phone) + '</a>' +
          '</div>'
      });
    }

    function renderNodeCard(m) {
      return (
        '<article class="org-node-card" tabindex="0" data-level="' + esc(m.level) + '" data-member-id="' + esc(m.id) + '" aria-label="Profil ' + esc(m.name) + '">' +
          '<div class="org-node-head">' +
            '<img src="' + esc(baseurl + m.photo) + '" alt="' + esc(m.name) + '" width="56" height="56" loading="lazy">' +
            '<div>' +
              '<h3>' + esc(m.name) + '</h3>' +
              '<div class="org-role">' + esc(m.role) + '</div>' +
            '</div>' +
          '</div>' +
          '<span class="org-division-tag">' + esc(m.division) + '</span>' +
          '<div class="org-hover-detail">' +
            '<p>' + esc(m.bio) + '</p>' +
            '<div class="org-contact-links">' +
              '<span>&#9993; ' + esc(m.email) + '</span>' +
              '<span>&#9742; ' + esc(m.phone) + '</span>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    function renderTree(selectedDivision) {
      if (selectedDivision && selectedDivision !== 'all') {
        var filtered = members.filter(function (m) { return m.division === selectedDivision; });
        treeEl.innerHTML = '<div class="org-level">' + filtered.map(renderNodeCard).join('') + '</div>';
      } else {
        var root = members.find(function (m) { return !m.parent_id; });
        var level2 = members.filter(function (m) { return root && m.parent_id === root.id; });
        var branchesHtml = level2.map(function (dir) {
          var children = members.filter(function (c) { return c.parent_id === dir.id; });
          return (
            '<div class="org-branch-col">' +
              renderNodeCard(dir) +
              children.map(renderNodeCard).join('') +
            '</div>'
          );
        }).join('');

        treeEl.innerHTML =
          '<div class="org-children-group">' +
            (root ? '<div class="org-level" style="margin-bottom:0.5rem;">' + renderNodeCard(root) + '</div>' : '') +
            '<div class="org-branch-grid">' + branchesHtml + '</div>' +
          '</div>';
      }

      treeEl.querySelectorAll('[data-member-id]').forEach(function (card) {
        function openHandler() {
          var id = card.getAttribute('data-member-id');
          var m = members.find(function (item) { return item.id === id; });
          openMemberModal(m);
        }
        card.addEventListener('click', openHandler);
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openHandler();
          }
        });
      });
    }

    if (divisionFilter) {
      divisionFilter.addEventListener('change', function () {
        renderTree(divisionFilter.value);
      });
    }

    renderTree('all');
  }

  // =========================================================================
  // 5. Reports Module (Pencatatan Laporan, Sorting/Filter, Export, History)
  // =========================================================================

  var REPORTS_STORAGE_KEY = 'nkm_reports_v1';

  function loadReports(seed) {
    try {
      var saved = localStorage.getItem(REPORTS_STORAGE_KEY);
      if (saved) {
        var parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(seed || []));
  }

  function saveReports(reports) {
    try {
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(reports));
    } catch (e) {}
  }

  function formatBytes(bytes) {
    if (!bytes) return 'Tanpa lampiran';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(2) + ' MB';
  }

  function getStatusBadgeClass(status) {
    if (status === 'selesai') return 'badge-success';
    if (status === 'proses') return 'badge-warning';
    return 'badge-info';
  }

  function downloadCsvFile(filename, headers, rows) {
    var csvLines = [headers.join(',')].concat(
      rows.map(function (row) {
        return row.map(function (cell) {
          var s = String(cell === null || cell === undefined ? '' : cell).replace(/"/g, '""');
          return '"' + s + '"';
        }).join(',');
      })
    );
    var blob = new Blob(['\uFEFF' + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function initReports() {
    var appEl = document.getElementById('reportsApp');
    if (!appEl) return;

    var seed = Array.isArray(window.NKM_INITIAL_REPORTS) ? window.NKM_INITIAL_REPORTS : [];
    var reports = loadReports(seed);
    var sortField = 'date';
    var sortAsc = false;

    var formEl = document.getElementById('reportForm');
    var tableBody = document.getElementById('reportsTableBody');
    var searchEl = document.getElementById('reportSearchInput');
    var statusFilterEl = document.getElementById('reportStatusFilter');
    var typeFilterEl = document.getElementById('reportTypeFilter');
    var exportExcelBtn = document.getElementById('exportReportsExcelBtn');
    var exportPdfBtn = document.getElementById('exportReportsPdfBtn');
    var resetBtn = document.getElementById('resetReportsBtn');

    function getFilteredSorted() {
      var q = searchEl ? searchEl.value.trim().toLowerCase() : '';
      var statusVal = statusFilterEl ? statusFilterEl.value : 'all';
      var typeVal = typeFilterEl ? typeFilterEl.value : 'all';

      return reports
        .filter(function (r) {
          var mStatus = statusVal === 'all' || r.status === statusVal;
          var mType = typeVal === 'all' || r.type === typeVal;
          var mQ = !q ||
            r.title.toLowerCase().indexOf(q) !== -1 ||
            r.description.toLowerCase().indexOf(q) !== -1 ||
            r.reporter.toLowerCase().indexOf(q) !== -1 ||
            r.id.toLowerCase().indexOf(q) !== -1;
          return mStatus && mType && mQ;
        })
        .sort(function (a, b) {
          var va = String(a[sortField] || '').toLowerCase();
          var vb = String(b[sortField] || '').toLowerCase();
          if (va < vb) return sortAsc ? -1 : 1;
          if (va > vb) return sortAsc ? 1 : -1;
          return 0;
        });
    }

    function updateSummaryCounts() {
      var counts = { total: reports.length, pending: 0, proses: 0, selesai: 0 };
      reports.forEach(function (r) {
        if (counts[r.status] !== undefined) counts[r.status] += 1;
      });
      var map = {
        repTotalCount: counts.total,
        repPendingCount: counts.pending,
        repProsesCount: counts.proses,
        repSelesaiCount: counts.selesai
      };
      Object.keys(map).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = map[id];
      });
    }

    function openHistoryModal(report) {
      var historyRows = (report.history || []).map(function (h) {
        return (
          '<div class="timeline-item">' +
            '<span class="timeline-year">' + esc(h.timestamp) + ' &bull; ' + esc(h.actor) + '</span>' +
            '<h4>' + esc(h.from) + ' &rarr; ' + esc(h.to) + '</h4>' +
            '<p>' + esc(h.note) + '</p>' +
          '</div>'
        );
      }).join('');

      window.NKMModal.open({
        title: 'Riwayat Perubahan: ' + report.id,
        badge: report.status,
        badgeClass: getStatusBadgeClass(report.status),
        bodyHtml:
          '<p style="margin-top:0;"><strong>' + esc(report.title) + '</strong></p>' +
          '<p class="text-muted">' + esc(report.description) + '</p>' +
          '<p style="font-size:0.88rem;"><strong>Lampiran:</strong> ' + esc(report.attachment_name || 'Tidak ada') +
          (report.attachment_size ? ' (' + esc(report.attachment_size) + ')' : '') + '</p>' +
          '<h4 style="margin-top:1.25rem;">Jejak Perubahan Status</h4>' +
          '<div class="timeline-list">' + (historyRows || '<p class="text-muted">Belum ada riwayat.</p>') + '</div>'
      });
    }

    function renderTable() {
      updateSummaryCounts();
      var rows = getFilteredSorted();
      if (rows.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="7" class="empty-state">Tidak ada data laporan yang sesuai.</td></tr>';
        return;
      }

      tableBody.innerHTML = rows.map(function (r) {
        return (
          '<tr>' +
            '<td><strong>' + esc(r.id) + '</strong><br><small class="text-muted">' + esc(formatDateID(r.date)) + '</small></td>' +
            '<td><span class="badge badge-primary">' + esc(r.type) + '</span></td>' +
            '<td><strong>' + esc(r.title) + '</strong><br><small class="text-muted">' + esc(r.description) + '</small></td>' +
            '<td>' + esc(r.reporter) + '</td>' +
            '<td>' + (r.attachment_name ? '<span>' + esc(r.attachment_name) + '</span><br><small class="text-muted">' + esc(r.attachment_size || '') + '</small>' : '<span class="text-muted">-</span>') + '</td>' +
            '<td>' +
              '<select class="form-control" style="min-width:115px;padding:0.35rem 0.5rem;font-size:0.84rem;" data-status-select="' + esc(r.id) + '" aria-label="Ubah status ' + esc(r.id) + '">' +
                '<option value="pending"' + (r.status === 'pending' ? ' selected' : '') + '>Pending</option>' +
                '<option value="proses"' + (r.status === 'proses' ? ' selected' : '') + '>Proses</option>' +
                '<option value="selesai"' + (r.status === 'selesai' ? ' selected' : '') + '>Selesai</option>' +
              '</select>' +
            '</td>' +
            '<td class="no-print">' +
              '<div style="display:flex;gap:0.4rem;">' +
                '<button type="button" class="btn btn-outline btn-sm" data-history-id="' + esc(r.id) + '">Riwayat</button>' +
                '<button type="button" class="btn btn-danger-outline btn-sm" data-delete-id="' + esc(r.id) + '" aria-label="Hapus ' + esc(r.id) + '">&times;</button>' +
              '</div>' +
            '</td>' +
          '</tr>'
        );
      }).join('');

      tableBody.querySelectorAll('[data-history-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var rep = reports.find(function (item) { return item.id === btn.getAttribute('data-history-id'); });
          if (rep) openHistoryModal(rep);
        });
      });

      tableBody.querySelectorAll('[data-status-select]').forEach(function (select) {
        select.addEventListener('change', function () {
          var id = select.getAttribute('data-status-select');
          var rep = reports.find(function (item) { return item.id === id; });
          if (!rep) return;
          var prevStatus = rep.status;
          var nextStatus = select.value;
          window.NKMModal.confirm({
            title: 'Konfirmasi Perubahan Status',
            message: 'Ubah status laporan ' + id + ' dari "' + prevStatus + '" menjadi "' + nextStatus + '"?'
          }).then(function (ok) {
            if (!ok) {
              select.value = prevStatus;
              return;
            }
            rep.status = nextStatus;
            var now = new Date();
            var ts = now.toISOString().slice(0, 16).replace('T', ' ');
            rep.history = rep.history || [];
            rep.history.push({
              timestamp: ts,
              from: prevStatus,
              to: nextStatus,
              actor: 'Pengguna Portal',
              note: 'Pembaruan status melalui tabel pencatatan laporan.'
            });
            saveReports(reports);
            renderTable();
            window.NKMModal.toast('Status ' + id + ' diperbarui ke ' + nextStatus + '.', 'success');
          });
        });
      });

      tableBody.querySelectorAll('[data-delete-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-delete-id');
          window.NKMModal.confirm({
            title: 'Hapus Catatan Laporan',
            message: 'Apakah Anda yakin ingin menghapus laporan ' + id + ' dari daftar lokal?',
            confirmText: 'Hapus',
            danger: true
          }).then(function (ok) {
            if (!ok) return;
            reports = reports.filter(function (item) { return item.id !== id; });
            saveReports(reports);
            renderTable();
            window.NKMModal.toast('Laporan ' + id + ' dihapus.', 'info');
          });
        });
      });
    }

    if (formEl) {
      var dateInput = document.getElementById('repDate');
      if (dateInput && !dateInput.value) {
        dateInput.value = new Date().toISOString().slice(0, 10);
      }

      formEl.addEventListener('submit', function (e) {
        e.preventDefault();
        var date = document.getElementById('repDate').value;
        var type = document.getElementById('repType').value;
        var title = document.getElementById('repTitle').value.trim();
        var reporter = document.getElementById('repReporter').value.trim();
        var description = document.getElementById('repDescription').value.trim();
        var fileInput = document.getElementById('repAttachment');
        var file = fileInput && fileInput.files && fileInput.files[0];

        if (!date || !type || !title || !reporter || !description) {
          window.NKMModal.toast('Harap lengkapi seluruh field wajib.', 'danger');
          return;
        }

        window.NKMModal.confirm({
          title: 'Simpan Laporan Baru',
          message: 'Kirim dan catat laporan "' + title + '" ke daftar laporan organisasi?'
        }).then(function (ok) {
          if (!ok) return;
          var nextId = 'LAP-2026-' + String(Math.floor(100 + Math.random() * 899));
          var ts = new Date().toISOString().slice(0, 16).replace('T', ' ');
          reports.unshift({
            id: nextId,
            date: date,
            type: type,
            title: title,
            description: description,
            reporter: reporter,
            attachment_name: file ? file.name : null,
            attachment_size: file ? formatBytes(file.size) : null,
            status: 'pending',
            history: [
              {
                timestamp: ts,
                from: 'Baru',
                to: 'pending',
                actor: reporter,
                note: 'Laporan baru dicatat melalui formulir portal.'
              }
            ]
          });
          saveReports(reports);
          formEl.reset();
          if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);
          renderTable();
          window.NKMModal.toast('Laporan ' + nextId + ' berhasil disimpan.', 'success');
        });
      });
    }

    document.querySelectorAll('[data-sort-field]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var field = btn.getAttribute('data-sort-field');
        if (sortField === field) {
          sortAsc = !sortAsc;
        } else {
          sortField = field;
          sortAsc = true;
        }
        renderTable();
      });
    });

    [searchEl, statusFilterEl, typeFilterEl].forEach(function (el) {
      if (el) el.addEventListener('input', renderTable);
      if (el) el.addEventListener('change', renderTable);
    });

    if (exportExcelBtn) {
      exportExcelBtn.addEventListener('click', function () {
        var rows = getFilteredSorted().map(function (r) {
          return [r.id, r.date, r.type, r.title, r.reporter, r.status, r.attachment_name || '-'];
        });
        downloadCsvFile(
          'laporan-organisasi-nkm.csv',
          ['ID', 'Tanggal', 'Jenis', 'Judul', 'Pelapor', 'Status', 'Lampiran'],
          rows
        );
        window.NKMModal.toast('Data laporan diekspor ke format CSV/Excel.', 'success');
      });
    }

    if (exportPdfBtn) {
      exportPdfBtn.addEventListener('click', function () {
        window.print();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        window.NKMModal.confirm({
          title: 'Reset Data Laporan',
          message: 'Kembalikan daftar laporan ke data bawaan awal? Perubahan lokal akan dihapus.',
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          localStorage.removeItem(REPORTS_STORAGE_KEY);
          reports = loadReports(seed);
          renderTable();
          window.NKMModal.toast('Data laporan dikembalikan ke bawaan awal.', 'info');
        });
      });
    }

    renderTable();
  }

  // =========================================================================
  // 6. PWA Service Worker, Install Prompt & Connectivity Status
  // =========================================================================

  function initPWA() {
    var swUrl = (window.SITE_CONFIG && window.SITE_CONFIG.swUrl) || '/sw.js';
    var swScope = (window.SITE_CONFIG && window.SITE_CONFIG.swScope) || '/';

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register(swUrl, { scope: swScope }).catch(function () {
          // Abaikan jika browser/protokol lokal (file://) tidak mendukung Service Worker
        });
      });
    }

    var installBtn = document.getElementById('pwaInstallBtn');
    var deferredPrompt = null;

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) {
        installBtn.hidden = false;
      }
    });

    if (installBtn) {
      installBtn.addEventListener('click', function () {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function () {
          deferredPrompt = null;
          installBtn.hidden = true;
        });
      });
    }

    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
      if (installBtn) installBtn.hidden = true;
      if (window.NKMModal) {
        window.NKMModal.toast('Aplikasi portal berhasil dipasang di perangkat Anda.', 'success');
      }
    });

    window.addEventListener('offline', function () {
      if (window.NKMModal) {
        window.NKMModal.toast('Koneksi terputus. Mode offline cache aktif.', 'info');
      }
    });

    window.addEventListener('online', function () {
      if (window.NKMModal) {
        window.NKMModal.toast('Koneksi internet kembali tersambung.', 'success');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initNavigation();
    initNewsletterAndPostShare();
    initAnnouncements();
    initBlog();
    initOrganization();
    initReports();
    initPWA();
  });

  window.NKMUtils = {
    formatDateID: formatDateID,
    downloadCsvFile: downloadCsvFile
  };
})(window, document);
