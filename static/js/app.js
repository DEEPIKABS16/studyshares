/* ==========================================================================
   StudyShare — Progressive Enhancement Interactions
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initNavbarScroll();
    initAlertDismiss();
    initPasswordToggles();
    initUploadDropzone();
    initStarRatingPicker();
    initFormLoadingStates();
    initProfileTabs();
    initCopyLinkButtons();
    initDiscussionToggles();
    initRevealAnimations();
  });

  /* Sticky navbar subtle shadow */
  function initNavbarScroll() {
    var nav = document.querySelector(".ss-navbar");
    if (!nav) return;
    function update() {
      if (window.scrollY > 12) {
        nav.classList.add("is-scrolled");
      } else {
        nav.classList.remove("is-scrolled");
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* Dismissible flash alerts */
  function initAlertDismiss() {
    document.querySelectorAll("[data-ss-dismiss]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var alert = btn.closest(".ss-alert");
        if (!alert) return;
        alert.style.transition = "opacity 180ms ease, transform 180ms ease";
        alert.style.opacity = "0";
        alert.style.transform = "translateY(-4px)";
        setTimeout(function () {
          alert.remove();
        }, 190);
      });
    });
  }

  /* Show/hide password toggle on login & register */
  function initPasswordToggles() {
    document.querySelectorAll("[data-ss-toggle-password]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-ss-toggle-password");
        var input = document.getElementById(targetId);
        if (!input) return;
        var icon = btn.querySelector("i");
        if (input.type === "password") {
          input.type = "text";
          btn.setAttribute("aria-label", "Hide password");
          if (icon) {
            icon.classList.remove("bi-eye");
            icon.classList.add("bi-eye-slash");
          }
        } else {
          input.type = "password";
          btn.setAttribute("aria-label", "Show password");
          if (icon) {
            icon.classList.remove("bi-eye-slash");
            icon.classList.add("bi-eye");
          }
        }
      });
    });
  }

  /* Drag-and-drop PDF upload wired directly to real <input type="file"> */
  function initUploadDropzone() {
    var zone = document.getElementById("ss-dropzone");
    if (!zone) return;

    var input = zone.querySelector('input[type="file"]');
    var nameEl = document.getElementById("ss-file-name");
    var sizeEl = document.getElementById("ss-file-size");
    var errorEl = document.getElementById("ss-file-client-error");
    var clearBtn = document.getElementById("ss-file-clear");
    var MAX_BYTES = 10 * 1024 * 1024;

    if (!input) return;

    function formatSize(bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    }

    function showClientError(msg) {
      if (!errorEl) return;
      if (msg) {
        errorEl.textContent = msg;
        errorEl.classList.remove("d-none");
        zone.classList.add("has-error");
      } else {
        errorEl.textContent = "";
        errorEl.classList.add("d-none");
        zone.classList.remove("has-error");
      }
    }

    function updatePreview() {
      var file = input.files && input.files[0];
      if (!file) {
        zone.classList.remove("has-file");
        showClientError("");
        return;
      }

      var isPdf =
        file.name.toLowerCase().endsWith(".pdf") ||
        file.type === "application/pdf" ||
        file.type === "application/x-pdf";

      if (!isPdf) {
        showClientError("Please select a valid PDF file (.pdf).");
      } else if (file.size > MAX_BYTES) {
        showClientError("This file exceeds the 10 MB upload limit (" + formatSize(file.size) + ").");
      } else {
        showClientError("");
      }

      if (nameEl) nameEl.textContent = file.name;
      if (sizeEl) sizeEl.textContent = formatSize(file.size);
      zone.classList.add("has-file");
    }

    input.addEventListener("change", updatePreview);

    ["dragenter", "dragover"].forEach(function (evt) {
      zone.addEventListener(evt, function (e) {
        e.preventDefault();
        e.stopPropagation();
        zone.classList.add("is-dragover");
      });
    });

    ["dragleave", "dragend", "drop"].forEach(function (evt) {
      zone.addEventListener(evt, function (e) {
        e.preventDefault();
        e.stopPropagation();
        zone.classList.remove("is-dragover");
      });
    });

    zone.addEventListener("drop", function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        try {
          input.files = e.dataTransfer.files;
        } catch (err) {
          /* Fallback for browsers restricting programmatic assignment */
        }
        updatePreview();
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        input.value = "";
        updatePreview();
      });
    }
  }

  /* Interactive 5-star rating picker for note reviews */
  function initStarRatingPicker() {
    var picker = document.querySelector("[data-ss-rating-picker]");
    if (!picker) return;

    var inputId = picker.getAttribute("data-target-input");
    var input = document.getElementById(inputId);
    var label = document.getElementById("ss-rating-label");
    var buttons = picker.querySelectorAll(".ss-star-btn");
    var labels = {
      1: "1 / 5 — Needs work",
      2: "2 / 5 — Fair",
      3: "3 / 5 — Good",
      4: "4 / 5 — Very helpful",
      5: "5 / 5 — Essential notes"
    };

    function paint(value) {
      buttons.forEach(function (btn) {
        var star = parseInt(btn.getAttribute("data-value"), 10);
        var icon = btn.querySelector("i");
        if (star <= value) {
          btn.classList.add("is-active");
          if (icon) {
            icon.classList.remove("bi-star");
            icon.classList.add("bi-star-fill");
          }
        } else {
          btn.classList.remove("is-active");
          if (icon) {
            icon.classList.remove("bi-star-fill");
            icon.classList.add("bi-star");
          }
        }
      });
      if (label) {
        label.textContent = labels[value] || "Select a rating";
      }
    }

    var current = input && input.value ? parseInt(input.value, 10) : 0;
    paint(current);

    buttons.forEach(function (btn) {
      var val = parseInt(btn.getAttribute("data-value"), 10);
      btn.addEventListener("mouseenter", function () {
        paint(val);
      });
      btn.addEventListener("click", function () {
        current = val;
        if (input) input.value = String(val);
        paint(current);
      });
    });

    picker.addEventListener("mouseleave", function () {
      paint(current);
    });
  }

  /* Loading state on opted-in forms */
  function initFormLoadingStates() {
    document.querySelectorAll("form[data-ss-loading-form]").forEach(function (form) {
      form.addEventListener("submit", function () {
        if (!form.checkValidity()) return;
        var btn = form.querySelector('[type="submit"]');
        if (!btn || btn.classList.contains("is-loading")) return;
        var loadingText = btn.getAttribute("data-loading-text") || "Submitting...";
        btn.classList.add("is-loading");
        btn.setAttribute("aria-busy", "true");
        btn.innerHTML = '<span class="ss-spinner" aria-hidden="true"></span><span>' + loadingText + "</span>";
      });
    });
  }

  /* Profile dashboard tabs */
  function initProfileTabs() {
    var tabButtons = document.querySelectorAll("[data-ss-tab]");
    if (!tabButtons.length) return;

    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-ss-tab");
        tabButtons.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");

        document.querySelectorAll(".ss-tab-panel").forEach(function (panel) {
          if (panel.id === target) {
            panel.classList.add("is-active");
          } else {
            panel.classList.remove("is-active");
          }
        });
      });
    });
  }

  /* Copy link share button */
  function initCopyLinkButtons() {
    document.querySelectorAll("[data-ss-copy-url]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var url = window.location.href;
        var original = btn.innerHTML;
        function done() {
          btn.innerHTML = '<i class="bi bi-check2"></i><span>Link copied</span>';
          setTimeout(function () {
            btn.innerHTML = original;
          }, 1800);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done).catch(done);
        } else {
          done();
        }
      });
    });
  }

  /* Discussion thread expand/collapse reply focus */
  function initDiscussionToggles() {
    document.querySelectorAll("[data-ss-focus-reply]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-ss-focus-reply");
        var collapseEl = document.getElementById(targetId);
        if (collapseEl && window.bootstrap && window.bootstrap.Collapse) {
          var bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false });
          bsCollapse.show();
          setTimeout(function () {
            var input = collapseEl.querySelector('input[name="body"], textarea[name="body"]');
            if (input) input.focus();
          }, 260);
        }
      });
    });
  }

  /* Subtle reveal-on-scroll */
  function initRevealAnimations() {
    var items = document.querySelectorAll(".ss-reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

    items.forEach(function (el) { observer.observe(el); });
  }
})();
