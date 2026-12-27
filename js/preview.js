(function () {
  "use strict";

  var contacts = window.PORTFOLIO_CONTACTS || {};
  var data = window.PORTFOLIO_DATA || { demos: [] };
  var demos = data.demos || [];

  var select = document.getElementById("siteSelect");
  var frame = document.getElementById("previewFrame");
  var stage = document.getElementById("previewStage");
  var fullBtn = document.getElementById("openFullBtn");
  var wantBtn = document.getElementById("wantSiteBtn");
  var modesWrap = document.getElementById("viewportModes");

  var groups = [
    { key: "services", label: "Услуги и лендинги" },
    { key: "shops", label: "Интернет-магазины" },
    { key: "catalog", label: "Визитки и каталоги" }
  ];

  function populateSelect() {
    if (!select) return;
    select.innerHTML = "";
    var used = {};
    groups.forEach(function (g) {
      var optgroup = document.createElement("optgroup");
      optgroup.label = g.label;
      demos.forEach(function (d) {
        if (used[d.slug]) return;
        if (d.categories.indexOf(g.key) !== -1) {
          used[d.slug] = true;
          var opt = document.createElement("option");
          opt.value = d.slug;
          opt.textContent = d.title + " — " + d.niche;
          optgroup.appendChild(opt);
        }
      });
      if (optgroup.children.length) {
        select.appendChild(optgroup);
      }
    });
  }

  function findDemo(slug) {
    return demos.find(function (d) { return d.slug === slug; }) || demos[0];
  }

  function updateWantLink(demo) {
    if (!wantBtn || !demo) return;
    if (contacts.telegram) {
      var tgUser = String(contacts.telegram).replace(/^@/, "");
      var text = encodeURIComponent("Здравствуйте! Посмотрел демо «" + demo.title + "» (" + demo.niche + "). Хочу похожий сайт.");
      wantBtn.href = "https://t.me/" + encodeURIComponent(tgUser) + "?text=" + text;
      wantBtn.target = "_blank";
      wantBtn.rel = "noopener";
    } else {
      wantBtn.href = "index.html?want=" + encodeURIComponent(demo.slug) + "#contact";
      wantBtn.removeAttribute("target");
      wantBtn.removeAttribute("rel");
    }
  }

  function loadSite(slug, pushUrl) {
    var demo = findDemo(slug);
    if (!demo) return;
    if (select) select.value = demo.slug;
    if (frame) frame.src = demo.url;
    if (fullBtn) fullBtn.href = demo.url;
    document.title = demo.title + " — превью демо-сайта";
    updateWantLink(demo);
    if (pushUrl) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("site", demo.slug);
        window.history.replaceState({}, "", url.pathname + url.search);
      } catch (_) {}
    }
  }

  populateSelect();

  var params = new URLSearchParams(window.location.search);
  loadSite(params.get("site") || (demos[0] && demos[0].slug), false);

  if (select) {
    select.addEventListener("change", function () {
      loadSite(select.value, true);
    });
  }

  if (modesWrap && stage) {
    modesWrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".mode-btn");
      if (!btn) return;
      var mode = btn.dataset.mode || "desktop";
      stage.setAttribute("data-mode", mode);
      modesWrap.querySelectorAll(".mode-btn").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
    });
  }
})();
