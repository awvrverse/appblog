(function (window, document) {
  'use strict';

  var charts = { line: null, pie: null, bar: null };
  var MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

  function esc(v) {
    return window.NKMModal ? window.NKMModal.escapeHtml(v) : String(v || '');
  }

  function formatRupiah(amount) {
    var num = Number(amount) || 0;
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function getThemeColors() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      text: isDark ? '#cbd5e1' : '#334155',
      grid: isDark ? 'rgba(148, 163, 184, 0.16)' : 'rgba(15, 23, 42, 0.08)',
      income: isDark ? '#34d399' : '#10b981',
      incomeBg: isDark ? 'rgba(52, 211, 153, 0.18)' : 'rgba(16, 185, 129, 0.14)',
      expense: isDark ? '#f87171' : '#ef4444',
      expenseBg: isDark ? 'rgba(248, 113, 113, 0.18)' : 'rgba(239, 68, 68, 0.14)',
      primary: isDark ? '#38bdf8' : '#0f4c81',
      palette: ['#0f4c81', '#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']
    };
  }

  function getQuarter(monthNum) {
    return Math.ceil(monthNum / 3);
  }

  function initFinanceDashboard() {
    var financeData = window.NKM_FINANCES;
    if (!financeData || !Array.isArray(financeData.transactions)) return;

    var periodTypeEl = document.getElementById('financePeriodType');
    var periodSubEl = document.getElementById('financePeriodSub');
    var typeFilterEl = document.getElementById('financeTypeFilter');
    var searchEl = document.getElementById('financeSearchInput');
    var tbodyEl = document.getElementById('financeTableBody');
    var exportPdfBtn = document.getElementById('exportFinancePdfBtn');
    var exportCsvBtn = document.getElementById('exportFinanceCsvBtn');

    function populateSubPeriods() {
      if (!periodTypeEl || !periodSubEl) return;
      var pType = periodTypeEl.value;
      if (pType === 'tahunan') {
        periodSubEl.innerHTML = '<option value="2026">Tahun Anggaran 2026</option>';
        periodSubEl.disabled = true;
      } else if (pType === 'triwulan') {
        periodSubEl.disabled = false;
        periodSubEl.innerHTML =
          '<option value="all">Semua Triwulan (Q1-Q4)</option>' +
          '<option value="1">Triwulan I (Jan - Mar)</option>' +
          '<option value="2">Triwulan II (Apr - Jun)</option>' +
          '<option value="3">Triwulan III (Jul - Sep)</option>' +
          '<option value="4">Triwulan IV (Okt - Des)</option>';
      } else {
        periodSubEl.disabled = false;
        periodSubEl.innerHTML = '<option value="all">Semua Bulan (2026)</option>' +
          MONTHS_ID.map(function (m, idx) {
            return '<option value="' + (idx + 1) + '">' + m + ' 2026</option>';
          }).join('');
      }
    }

    function getFilteredTransactions() {
      var pType = periodTypeEl ? periodTypeEl.value : 'tahunan';
      var subVal = periodSubEl ? periodSubEl.value : 'all';
      var tFilter = typeFilterEl ? typeFilterEl.value : 'all';
      var q = searchEl ? searchEl.value.trim().toLowerCase() : '';

      return financeData.transactions.filter(function (trx) {
        var month = parseInt(String(trx.date).split('-')[1], 10);
        var matchPeriod = true;
        if (pType === 'triwulan' && subVal !== 'all') {
          matchPeriod = getQuarter(month) === parseInt(subVal, 10);
        } else if (pType === 'bulanan' && subVal !== 'all') {
          matchPeriod = month === parseInt(subVal, 10);
        }
        var matchType = tFilter === 'all' || trx.type === tFilter;
        var matchQ = !q ||
          trx.description.toLowerCase().indexOf(q) !== -1 ||
          trx.category.toLowerCase().indexOf(q) !== -1 ||
          trx.receipt_ref.toLowerCase().indexOf(q) !== -1;
        return matchPeriod && matchType && matchQ;
      });
    }

    function updateSummaryCards(filtered) {
      var totalIn = 0;
      var totalOut = 0;
      filtered.forEach(function (t) {
        if (t.type === 'pemasukan') totalIn += Number(t.amount) || 0;
        else totalOut += Number(t.amount) || 0;
      });
      var balance = totalIn - totalOut;

      var inEl = document.getElementById('summaryTotalIncome');
      var outEl = document.getElementById('summaryTotalExpense');
      var balEl = document.getElementById('summaryBalance');
      var cntEl = document.getElementById('summaryTxCount');

      if (inEl) inEl.textContent = formatRupiah(totalIn);
      if (outEl) outEl.textContent = formatRupiah(totalOut);
      if (balEl) balEl.textContent = formatRupiah(balance);
      if (cntEl) cntEl.textContent = filtered.length + ' transaksi terverifikasi';
    }

    function openReceiptModal(trx) {
      if (!trx || !window.NKMModal) return;
      window.NKMModal.open({
        title: 'Bukti Transaksi: ' + trx.receipt_ref,
        badge: trx.type,
        badgeClass: trx.type === 'pemasukan' ? 'badge-success' : 'badge-danger',
        bodyHtml:
          '<div class="card" style="background:var(--bg-alt);">' +
            '<p><strong>ID Transaksi:</strong> ' + esc(trx.id) + '</p>' +
            '<p><strong>Tanggal:</strong> ' + esc(window.NKMUtils ? window.NKMUtils.formatDateID(trx.date) : trx.date) + '</p>' +
            '<p><strong>Deskripsi:</strong> ' + esc(trx.description) + '</p>' +
            '<p><strong>Kategori Pos:</strong> ' + esc(trx.category) + '</p>' +
            '<p><strong>Nominal:</strong> <strong>' + esc(formatRupiah(trx.amount)) + '</strong></p>' +
            '<p><strong>Dokumen Bukti:</strong> ' + esc(trx.receipt_file) + '</p>' +
            '<p style="margin-bottom:0;"><strong>Diverifikasi Oleh:</strong> ' + esc(trx.verified_by) + '</p>' +
          '</div>'
      });
    }

    function renderTable(filtered) {
      if (!tbodyEl) return;
      if (filtered.length === 0) {
        tbodyEl.innerHTML = '<tr><td colspan="6" class="empty-state">Tidak ada transaksi untuk periode dan filter ini.</td></tr>';
        return;
      }

      tbodyEl.innerHTML = filtered.map(function (trx) {
        var isIncome = trx.type === 'pemasukan';
        return (
          '<tr>' +
            '<td><strong>' + esc(window.NKMUtils ? window.NKMUtils.formatDateID(trx.date) : trx.date) + '</strong><br><small class="text-muted">' + esc(trx.id) + '</small></td>' +
            '<td>' + esc(trx.description) + '</td>' +
            '<td><span class="badge ' + (isIncome ? 'badge-success' : 'badge-warning') + '">' + esc(trx.type) + '</span><br><small class="text-muted">' + esc(trx.category) + '</small></td>' +
            '<td class="' + (isIncome ? 'text-success' : 'text-danger') + '" style="font-weight:700;white-space:nowrap;">' + (isIncome ? '+ ' : '- ') + esc(formatRupiah(trx.amount)) + '</td>' +
            '<td><button type="button" class="btn btn-outline btn-sm" data-receipt-id="' + esc(trx.id) + '">' + esc(trx.receipt_ref) + '</button></td>' +
            '<td class="text-muted" style="font-size:0.84rem;">' + esc(trx.verified_by) + '</td>' +
          '</tr>'
        );
      }).join('');

      tbodyEl.querySelectorAll('[data-receipt-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-receipt-id');
          var trx = financeData.transactions.find(function (t) { return t.id === id; });
          openReceiptModal(trx);
        });
      });
    }

    function buildCharts(filtered) {
      ['lineChartLoading', 'pieChartLoading', 'barChartLoading'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.classList.add('is-hidden');
      });

      if (typeof window.Chart === 'undefined') {
        document.querySelectorAll('.chart-wrapper').forEach(function (wrap) {
          wrap.innerHTML = '<div class="empty-state">Chart.js membutuhkan koneksi CDN untuk menampilkan grafik interaktif. Tabel dan ringkasan angka tetap aktif sepenuhnya.</div>';
        });
        return;
      }

      var colors = getThemeColors();
      var pType = periodTypeEl ? periodTypeEl.value : 'tahunan';

      var labels = [];
      var incomeSeries = [];
      var expenseSeries = [];

      if (pType === 'triwulan') {
        labels = ['Q1 (Jan-Mar)', 'Q2 (Apr-Jun)', 'Q3 (Jul-Sep)', 'Q4 (Okt-Des)'];
        incomeSeries = [0, 0, 0, 0];
        expenseSeries = [0, 0, 0, 0];
        filtered.forEach(function (t) {
          var qIdx = getQuarter(parseInt(t.date.split('-')[1], 10)) - 1;
          if (t.type === 'pemasukan') incomeSeries[qIdx] += t.amount;
          else expenseSeries[qIdx] += t.amount;
        });
      } else {
        labels = MONTHS_ID.slice();
        incomeSeries = new Array(12).fill(0);
        expenseSeries = new Array(12).fill(0);
        filtered.forEach(function (t) {
          var mIdx = parseInt(t.date.split('-')[1], 10) - 1;
          if (t.type === 'pemasukan') incomeSeries[mIdx] += t.amount;
          else expenseSeries[mIdx] += t.amount;
        });
      }

      var expenseByCat = {};
      filtered.forEach(function (t) {
        if (t.type === 'pengeluaran') {
          expenseByCat[t.category] = (expenseByCat[t.category] || 0) + t.amount;
        }
      });
      var pieLabels = Object.keys(expenseByCat);
      var pieValues = pieLabels.map(function (k) { return expenseByCat[k]; });
      if (pieLabels.length === 0) {
        pieLabels = ['Belum ada pengeluaran'];
        pieValues = [1];
      }

      var commonScales = {
        x: { ticks: { color: colors.text }, grid: { color: colors.grid } },
        y: {
          ticks: {
            color: colors.text,
            callback: function (val) { return 'Rp ' + (val / 1000000).toFixed(0) + ' Jt'; }
          },
          grid: { color: colors.grid }
        }
      };

      // 1. Line Chart
      var lineCtx = document.getElementById('incomeExpenseLineChart');
      if (lineCtx) {
        if (charts.line) charts.line.destroy();
        charts.line = new window.Chart(lineCtx, {
          type: 'line',
          data: {
            labels: labels,
            datasets: [
              {
                label: 'Pemasukan',
                data: incomeSeries,
                borderColor: colors.income,
                backgroundColor: colors.incomeBg,
                fill: true,
                tension: 0.32
              },
              {
                label: 'Pengeluaran',
                data: expenseSeries,
                borderColor: colors.expense,
                backgroundColor: colors.expenseBg,
                fill: true,
                tension: 0.32
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: colors.text } } },
            scales: commonScales
          }
        });
      }

      // 2. Pie / Doughnut Chart
      var pieCtx = document.getElementById('budgetAllocationPieChart');
      if (pieCtx) {
        if (charts.pie) charts.pie.destroy();
        charts.pie = new window.Chart(pieCtx, {
          type: 'doughnut',
          data: {
            labels: pieLabels,
            datasets: [{
              data: pieValues,
              backgroundColor: colors.palette,
              borderWidth: 2
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { color: colors.text } } }
          }
        });
      }

      // 3. Bar Chart
      var barCtx = document.getElementById('monthlyComparisonBarChart');
      if (barCtx) {
        if (charts.bar) charts.bar.destroy();
        charts.bar = new window.Chart(barCtx, {
          type: 'bar',
          data: {
            labels: labels,
            datasets: [
              { label: 'Pemasukan', data: incomeSeries, backgroundColor: colors.primary, borderRadius: 6 },
              { label: 'Pengeluaran', data: expenseSeries, backgroundColor: colors.expense, borderRadius: 6 }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { labels: { color: colors.text } } },
            scales: commonScales
          }
        });
      }
    }

    function refreshAll() {
      var filtered = getFilteredTransactions();
      updateSummaryCards(filtered);
      renderTable(filtered);
      buildCharts(filtered);
    }

    if (periodTypeEl) {
      periodTypeEl.addEventListener('change', function () {
        populateSubPeriods();
        refreshAll();
      });
    }
    [periodSubEl, typeFilterEl, searchEl].forEach(function (el) {
      if (el) {
        el.addEventListener('change', refreshAll);
        el.addEventListener('input', refreshAll);
      }
    });

    if (exportPdfBtn) {
      exportPdfBtn.addEventListener('click', function () {
        window.print();
      });
    }

    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', function () {
        var rows = getFilteredTransactions().map(function (t) {
          return [t.id, t.date, t.type, t.category, t.description, t.amount, t.receipt_ref, t.verified_by];
        });
        if (window.NKMUtils && window.NKMUtils.downloadCsvFile) {
          window.NKMUtils.downloadCsvFile(
            'laporan-keuangan-nkm-2026.csv',
            ['ID', 'Tanggal', 'Jenis', 'Kategori', 'Deskripsi', 'Nominal (IDR)', 'Bukti', 'Verifikator'],
            rows
          );
          window.NKMModal.toast('Laporan keuangan berhasil diunduh (CSV/Excel).', 'success');
        }
      });
    }

    window.addEventListener('nkm:themechange', function () {
      buildCharts(getFilteredTransactions());
    });

    populateSubPeriods();
    refreshAll();
  }

  document.addEventListener('DOMContentLoaded', initFinanceDashboard);
})(window, document);
