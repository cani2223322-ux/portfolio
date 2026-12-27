/*
 * Данные витрины портфолио:
 * - demos: 12 живых демо-сайтов
 * - projects: 3 реальных софт- и веб-проекта
 * - services: 6 направлений услуг с ориентирами цен
 */
window.PORTFOLIO_DATA = {
  demos: [
    {
      slug: "ava-center",
      title: "AVA Center",
      niche: "Детейлинг-центр / автосервис",
      categories: ["services", "psd"],
      badge: "Вёрстка по PSD",
      kind: "Вёрстка по PSD",
      summary: "Многосекционная главная страница по PSD-макету: интерактивные точки услуг на авто, каталог направлений, слайдер новостей, карта и адаптив под телефоны.",
      features: ["БЭМ и чистый CSS", "Точки на авто", "Бургер без JS"],
      preview: "assets/previews/ava-center.webp",
      url: "demos/ava-center/index.html"
    },
    {
      slug: "stom",
      title: "Белая линия",
      niche: "Стоматологическая клиника",
      categories: ["services"],
      badge: "Лендинг",
      kind: "Демо-концепт",
      summary: "Светлый продающий сайт клиники с прайсом и описанием процедур, карточками врачей, этапами лечения, отзывами, FAQ и формой записи.",
      features: ["Врачи и этапы", "FAQ-аккордеон", "152-ФЗ"],
      preview: "assets/previews/stom.webp",
      url: "demos/stom/index.html"
    },
    {
      slug: "remont",
      title: "Квадрат",
      niche: "Ремонт квартир под ключ",
      categories: ["services"],
      badge: "Лендинг + калькулятор",
      kind: "Демо-концепт",
      summary: "Сайт строительной бригады с интерактивным калькулятором стоимости по площади и типу ремонта, пакетами работ, примерами и заявкой на замер.",
      features: ["Калькулятор сметы", "Пакеты работ", "152-ФЗ"],
      preview: "assets/previews/remont.webp",
      url: "demos/remont/index.html"
    },
    {
      slug: "fit",
      title: "PULSE",
      niche: "Фитнес-клуб и студия",
      categories: ["services"],
      badge: "Лендинг",
      kind: "Демо-концепт",
      summary: "Динамичный лендинг фитнес-клуба: направления тренировок, расписание с переключением, тарифы абонементов, тренеры и запись на пробное занятие.",
      features: ["Расписание", "Тарифы", "Адаптив"],
      preview: "assets/previews/fit.webp",
      url: "demos/fit/index.html"
    },
    {
      slug: "shkola",
      title: "КодСтарт",
      niche: "Онлайн-школа и курсы",
      categories: ["services"],
      badge: "Лендинг",
      kind: "Демо-концепт",
      summary: "Образовательный лендинг для набора на курс: программа по модулям, навыки выпускника, форматы обучения, отзывы студентов и запись на поток.",
      features: ["Программа курса", "Тарифы обучения", "152-ФЗ"],
      preview: "assets/previews/shkola.webp",
      url: "demos/shkola/index.html"
    },
    {
      slug: "kofe",
      title: "Зерно и пар",
      niche: "Кофейня-пекарня",
      categories: ["catalog"],
      badge: "Визитка",
      kind: "Демо-концепт",
      summary: "Атмосферный сайт-визитка для локального заведения: история бренда, интерактивное меню напитков и выпечки, фотогалерея, график и адрес.",
      features: ["Интерактивное меню", "Тёплая типографика", "Мобильный фокус"],
      preview: "assets/previews/kofe.webp",
      url: "demos/kofe/index.html"
    },
    {
      slug: "kottedzhi",
      title: "Сосновый берег",
      niche: "Коттеджный посёлок / недвижимость",
      categories: ["catalog"],
      badge: "Сайт-каталог",
      kind: "Демо-концепт",
      summary: "Прототип сайта-каталога земельных участков: быстрый подбор, карточки с ценой за сотку и коммуникациями, схема расположения и запись на просмотр.",
      features: ["Каталог участков", "Карта-схема", "152-ФЗ"],
      preview: "assets/previews/kottedzhi.webp",
      url: "demos/kottedzhi/index.html"
    },
    {
      slug: "shop",
      title: "LUMA",
      niche: "Магазин косметики",
      categories: ["shops"],
      badge: "Интернет-магазин",
      kind: "Демо-концепт",
      summary: "Лёгкая витрина натуральной косметики: категории, фильтрация каталога, быстрый просмотр состава и объёма, рабочая корзина и оформление заказа.",
      features: ["Фильтры каталога", "Быстрый просмотр", "Рабочая корзина"],
      preview: "assets/previews/shop.webp",
      url: "demos/shop/index.html"
    },
    {
      slug: "shop-odezhda",
      title: "NORDA",
      niche: "Магазин одежды",
      categories: ["shops"],
      badge: "Интернет-магазин",
      kind: "Демо-концепт",
      summary: "Магазин базовой одежды в минималистичном стиле: поиск и сортировка, выбор размеров и цветов в быстром просмотре, корзина с расчётом заказа.",
      features: ["Размеры и цвета", "Поиск и сортировка", "Корзина"],
      preview: "assets/previews/shop-odezhda.webp",
      url: "demos/shop-odezhda/index.html"
    },
    {
      slug: "shop-dom",
      title: "Очаг",
      niche: "Товары для дома и керамика",
      categories: ["shops"],
      badge: "Интернет-магазин",
      kind: "Демо-концепт",
      summary: "Уютный магазин декора, свечей и текстиля: подбор по комнатам, готовые наборы, избранное, быстрый просмотр карточки и корзина.",
      features: ["Подбор по комнатам", "Избранное и наборы", "Корзина"],
      preview: "assets/previews/shop-dom.webp",
      url: "demos/shop-dom/index.html"
    },
    {
      slug: "shop-tech",
      title: "VOLTA",
      niche: "Электроника и аудио",
      categories: ["shops"],
      badge: "Интернет-магазин",
      kind: "Демо-концепт",
      summary: "Технологичный магазин гаджетов: фильтрация по категориям, таблица сравнения характеристик товаров, быстрый просмотр и оформление с согласием на ПДн.",
      features: ["Сравнение товаров", "Быстрый просмотр", "Фильтры"],
      preview: "assets/previews/shop-tech.webp",
      url: "demos/shop-tech/index.html"
    },
    {
      slug: "shop-cvety",
      title: "Пион и мята",
      niche: "Цветочная мастерская",
      categories: ["shops"],
      badge: "Интернет-магазин",
      kind: "Демо-концепт",
      summary: "Магазин букетов с доставкой: фильтр по поводам, выбор размера S/M/L, открытка к заказу, доставка ко времени, подписка без автопродления и промокод.",
      features: ["Размеры S/M/L", "Поводы и промокод", "Без автопродления"],
      preview: "assets/previews/shop-cvety.webp",
      url: "demos/shop-cvety/index.html"
    }
  ],

  projects: [
    {
      id: "silicon-age",
      title: "Silicon Age: вики-справочник и калькулятор производства",
      tag: "Веб-инструмент + Java",
      summary: "Многостраничный сайт большого технического мода для Minecraft на двух языках (RU/EN): 175+ статей, поиск с исправлением опечаток, галерея и онлайн-калькулятор, который строит дерево крафта до сырья с расчётом времени и энергии машин.",
      stack: ["HTML/CSS/JS", "RU/EN", "Поиск", "Калькулятор"],
      github: "https://github.com/cani2223322-ux/SiliconAge",
      images: [
        {
          src: "assets/previews/proj-sa-index.webp",
          caption: "Главная страница сайта-справочника Silicon Age"
        },
        {
          src: "assets/previews/proj-sa-calc.webp",
          caption: "Онлайн-калькулятор производства с деревом крафта"
        }
      ]
    },
    {
      id: "berloga",
      title: "Мессенджер «Берлога» для Android и Windows",
      tag: "Кроссплатформенное приложение",
      summary: "Собственный мессенджер на общем коде для двух платформ: личные и групповые чаты, голосовые сообщения, файлы, реакции, ответы, папки и архив, сквозное шифрование переписки, 5 тем оформления и встроенное автообновление.",
      stack: ["Kotlin Multiplatform", "Compose", "Android", "Windows"],
      github: "",
      images: [
        {
          src: "assets/previews/proj-berloga-chats.webp",
          caption: "Список чатов, папки и навигация «Берлоги»"
        },
        {
          src: "assets/previews/proj-berloga-chat.webp",
          caption: "Экран переписки с реакциями и голосовыми"
        },
        {
          src: "assets/previews/proj-berloga-themes.webp",
          caption: "Выбор из 5 встроенных тем оформления"
        }
      ]
    },
    {
      id: "shron",
      title: "«Схрон» — личное файловое облако",
      tag: "Веб-сервис",
      summary: "Самостоятельный веб-сервис хранения и выдачи файлов: структура папок, ссылки с историей версий, загрузка больших файлов, резервные копии, журнал действий и разграничение прав администраторов.",
      stack: ["Веб-интерфейс", "Версионность", "Бэкапы", "Логи"],
      github: "",
      images: [
        {
          src: "assets/previews/proj-shron.webp",
          caption: "Главный экран файлового облака «Схрон»"
        }
      ]
    },
    {
      id: "zapret-ui",
      title: "Zapret UI — нативное Windows-приложение на Rust",
      tag: "Desktop GUI · Rust",
      summary: "Нативный Windows-клиент на Rust (egui / eframe + DirectX 12) без Microsoft Edge и WebView2: кастомный тёмный интерфейс с 4 вкладками, автоподбор из 24 сетевых профилей с замером пинга, умный системный трей, диагностика системы в 1 клик, проверка целостности SHA-256, автообновление с криптоподписью Ed25519 и NSIS-установщик.",
      stack: ["Rust", "egui / DirectX 12", "Win32 API", "Ed25519"],
      demoUrl: "demos/zapret-ui/index.html",
      demoLabel: "Покликать меню ↗",
      github: "https://github.com/cani2223322-ux/zapret-ui",
      images: [
        {
          src: "assets/previews/proj-zapret-home.webp",
          caption: "Zapret UI — главный экран с кнопкой питания и автоподбором"
        },
        {
          src: "assets/previews/proj-zapret-filters.webp",
          caption: "Zapret UI — вкладка фильтров и режимов UDP"
        },
        {
          src: "assets/previews/proj-zapret-tools.webp",
          caption: "Zapret UI — автозапуск, диагностика и лог движка"
        }
      ]
    }
  ],

  services: [
    {
      id: "landing",
      title: "Лендинг под ключ",
      price: "от 5 000 ₽",
      term: "3–5 дней",
      desc: "Уникальный адаптивный дизайн, быстрый код без лишних плагинов, формы заявок в Telegram или на почту, интерактивные калькуляторы и базовое SEO.",
      bullets: ["Согласование первого экрана заранее", "Адаптив 360–1920 px", "Чисто по 152-ФЗ"],
      kworkKey: "landing",
      taskLabel: "Лендинг"
    },
    {
      id: "shop",
      title: "Интернет-магазин под ключ",
      price: "от 12 000 ₽",
      term: "7–14 дней",
      desc: "Витрина на WordPress + WooCommerce или лёгкий HTML/JS-каталог: фильтры, поиск, быстрый просмотр, корзина, уведомления о заказах и админка.",
      bullets: ["Карточки товаров и варианты", "Онлайн-оплата и доставка", "Инструкция по наполнению"],
      kworkKey: "shop",
      taskLabel: "Интернет-магазин"
    },
    {
      id: "figma",
      title: "Вёрстка по макету Figma / PSD",
      price: "от 3 000 ₽",
      term: "2–4 дня",
      desc: "Аккуратный перенос макета в код по БЭМ: адаптив даже если мобильной версии нет в дизайне, слайдеры, табы, модальные окна и оптимизация скорости.",
      bullets: ["Партнёрские условия для дизайнеров", "Локальные шрифты и WebP", "Кроссбраузерная проверка"],
      kworkKey: "figma",
      taskLabel: "Вёрстка по Figma/PSD"
    },
    {
      id: "fixes",
      title: "Доработка сайта и 152-ФЗ",
      price: "от 1 500 ₽",
      term: "1 день",
      desc: "Исправление поломанной мобильной версии, форм и стилей, ускорение загрузки, а также перенос Google Fonts локально, отдельные чекбоксы согласий и cookie-баннер.",
      bullets: ["Резервная копия перед правками", "Правки HTML/CSS/JS и WordPress", "Чек-лист по 6 ловушкам РФ"],
      kworkKey: "fixes",
      taskLabel: "Доработка / 152-ФЗ"
    },
    {
      id: "bots",
      title: "Telegram-боты, Python и Excel",
      price: "от 3 000 ₽",
      term: "2–5 дней",
      desc: "Боты приёма заявок и уведомлений, автоматизация рутины на Python, очистка и объединение таблиц Excel, аккуратные выгрузки из открытых и легальных API.",
      bullets: ["Понятная структура и инструкция", "Развёртывание на сервере", "Без серых схем и парсинга с баном"],
      kworkKey: "",
      taskLabel: "Бот / Python"
    },
    {
      id: "cad",
      title: "КОМПАС-3D и расчёты APM FEM",
      price: "от 2 000 ₽",
      term: "1–5 дней",
      desc: "3D-модели и сборки, рабочие и сборочные чертежи по ЕСКД со спецификациями, линейная статика, собственные частоты и теплопроводность в APM FEM.",
      bullets: ["КОМПАС-3D v19 + APM FEM", "Подготовка STL для печати", "Помощь с учебными и рабочими проектами"],
      kworkKey: "",
      taskLabel: "КОМПАС-3D"
    }
  ]
};
