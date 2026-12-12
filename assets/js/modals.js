(function (window, document) {
  'use strict';

  var lastFocusedElement = null;

  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showBackdrop(backdrop) {
    if (!backdrop) return;
    lastFocusedElement = document.activeElement;
    backdrop.hidden = false;
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(function () {
      backdrop.classList.add('is-visible');
      var closeBtn = backdrop.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    });
  }

  function hideBackdrop(backdrop) {
    if (!backdrop || backdrop.hidden) return;
    backdrop.classList.remove('is-visible');
    backdrop.setAttribute('aria-hidden', 'true');

    window.setTimeout(function () {
      backdrop.hidden = true;
      var anyOpen = document.querySelector('.modal-backdrop.is-visible');
      if (!anyOpen) {
        document.body.style.overflow = '';
      }
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }, 220);
  }

  function openModal(options) {
    var backdrop = document.getElementById('appModal');
    if (!backdrop) return;

    var titleEl = document.getElementById('modalTitle');
    var badgeEl = document.getElementById('modalBadge');
    var bodyEl = document.getElementById('modalBody');
    var footerEl = document.getElementById('modalFooter');

    titleEl.textContent = options.title || 'Informasi';
    bodyEl.innerHTML = options.bodyHtml || '';

    if (options.badge) {
      badgeEl.textContent = options.badge;
      badgeEl.className = 'badge ' + (options.badgeClass || 'badge-primary');
      badgeEl.hidden = false;
    } else {
      badgeEl.hidden = true;
    }

    if (options.footerHtml) {
      footerEl.innerHTML = options.footerHtml;
    } else {
      footerEl.innerHTML = '<button type="button" class="btn btn-secondary" data-modal-close>Tutup</button>';
    }

    bindCloseTriggers(backdrop);
    showBackdrop(backdrop);

    if (typeof options.onMount === 'function') {
      options.onMount(backdrop);
    }
  }

  function closeModal() {
    hideBackdrop(document.getElementById('appModal'));
  }

  function openFormModal(options) {
    var backdrop = document.getElementById('formModal');
    if (!backdrop) return;

    var titleEl = document.getElementById('formModalTitle');
    var bodyEl = document.getElementById('formModalBody');

    titleEl.textContent = options.title || 'Input Data';
    bodyEl.innerHTML = options.bodyHtml || '';

    bindCloseTriggers(backdrop);
    showBackdrop(backdrop);

    if (typeof options.onMount === 'function') {
      options.onMount(backdrop, function () {
        hideBackdrop(backdrop);
      });
    }
  }

  function confirmAction(options) {
    return new Promise(function (resolve) {
      var backdrop = document.getElementById('confirmModal');
      if (!backdrop) {
        resolve(window.confirm(options.message || 'Lanjutkan?'));
        return;
      }

      var titleEl = document.getElementById('confirmTitle');
      var msgEl = document.getElementById('confirmMessage');
      var acceptBtn = document.getElementById('confirmAcceptBtn');
      var cancelBtn = document.getElementById('confirmCancelBtn');
      var closeBtn = document.getElementById('confirmCloseBtn');

      titleEl.textContent = options.title || 'Konfirmasi Aksi';
      msgEl.textContent = options.message || 'Apakah Anda yakin ingin melanjutkan?';
      acceptBtn.textContent = options.confirmText || 'Ya, Lanjutkan';
      cancelBtn.textContent = options.cancelText || 'Batal';
      acceptBtn.className = options.danger ? 'btn btn-danger-outline' : 'btn btn-primary';

      function cleanup(result) {
        acceptBtn.removeEventListener('click', onAccept);
        cancelBtn.removeEventListener('click', onCancel);
        closeBtn.removeEventListener('click', onCancel);
        backdrop.removeEventListener('click', onBackdrop);
        hideBackdrop(backdrop);
        resolve(result);
      }

      function onAccept() { cleanup(true); }
      function onCancel() { cleanup(false); }
      function onBackdrop(e) {
        if (e.target === backdrop) cleanup(false);
      }

      acceptBtn.addEventListener('click', onAccept);
      cancelBtn.addEventListener('click', onCancel);
      closeBtn.addEventListener('click', onCancel);
      backdrop.addEventListener('click', onBackdrop);

      showBackdrop(backdrop);
    });
  }

  function toast(message, variant) {
    var container = document.getElementById('toastContainer');
    if (!container) return;

    var el = document.createElement('div');
    el.className = 'toast' + (variant ? ' toast-' + variant : '');
    el.textContent = message;
    container.appendChild(el);

    window.setTimeout(function () {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 260);
    }, 3400);
  }

  function bindCloseTriggers(backdrop) {
    var triggers = backdrop.querySelectorAll('[data-modal-close], .modal-close');
    triggers.forEach(function (btn) {
      btn.onclick = function () {
        hideBackdrop(backdrop);
      };
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    ['appModal', 'confirmModal', 'formModal'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      bindCloseTriggers(el);
      el.addEventListener('click', function (e) {
        if (e.target === el && id !== 'confirmModal') {
          hideBackdrop(el);
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var openModals = document.querySelectorAll('.modal-backdrop.is-visible');
      if (openModals.length > 0) {
        var topModal = openModals[openModals.length - 1];
        if (topModal.id === 'confirmModal') {
          var cancelBtn = document.getElementById('confirmCancelBtn');
          if (cancelBtn) cancelBtn.click();
        } else {
          hideBackdrop(topModal);
        }
      }
    });
  });

  window.NKMModal = {
    open: openModal,
    close: closeModal,
    openForm: openFormModal,
    confirm: confirmAction,
    toast: toast,
    escapeHtml: escapeHtml
  };
})(window, document);
