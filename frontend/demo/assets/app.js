/* Wireframe demo interactions: table filter, tabs, modal, toast.
   No data, no API — every action is simulated. */
(function () {
  "use strict";

  var toastTimer;
  function toast(message) {
    var el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2800);
  }

  function selectTab(tab) {
    var group = tab.closest(".tabs");
    if (!group) return;
    group.querySelectorAll("[data-tab]").forEach(function (t) {
      t.setAttribute("aria-selected", t === tab ? "true" : "false");
    });
    var host = document.querySelector(group.getAttribute("data-tabs"));
    if (!host) return;
    host.querySelectorAll(".panel").forEach(function (p) {
      p.hidden = p.id !== tab.getAttribute("data-tab");
    });
  }

  document.addEventListener("click", function (event) {
    var tab = event.target.closest("[data-tab]");
    if (tab) { event.preventDefault(); selectTab(tab); return; }

    var opener = event.target.closest("[data-open]");
    if (opener) {
      event.preventDefault();
      var modal = document.querySelector(opener.getAttribute("data-open"));
      if (modal) modal.classList.add("open");
      return;
    }

    var closer = event.target.closest("[data-close]");
    if (closer) {
      event.preventDefault();
      var box = closer.closest(".modal");
      if (box) box.classList.remove("open");
      return;
    }

    if (event.target.classList && event.target.classList.contains("modal")) {
      event.target.classList.remove("open");
      return;
    }

    var demo = event.target.closest("[data-demo]");
    if (demo) {
      event.preventDefault();
      toast(demo.getAttribute("data-demo"));
      if (demo.hasAttribute("data-close-modal")) {
        var m = demo.closest(".modal");
        if (m) m.classList.remove("open");
      }
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach(function (m) { m.classList.remove("open"); });
    }
  });

  // search boxes: <input data-filter="#tableId" data-count="#counter">
  document.querySelectorAll("[data-filter]").forEach(function (input) {
    var target = document.querySelector(input.getAttribute("data-filter"));
    if (!target) return;
    var counter = input.getAttribute("data-count") ? document.querySelector(input.getAttribute("data-count")) : null;
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      target.querySelectorAll("tbody tr").forEach(function (row) {
        var hit = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
        row.style.display = hit ? "" : "none";
        if (hit) shown++;
      });
      if (counter) counter.textContent = shown + (shown === 1 ? " result" : " results");
    });
  });

  // initialise tab panels
  document.querySelectorAll(".tabs[data-tabs]").forEach(function (group) {
    var selected = group.querySelector('[data-tab][aria-selected="true"]') || group.querySelector("[data-tab]");
    if (selected) selectTab(selected);
  });
})();
