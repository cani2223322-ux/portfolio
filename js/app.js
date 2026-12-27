(function () {
  "use strict";

  var contacts = window.PORTFOLIO_CONTACTS || {};
  var data = window.PORTFOLIO_DATA || { demos: [], projects: [], services: [] };
  var demos = data.demos || [];
  var projects = data.projects || [];
  var services = data.services || [];

  var VALID_FILTERS = ["all", "services", "shops", "catalog", "psd"];
  var state = {
    filter: "all",
    query: "",
    selectedTask: "Лендинг",
    wantDemo: null
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function applyIdentity() {
    if (contacts.name) {
      var bn = document.getElementById("brandName");
      var fn = document.getElementById("footerName");
      if (bn) bn.textContent = contacts.name;
      if (fn) fn.textContent = contacts.name;
    }
  }

  function initTheme() {
    var btn = document.getElementById("themeToggle");
    var saved = "";
    try {
      saved = localStorage.getItem("portfolio-theme") || "";
    } catch (_) {}
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    if (btn) {
      btn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        var next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("portfolio-theme", next);
        } catch (_) {}
      });
    }
  }

  function initMenu() {
    var burger = document.getElementById("burgerBtn");
    var nav = document.getElementById("mainNav");
    if (!burger || !nav) return;
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  function readInitialParams() {
    var params = new URLSearchParams(window.location.search);
    var niche = (params.get("niche") || "").toLowerCase();
    if (VALID_FILTERS.indexOf(niche) !== -1) {
      state.filter = niche;
    }
    var wantSlug = params.get("want") || "";
    if (wantSlug) {
      var found = demos.find(function (d) { return d.slug === wantSlug; });
      if (found) {
        state.wantDemo = found;
        if (found.categories.indexOf("shops") !== -1) {
          state.selectedTask = "Интернет-магазин";
        } else if (found.categories.indexOf("psd") !== -1) {
          state.selectedTask = "Вёрстка по Figma/PSD";
        } else {
          state.selectedTask = "Лендинг";
        }
      }
    }
  }

  function updateFilterUrl() {
    try {
      var url = new URL(window.location.href);
      if (state.filter === "all") {
        url.searchParams.delete("niche");
      } else {
        url.searchParams.set("niche", state.filter);
      }
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch (_) {}
  }

  function updateCounts() {
    VALID_FILTERS.forEach(function (key) {
      var countEl = document.querySelector('[data-count="' + key + '"]');
      if (!countEl) return;
      if (key === "all") {
        countEl.textContent = String(demos.length);
      } else {
        var n = demos.filter(function (d) { return d.categories.indexOf(key) !== -1; }).length;
        countEl.textContent = String(n);
      }
    });
  }

  function renderDemos() {
    var grid = document.getElementById("demoGrid");
    var empty = document.getElementById("demoEmpty");
    if (!grid) return;

    var q = state.query.trim().toLowerCase();
    var filtered = demos.filter(function (d) {
      var matchCat = state.filter === "all" || d.categories.indexOf(state.filter) !== -1;
      if (!matchCat) return false;
      if (!q) return true;
      var hay = [d.title, d.niche, d.badge, d.summary, (d.features || []).join(" ")].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    grid.innerHTML = "";
    filtered.forEach(function (d) {
      var card = el("article", "demo-card");
      card.dataset.slug = d.slug;

      var thumb = el("a", "demo-thumb");
      thumb.href = "preview.html?site=" + encodeURIComponent(d.slug);
      thumb.setAttribute("aria-label", "Открыть превью: " + d.title);

      var img = document.createElement("img");
      img.src = d.preview;
      img.alt = d.title + " — " + d.niche;
      img.loading = "lazy";
      thumb.appendChild(img);

      var badge = el("span", "demo-badge" + (d.categories.indexOf("psd") !== -1 ? " is-psd" : ""), d.badge);
      thumb.appendChild(badge);
      card.appendChild(thumb);

      var body = el("div", "demo-body");
      body.appendChild(el("div", "demo-niche", d.niche));
      body.appendChild(el("h3", "", d.title));
      body.appendChild(el("p", "demo-summary", d.summary));

      var tags = el("div", "tag-row");
      (d.features || []).forEach(function (f) {
        tags.appendChild(el("span", "tag", f));
      });
      body.appendChild(tags);

      var actions = el("div", "demo-actions");
      var previewBtn = el("a", "btn btn-sm btn-primary", "Открыть превью");
      previewBtn.href = "preview.html?site=" + encodeURIComponent(d.slug);

      var fullBtn = el("a", "btn btn-sm btn-outline", "Весь экран ↗");
      fullBtn.href = d.url;
      fullBtn.target = "_blank";
      fullBtn.rel = "noopener";

      actions.appendChild(previewBtn);
      actions.appendChild(fullBtn);
      body.appendChild(actions);

      card.appendChild(body);
      grid.appendChild(card);
    });

    if (empty) {
      empty.hidden = filtered.length > 0;
    }

    document.querySelectorAll("#demoFilters .filter-btn").forEach(function (btn) {
      var active = btn.dataset.filter === state.filter;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function initFilters() {
    var filtersWrap = document.getElementById("demoFilters");
    var search = document.getElementById("demoSearch");
    var resetBtn = document.getElementById("resetFiltersBtn");

    if (filtersWrap) {
      filtersWrap.addEventListener("click", function (e) {
        var btn = e.target.closest(".filter-btn");
        if (!btn) return;
        state.filter = btn.dataset.filter || "all";
        updateFilterUrl();
        renderDemos();
      });
    }

    if (search) {
      search.addEventListener("input", function () {
        state.query = search.value;
        renderDemos();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.filter = "all";
        state.query = "";
        if (search) search.value = "";
        updateFilterUrl();
        renderDemos();
      });
    }
  }

  /* Lightbox */
  var lightboxItems = [];
  var lightboxIndex = 0;

  function showLightbox(items, index) {
    var box = document.getElementById("lightbox");
    if (!box || !items.length) return;
    lightboxItems = items;
    lightboxIndex = (index + items.length) % items.length;
    updateLightboxSlide();
    box.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function updateLightboxSlide() {
    var img = document.getElementById("lightboxImg");
    var cap = document.getElementById("lightboxCaption");
    var prev = document.getElementById("lightboxPrev");
    var next = document.getElementById("lightboxNext");
    var item = lightboxItems[lightboxIndex];
    if (!img || !item) return;
    img.src = item.src;
    img.alt = item.caption || "";
    if (cap) cap.textContent = item.caption || "";
    var multi = lightboxItems.length > 1;
    if (prev) prev.style.display = multi ? "grid" : "none";
    if (next) next.style.display = multi ? "grid" : "none";
  }

  function closeLightbox() {
    var box = document.getElementById("lightbox");
    if (!box || box.hidden) return;
    box.hidden = true;
    document.body.style.overflow = "";
  }

  function initLightbox() {
    var box = document.getElementById("lightbox");
    var closeBtn = document.getElementById("lightboxClose");
    var prev = document.getElementById("lightboxPrev");
    var next = document.getElementById("lightboxNext");
    if (!box) return;

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prev) prev.addEventListener("click", function () {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      updateLightboxSlide();
    });
    if (next) next.addEventListener("click", function () {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      updateLightboxSlide();
    });
    box.addEventListener("click", function (e) {
      if (e.target === box) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        updateLightboxSlide();
      }
      if (e.key === "ArrowRight" && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        updateLightboxSlide();
      }
    });
  }

  function renderProjects() {
    var grid = document.getElementById("projectsGrid");
    if (!grid) return;
    grid.innerHTML = "";

    projects.forEach(function (p) {
      var card = el("article", "project-card");
      card.appendChild(el("span", "project-tag", p.tag));
      card.appendChild(el("h3", "", p.title));
      card.appendChild(el("p", "", p.summary));

      if (p.images && p.images.length) {
        var gal = el("div", "project-gallery");
        p.images.forEach(function (imData, idx) {
          var btn = el("button", "gallery-thumb");
          btn.type = "button";
          btn.setAttribute("aria-label", "Увеличить: " + imData.caption);
          var im = document.createElement("img");
          im.src = imData.src;
          im.alt = imData.caption;
          im.loading = "lazy";
          btn.appendChild(im);
          btn.addEventListener("click", function () {
            showLightbox(p.images, idx);
          });
          gal.appendChild(btn);
        });
        card.appendChild(gal);
      }

      var footer = el("div", "project-footer");
      var stack = el("div", "tag-row");
      stack.style.marginBottom = "0";
      (p.stack || []).forEach(function (s) {
        stack.appendChild(el("span", "tag", s));
      });
      footer.appendChild(stack);

      if (p.demoUrl || p.github) {
        var links = el("div", "project-links");
        if (p.demoUrl) {
          var demoLink = el("a", "btn btn-sm btn-primary", p.demoLabel || "Открыть демо ↗");
          demoLink.href = p.demoUrl;
          demoLink.target = "_blank";
          demoLink.rel = "noopener";
          links.appendChild(demoLink);
        }
        if (p.github) {
          var link = el("a", "project-link", "GitHub ↗");
          link.href = p.github;
          link.target = "_blank";
          link.rel = "noopener";
          links.appendChild(link);
        }
        footer.appendChild(links);
      }
      card.appendChild(footer);
      grid.appendChild(card);
    });
  }

  function buildBriefText() {
    if (state.wantDemo) {
      return (
        "Здравствуйте! Посмотрел демо «" + state.wantDemo.title + "» (" + state.wantDemo.niche + ").\n" +
        "Нужно: " + state.selectedTask + ".\n" +
        "Опишите коротко задачу, желаемый срок и есть ли макет/контент:"
      );
    }
    var map = {
      "Лендинг": "Здравствуйте! Нужен лендинг под ключ для бизнеса (ниша: …).\nЦель: заявки / запись / презентация. Срок и пожелания по примерам: …",
      "Интернет-магазин": "Здравствуйте! Нужен интернет-магазин (тематика: …, примерно … товаров).\nНужны ли фильтры, корзина, онлайн-оплата и доставка: …",
      "Вёрстка по Figma/PSD": "Здравствуйте! Нужно сверстать макет из Figma/PSD.\nКоличество страниц/блоков: …, срок: …, ссылка на макет: …",
      "Доработка / 152-ФЗ": "Здравствуйте! Нужна доработка сайта или проверка под 152-ФЗ.\nСсылка на сайт: …, что поправить: …",
      "Бот / Python": "Здравствуйте! Нужен Telegram-бот / скрипт автоматизации / обработка Excel.\nОпишите кратко, что нужно автоматизировать: …",
      "КОМПАС-3D": "Здравствуйте! Нужна 3D-модель, чертёж в КОМПАС-3D или расчёт в APM FEM.\nИсходные данные и срок: …"
    };
    return map[state.selectedTask] || "Здравствуйте! Хочу обсудить задачу: …";
  }

  function getSelectedKworkUrl() {
    var gigs = contacts.kworkGigs || {};
    var byTask = {
      "Лендинг": gigs.landing,
      "Интернет-магазин": gigs.shop,
      "Вёрстка по Figma/PSD": gigs.figma,
      "Доработка / 152-ФЗ": gigs.fixes
    };
    return byTask[state.selectedTask] || contacts.kwork || "";
  }

  function renderServices() {
    var grid = document.getElementById("servicesGrid");
    if (!grid) return;
    grid.innerHTML = "";

    services.forEach(function (s) {
      var card = el("article", "service-card");
      var meta = el("div", "service-meta");
      meta.appendChild(el("span", "service-price", s.price));
      meta.appendChild(el("span", "service-term", s.term));
      card.appendChild(meta);

      card.appendChild(el("h3", "", s.title));
      card.appendChild(el("p", "", s.desc));

      var ul = el("ul", "service-list");
      (s.bullets || []).forEach(function (b) {
        ul.appendChild(el("li", "", b));
      });
      card.appendChild(ul);

      var btn = el("button", "btn btn-sm btn-outline", "Выбрать задачу ↓");
      btn.type = "button";
      btn.addEventListener("click", function () {
        state.selectedTask = s.taskLabel;
        state.wantDemo = null;
        renderTaskChips();
        updateBriefAndChannels();
        var sec = document.getElementById("contact");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      });
      card.appendChild(btn);

      grid.appendChild(card);
    });
  }

  function renderTaskChips() {
    var wrap = document.getElementById("taskChips");
    if (!wrap) return;
    wrap.innerHTML = "";
    services.forEach(function (s) {
      var chip = el("button", "task-chip" + (state.selectedTask === s.taskLabel ? " active" : ""), s.taskLabel);
      chip.type = "button";
      chip.addEventListener("click", function () {
        state.selectedTask = s.taskLabel;
        state.wantDemo = null;
        renderTaskChips();
        updateBriefAndChannels();
      });
      wrap.appendChild(chip);
    });
  }

  function renderChannels(textForLink) {
    var list = document.getElementById("channelList");
    if (!list) return;
    list.innerHTML = "";
    var encoded = encodeURIComponent(textForLink || "");
    var hasPrimary = false;

    function addChannel(label, sub, href, isPrimary) {
      var a = el("a", "channel-btn" + (isPrimary ? " is-primary" : ""));
      a.href = href;
      if (href.indexOf("mailto:") !== 0) {
        a.target = "_blank";
        a.rel = "noopener";
      }
      var left = el("span", "", label);
      var right = el("small", "", sub);
      a.appendChild(left);
      a.appendChild(right);
      list.appendChild(a);
    }

    if (contacts.telegram) {
      var tgUser = String(contacts.telegram).replace(/^@/, "");
      addChannel("Telegram", "@" + tgUser, "https://t.me/" + encodeURIComponent(tgUser) + "?text=" + encoded, true);
      hasPrimary = true;
    }

    if (contacts.whatsapp) {
      var waNum = String(contacts.whatsapp).replace(/\D/g, "");
      if (waNum) {
        addChannel("WhatsApp", "Чат", "https://wa.me/" + waNum + "?text=" + encoded, !hasPrimary);
        hasPrimary = true;
      }
    }

    if (contacts.email) {
      var subj = encodeURIComponent("Запрос по проекту: " + state.selectedTask);
      addChannel("Почта", contacts.email, "mailto:" + contacts.email + "?subject=" + subj + "&body=" + encoded, !hasPrimary);
      hasPrimary = true;
    }

    var kworkUrl = getSelectedKworkUrl();
    if (kworkUrl) {
      addChannel("Заказать на Kwork", "Безопасная сделка", kworkUrl, !hasPrimary);
    }

    if (contacts.github) {
      addChannel("GitHub", "Открытый код", contacts.github, false);
    }
  }

  function updateBriefAndChannels() {
    var ta = document.getElementById("briefText");
    var hint = document.getElementById("briefHint");
    var txt = buildBriefText();
    if (ta) ta.value = txt;
    if (hint) {
      hint.textContent = state.wantDemo
        ? "Подставлено демо: «" + state.wantDemo.title + "»"
        : "Можно дополнить своими деталями";
    }
    renderChannels(txt);
  }

  function initCopyBrief() {
    var btn = document.getElementById("copyBriefBtn");
    var ta = document.getElementById("briefText");
    var status = document.getElementById("copyStatus");
    if (!btn || !ta) return;

    ta.addEventListener("input", function () {
      renderChannels(ta.value);
    });

    btn.addEventListener("click", function () {
      var text = ta.value;
      function done() {
        if (status) {
          status.textContent = "Скопировано ✓";
          setTimeout(function () { status.textContent = ""; }, 2600);
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          ta.select();
          try { document.execCommand("copy"); } catch (_) {}
          done();
        });
      } else {
        ta.select();
        try { document.execCommand("copy"); } catch (_) {}
        done();
      }
    });
  }

  applyIdentity();
  initTheme();
  initMenu();
  readInitialParams();
  updateCounts();
  initFilters();
  renderDemos();
  renderProjects();
  initLightbox();
  renderServices();
  renderTaskChips();
  updateBriefAndChannels();
  initCopyBrief();
})();
