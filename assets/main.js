/* The Korean Table — site behaviour
   Vanilla JS, no dependencies.

   SITE_ARTICLES is the single source for search, topic counts, the
   "Latest guides" list and the auto-filled "Related" grid at the foot of
   every article. To publish a new guide: add its HTML file under
   articles/ and add one entry here. Older articles pick it up
   automatically — no need to edit their related sections. */

(function () {
  'use strict';

  var SITE_ARTICLES = [
    {
      slug: 'korean-jorim-jjim-bokkeum-home-cooking-guide.html',
      category: 'homecooking',
      categoryLabel: 'Home Cooking',
      kicker: 'The braise and the stir-fry',
      title: 'Korean Braised Dishes & Stir-Fries (Jorim, Jjim & Bokkeum): A Home Cook\'s Guide to Jeyuk-bokkeum, Galbi-jjim, Dak-galbi, Godeungeo-jorim, Jangjorim & Gamja-jorim',
      shortTitle: 'Korean braised dishes & stir-fries (jorim, jjim & bokkeum): jeyuk-bokkeum, galbi-jjim, dak-galbi, godeungeo-jorim, jangjorim & gamja-jorim',
      excerpt: 'How jorim, jjim and bokkeum differ — water, heat and time — then jeyuk-bokkeum, galbi-jjim, dak-galbi, godeungeo-jorim, jangjorim and gamja-jorim with workable sauce ratios, dubu-jorim, eomuk-bokkeum and myeolchi-bokkeum, troubleshooting, storage, allergen checks and plant-based swaps.',
      image: 'images/galbijjim-braised-short-ribs.webp',
      imageAlt: 'A dark bowl of galbi-jjim — braised beef short ribs in a glossy soy broth with chestnut, jujube, pine nuts and sliced scallion',
      date: '2027-01-02T17:30:00+09:00',
      displayDate: '2 January 2027',
      readTime: '20 min read'
    },
    {
      slug: 'korean-aromatics-chilis-vinegars-sweeteners-pantry-guide.html',
      category: 'pantry',
      categoryLabel: 'Pantry',
      kicker: 'The second shelf',
      title: 'Korean Aromatics, Chilis, Vinegars & Sweeteners Pantry Guide: Gochugaru, Maesil-cheong, Oligodang, Saeujeot & Perilla',
      shortTitle: 'Korean aromatics, chilis, vinegars & sweeteners pantry guide: gochugaru, maesil-cheong, oligodang, saeujeot & perilla',
      excerpt: 'The second Korean pantry shelf decoded — gochugaru grades and chilli swaps, garlic, ginger, scallion and onion prep, perilla seeds and perilla oil versus sesame oil, maesil-cheong, oligodang, mulyeot and jocheong, brown rice, apple and makgeolli vinegars, saeujeot, myeolchi and kkanari aekjeot — with storage, allergen checks and vegan swaps.',
      image: 'images/gochugaru-plate.webp',
      imageAlt: 'A white dish of gochugaru — coarse Korean red chilli flakes with visible seeds and pieces of dried chilli flesh — photographed from above',
      date: '2027-01-01T17:30:00+09:00',
      displayDate: '1 January 2027',
      readTime: '21 min read'
    },
    {
      slug: 'korean-noodle-mandu-dining-guide.html',
      category: 'dining',
      categoryLabel: 'Dining',
      kicker: 'The noodle counter',
      title: 'Korean Noodle & Mandu Shops (Kalguksu, Naengmyeon, Jajangmyeon, Jjamppong & Mandu): How to Order, Customise & Dine Like a Local',
      shortTitle: 'Korean noodle & mandu shops: kalguksu, naengmyeon, jajangmyeon, jjamppong & mandu — how to order',
      excerpt: 'The four Korean noodle kitchens decoded — guksu-jip kalguksu and sujebi, naengmyeon-jip cold noodles with scissors, vinegar and mustard, Korean-Chinese jajangmyeon and jjamppong, and steamed, boiled or fried mandu — with kiosk and table ordering, self-service, solo dining, paying, phrases and allergy checks.',
      image: 'images/kalguksu-noodle-bowl.webp',
      imageAlt: 'A white bowl of kalguksu — knife-cut wheat noodles in a pale anchovy broth with zucchini, scallion and shredded gim — on a wooden table',
      date: '2026-12-31T17:30:00+09:00',
      displayDate: '31 December 2026',
      readTime: '17 min read'
    },
    {
      slug: 'korean-holiday-seasonal-food-culture-guide.html',
      category: 'culture',
      categoryLabel: 'Culture',
      kicker: 'The holiday table',
      title: 'Korean Holiday & Seasonal Foods: Tteokguk, Songpyeon, Patjuk, Samgyetang & Celebration Tables',
      shortTitle: 'Korean holiday & seasonal foods: tteokguk, songpyeon, patjuk, samgyetang & celebration tables',
      excerpt: 'The Korean food year, festival by festival — Seollal tteokguk and mandu, Jeongwol Daeboreum ogokbap, bureom and namul, Chuseok songpyeon and charye, Dongji patjuk, Sambok samgyetang and naengmyeon, birthday miyeokguk and dol tables — with seasonal tables, regional variations, etiquette and allergy checks.',
      image: 'images/tteokguk-new-year-soup.webp',
      imageAlt: 'A white bowl of tteokguk — oval slices of rice cake in a clear beef broth topped with shredded yellow egg garnish, white egg ribbons, gim strips and a slice of beef — on a red lacquered table',
      date: '2026-12-30T17:30:00+09:00',
      displayDate: '30 December 2026',
      readTime: '16 min read'
    },
    {
      slug: 'korean-jeon-pajeon-kimchijeon-home-cooking-guide.html',
      category: 'homecooking',
      categoryLabel: 'Home Cooking',
      kicker: 'The frying pan',
      title: 'Korean Savory Pancakes (Jeon & Pajeon): A Home Cook\'s Guide to Batter Ratios, Kimchijeon, Haemul Pajeon & Crispy Frying',
      shortTitle: 'Korean savory pancakes (jeon & pajeon): batter ratios, kimchijeon, haemul pajeon & crispy frying',
      excerpt: 'How jeon, pajeon and buchimgae differ, the batter ratios for buchimgaru, flour, starch and ice water, then kimchijeon, haemul pajeon, hobakjeon, kkaennipjeon, gochujeon, gamjajeon and donggeurangttaeng — with pan heat, cho-ganjang dipping sauce, storing and reheating, and gluten-free and plant-based swaps.',
      image: 'images/kimchijeon-kimchi-pancake.webp',
      imageAlt: 'A round, red-orange kimchi pancake (kimchijeon) on a white plate with a small bowl of soy dipping sauce in the centre, set on a wooden table',
      date: '2026-12-29T17:30:00+09:00',
      displayDate: '29 December 2026',
      readTime: '17 min read'
    },
    {
      slug: 'korean-rice-noodles-seaweed-pantry-guide.html',
      category: 'pantry',
      categoryLabel: 'Pantry',
      kicker: 'The dry shelf',
      title: 'Korean Rice, Noodles & Seaweed Pantry Guide: Short-Grain Rice, Dangmyeon, Ramyeon, Gim & Dashima',
      shortTitle: 'Korean rice, noodles & seaweed pantry guide: ssal, dangmyeon, ramyeon, gim & dashima',
      excerpt: 'The dry side of a Korean pantry — short-grain rice, black and mixed grains, dangmyeon, somyeon, kalguksu and naengmyeon noodles, packet ramyeon, dried dashima, myeolchi and shiitake broth bases, gim and miyeok — with how to read the labels, how to store each one, and the gluten and allergy checks worth making.',
      image: 'images/short-grain-rice-japonica.webp',
      imageAlt: 'A small pile of raw short-grain japonica rice on a white surface, grains scattered around it',
      date: '2026-12-28T17:30:00+09:00',
      displayDate: '28 December 2026',
      readTime: '18 min read'
    },
    {
      slug: 'korean-street-food-pojangmacha-market-dining-guide.html',
      category: 'dining',
      categoryLabel: 'Dining',
      kicker: 'The street table',
      title: 'Korean Street Food, Market Alleys & Pojangmacha: How to Order, Pay & Eat Like a Local',
      shortTitle: 'Korean street food, market alleys & pojangmacha: how to order, pay and eat',
      excerpt: 'The three kinds of Korean street food — market food alleys, pojangmacha tent bars and night-market stalls — plus a dish-by-dish guide to tteokbokki, eomuk, sundae, twigim, gimbap, bindaetteok, hotteok and dak-kkochi, how to order and pay, the cup and skewer etiquette, hygiene signals and dietary checks.',
      image: 'images/chilseong-pojangmacha-street.webp',
      imageAlt: 'A row of tented pojangmacha food stalls glowing along a wet street at night in Chilseong Market, with reflections on the road',
      date: '2026-12-27T17:30:00+09:00',
      displayDate: '27 December 2026',
      readTime: '19 min read'
    },
    {
      slug: 'korean-banchan-culture-table-etiquette.html',
      category: 'culture',
      categoryLabel: 'Culture',
      kicker: 'The shared table',
      title: 'Banchan Culture & Korean Table Etiquette: How Side Dishes, Chopsticks, Spoons & Shared Meals Work',
      shortTitle: 'Banchan culture & Korean table etiquette: the shared table, decoded',
      excerpt: 'What banchan are and how the side-dish families differ — kimchi, namul, jorim, jangajji, jeon — plus the rules of sujeo, shared stews and dishes, refills, elders first, pouring a drink, restaurant versus home, and what to check for allergies and plant-based diets.',
      image: 'images/banchan-small-bowls.webp',
      imageAlt: 'A table of small white bowls filled with Korean banchan: kimchi, seasoned greens, pickled radish, cucumber and chilli side dishes',
      date: '2026-12-26T17:30:00+09:00',
      displayDate: '26 December 2026',
      readTime: '14 min read'
    },
    {
      slug: 'korean-jjigae-guide-kimchi-doenjang-sundubu.html',
      category: 'homecooking',
      categoryLabel: 'Home Cooking',
      kicker: 'Three stews, one method',
      title: 'Kimchi, Doenjang & Sundubu Jjigae: A Home Cook\'s Guide to Korean Stews',
      shortTitle: 'Kimchi, doenjang & sundubu jjigae: a home cook\'s guide',
      excerpt: 'How kimchi-jjigae, doenjang-jjigae and sundubu-jjigae are built: anchovy-kelp stock or rice water, the fermentation each one wants, how the heat and timing change, which tofu to use, and a ttukbaegi versus a pot for four.',
      image: 'images/jjigae-doenjang-ttukbaegi.webp',
      imageAlt: 'A dark ttukbaegi earthenware pot of doenjang jjigae with tofu cubes, zucchini and a red chili on a woven mat',
      date: '2026-12-24T17:30:00+09:00',
      displayDate: '24 December 2026',
      readTime: '11 min read'
    },
    {
      slug: 'korean-pantry-guide-gochujang-doenjang-ganjang-sesame-oil.html',
      category: 'pantry',
      categoryLabel: 'Pantry',
      kicker: 'The four pillars',
      title: 'Essential Korean Pantry Guide: Gochujang, Doenjang, Ganjang & Sesame Oil',
      shortTitle: 'The essential Korean pantry: four jars and a bottle',
      excerpt: 'What gochujang, doenjang, ganjang and toasted sesame oil actually are, how the labels differ, how to store each one, what to cook first, and what to reach for when you cannot find them.',
      image: 'images/jangdokdae-hanok-jars.webp',
      imageAlt: 'Onggi fermentation jars lined up beside a traditional Korean hanok wall under a yellow ginkgo tree',
      date: '2026-12-24T15:00:00+09:00',
      displayDate: '24 December 2026',
      readTime: '13 min read'
    },
    {
      slug: 'ordering-korean-bbq-traditional-restaurant.html',
      category: 'dining',
      categoryLabel: 'Dining',
      kicker: 'Order like a regular',
      title: 'Ordering at a Korean BBQ & Traditional Restaurant: The Complete Guide',
      shortTitle: 'How to order at a Korean BBQ & traditional restaurant',
      excerpt: 'The cuts to order, how the grill works, what the call button really means, banchan refill rules, honbap for solo diners, paying without a tip, and the phrases that get you what you want.',
      image: 'images/bbq-table-grill-spread.webp',
      imageAlt: 'A tabletop grill set with raw samgyeopsal pork belly, mushrooms, kimchi and banchan side dishes in Seoul',
      date: '2026-12-24T09:00:00+09:00',
      displayDate: '24 December 2026',
      readTime: '13 min read'
    }
  ];

  var PAGES = [
    { title: 'About The Korean Table and our editorial policy', categoryLabel: 'About', url: 'about.html', excerpt: 'Who writes this, how we choose topics, what we will not do.' },
    { title: 'Contact the editors', categoryLabel: 'Contact', url: 'contact.html', excerpt: 'Corrections, questions, press and partnerships.' },
    { title: 'Privacy policy, cookies and advertising', categoryLabel: 'Legal', url: 'privacy.html', excerpt: 'How we handle data and advertising cookies.' }
  ];

  var root = document.body.getAttribute('data-root') || '';

  /* ---------- Seoul clock ---------- */
  var clocks = document.querySelectorAll('[data-clock]');
  function tickClock() {
    if (!clocks.length) return;
    var now = new Date();
    var time;
    try {
      time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
    } catch (e) {
      time = now.toTimeString().slice(0, 5);
    }
    clocks.forEach(function (el) {
      var isFooter = el.classList.contains('foot__clock');
      el.textContent = (isFooter ? 'Seoul ' : '') + time + ' KST';
    });
  }
  tickClock();
  setInterval(tickClock, 30000);

  /* ---------- Sticky header ---------- */
  var head = document.getElementById('siteHead');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Helpers ---------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function articleUrl(item) {
    return root + 'articles/' + item.slug;
  }

  function byNewest(a, b) {
    return new Date(b.date) - new Date(a.date);
  }

  /* ---------- Topic counts & guide counts ---------- */
  document.querySelectorAll('[data-topic-count]').forEach(function (el) {
    var cat = el.getAttribute('data-topic-count');
    var n = SITE_ARTICLES.filter(function (a) { return a.category === cat; }).length;
    el.textContent = n < 10 ? '0' + n : String(n);
  });
  document.querySelectorAll('[data-guide-count]').forEach(function (el) {
    var n = SITE_ARTICLES.length;
    var words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven'];
    el.textContent = n < words.length ? words[n] : String(n);
  });

  /* ---------- "Latest guides" lists (data-latest-list) ---------- */
  document.querySelectorAll('[data-latest-list]').forEach(function (list) {
    var limit = parseInt(list.getAttribute('data-limit') || '3', 10);
    var current = (window.location.pathname.split('/').pop() || '').toLowerCase();
    var items = SITE_ARTICLES.slice().sort(byNewest).filter(function (a) {
      return a.slug.toLowerCase() !== current;
    });
    if (!items.length) items = SITE_ARTICLES.slice().sort(byNewest);
    items = items.slice(0, limit);
    list.innerHTML = items.map(function (item, i) {
      var num = (i + 1) < 10 ? '0' + (i + 1) : String(i + 1);
      return '<li><span>' + num + '</span><a href="' + articleUrl(item) + '">' +
        escapeHtml(item.shortTitle || item.title) + '</a></li>';
    }).join('');
  });

  /* ---------- Auto-filled related grid (data-related-auto) ----------
     Same-category guides come first, then the newest remaining guides,
     never the article being read, up to data-limit (default 3). */
  document.querySelectorAll('[data-related-auto]').forEach(function (grid) {
    var limit = parseInt(grid.getAttribute('data-limit') || '3', 10);
    var current = (grid.getAttribute('data-current') || window.location.pathname.split('/').pop() || '').toLowerCase();
    var cat = (grid.getAttribute('data-category') || '').toLowerCase();

    var pool = SITE_ARTICLES.slice().filter(function (a) {
      return a.slug.toLowerCase() !== current;
    });
    var same = pool.filter(function (a) { return a.category === cat; }).sort(byNewest);
    var rest = pool.filter(function (a) { return a.category !== cat; }).sort(byNewest);
    var picked = same.concat(rest).slice(0, limit);

    if (!picked.length) {
      grid.innerHTML = '<p class="related__empty">New guides are on the way — browse every topic from the <a href="' + root + 'index.html#notes">index</a>.</p>';
      return;
    }
    grid.innerHTML = picked.map(function (item) {
      return '<article class="note-card">' +
        '<a href="' + articleUrl(item) + '">' +
          '<div class="note-card__media">' +
            '<img src="' + root + escapeHtml(item.image) + '" alt="' + escapeHtml(item.imageAlt) + '" width="1600" height="1067" loading="lazy">' +
            '<span class="note-card__tag">' + escapeHtml(item.categoryLabel) + '</span>' +
          '</div>' +
          '<div class="note-card__body">' +
            '<span class="meta">' + escapeHtml(item.displayDate) + ' · ' + escapeHtml(item.readTime) + '</span>' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
          '</div>' +
        '</a>' +
      '</article>';
    }).join('');
  });

  /* ---------- Overlay, search and menu ---------- */
  var overlay = document.querySelector('[data-overlay]');
  var searchPanel = document.getElementById('searchPanel');
  var menuPanel = document.getElementById('menuPanel');
  var searchInput = document.getElementById('searchInput');
  var searchResults = document.getElementById('searchResults');

  var searchIndex = SITE_ARTICLES.map(function (a) {
    return {
      title: a.title,
      category: a.categoryLabel,
      url: articleUrl(a),
      excerpt: a.excerpt
    };
  }).concat(PAGES.map(function (p) {
    return { title: p.title, category: p.categoryLabel, url: root + p.url, excerpt: p.excerpt };
  }));

  function lockBody(locked) {
    document.body.classList.toggle('is-locked', locked);
  }

  function closeAll() {
    if (searchPanel) {
      searchPanel.classList.remove('is-open');
      searchPanel.setAttribute('aria-hidden', 'true');
    }
    if (menuPanel) {
      menuPanel.classList.remove('is-open');
      menuPanel.setAttribute('aria-hidden', 'true');
    }
    if (overlay) overlay.classList.remove('is-open');
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openSearch() {
    if (!searchPanel) return;
    closeAll();
    searchPanel.classList.add('is-open');
    searchPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    renderResults('');
    window.setTimeout(function () { if (searchInput) searchInput.focus(); }, 260);
  }

  function openMenu() {
    if (!menuPanel) return;
    closeAll();
    menuPanel.classList.add('is-open');
    menuPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function renderResults(query) {
    if (!searchResults) return;
    var q = (query || '').trim().toLowerCase();
    var matches = searchIndex.filter(function (item) {
      if (!q) return true;
      return (item.title + ' ' + item.category + ' ' + item.excerpt).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">Nothing for “' + escapeHtml(query) + '” yet. Try “bbq”, “gochujang”, “banchan” or “doenjang”.</p>';
      return;
    }
    searchResults.innerHTML = matches.map(function (item) {
      return '<div class="search-result"><a href="' + item.url + '">' +
        '<h4>' + escapeHtml(item.title) + '</h4>' +
        '<p>' + escapeHtml(item.excerpt) + '</p>' +
        '<span>' + escapeHtml(item.category) + '</span>' +
        '</a></div>';
    }).join('');
  }

  document.querySelectorAll('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', openSearch);
  });
  document.querySelectorAll('[data-search-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  document.querySelectorAll('[data-menu-open]').forEach(function (btn) {
    btn.addEventListener('click', openMenu);
  });
  document.querySelectorAll('[data-menu-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  if (overlay) overlay.addEventListener('click', closeAll);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () { renderResults(this.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = searchResults && searchResults.querySelector('a');
        if (first) window.location.href = first.getAttribute('href');
      }
    });
    renderResults('');
  }

  /* ---------- Category filter: tabs, ?cat= links and the header menu ---------- */
  var FILTERS = ['all', 'dining', 'pantry', 'homecooking', 'culture'];
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-filter]'));
  var notesGrid = document.getElementById('notesGrid');
  var noteCards = Array.prototype.slice.call(document.querySelectorAll('#notesGrid [data-category]'));
  var notesSection = document.getElementById('notes');

  function samePage(pathname) {
    var norm = function (p) {
      p = String(p || '').replace(/\/index\.html$/, '/');
      return p === '' ? '/' : p;
    };
    return norm(pathname) === norm(window.location.pathname);
  }

  function setFilter(filter, updateUrl) {
    if (FILTERS.indexOf(filter) === -1) filter = 'all';
    if (!tabs.length) return;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-filter') === filter;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var shown = 0;
    noteCards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.hidden = !match;
      if (match) shown++;
    });
    if (notesGrid) {
      var empty = notesGrid.querySelector('.empty-state');
      if (!shown) {
        if (!empty) {
          empty = document.createElement('p');
          empty.className = 'empty-state';
          empty.textContent = 'New guides in this section are on the way — the editors are working on them now.';
          notesGrid.appendChild(empty);
        }
      } else if (empty && empty.parentNode) {
        empty.parentNode.removeChild(empty);
      }
    }
    if (updateUrl && window.history && history.replaceState) {
      var url = window.location.pathname +
        (filter === 'all' ? '' : '?cat=' + filter) + (window.location.hash || '');
      try { history.replaceState(null, '', url); } catch (e) {}
    }
  }

  function scrollToNotes() {
    if (!notesSection) return;
    var offset = notesSection.getBoundingClientRect().top + window.pageYOffset -
      (head ? head.offsetHeight : 0) - 10;
    window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  }

  if (tabs.length) {
    var initialCat = '';
    try {
      initialCat = (new URLSearchParams(window.location.search).get('cat') || '').toLowerCase();
    } catch (e) {
      initialCat = '';
    }
    if (initialCat) setFilter(initialCat, false);

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setFilter(tab.getAttribute('data-filter'), true);
      });
    });

    /* Header and mobile-menu topic links point at index.html?cat=…#notes.
       On the homepage, switch the filter in place instead of reloading. */
    document.addEventListener('click', function (e) {
      var node = e.target;
      while (node && node !== document && node.tagName !== 'A') node = node.parentNode;
      if (!node || node.tagName !== 'A') return;
      var href = node.getAttribute('href') || '';
      if (href.indexOf('cat=') === -1) return;
      var url;
      try {
        url = new URL(href, window.location.href);
      } catch (err) {
        return;
      }
      if (!samePage(url.pathname)) return;
      var cat = (url.searchParams.get('cat') || '').toLowerCase();
      if (!cat) return;
      e.preventDefault();
      closeAll();
      setFilter(cat, false);
      if (url.hash === '#notes' || !url.hash) scrollToNotes();
      if (window.history && history.replaceState) {
        try {
          history.replaceState(null, '', window.location.pathname + '?cat=' + cat + '#notes');
        } catch (err2) {}
      }
    });
  }

  /* ---------- Reading progress ---------- */
  var progress = document.querySelector('.progress');
  if (progress) {
    var updateProgress = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  /* ---------- Table of contents highlight ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length) {
    var targets = tocLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);

    if (targets.length && 'IntersectionObserver' in window) {
      var tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
      targets.forEach(function (t) { tocObserver.observe(t); });
    }
  }

  /* ---------- Share buttons ---------- */
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-share');
      var url = window.location.href;
      var title = document.title;
      if (type === 'copy') {
        var done = function () {
          var original = btn.getAttribute('aria-label');
          btn.setAttribute('aria-label', 'Link copied');
          btn.classList.add('is-copied');
          window.setTimeout(function () {
            btn.setAttribute('aria-label', original);
            btn.classList.remove('is-copied');
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, done);
        } else {
          var tmp = document.createElement('textarea');
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(tmp);
          done();
        }
      } else if (type === 'x') {
        window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'facebook') {
        window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'email') {
        window.location.href = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url);
      }
    });
  });

  /* ---------- Contact form (composes an email) ---------- */
  var contactForm = document.querySelector('[data-contact]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = contactForm.querySelector('.form-status');
      var name = (contactForm.querySelector('[name="name"]') || {}).value || '';
      var email = (contactForm.querySelector('[name="email"]') || {}).value || '';
      var topic = (contactForm.querySelector('[name="topic"]') || {}).value || 'General';
      var message = (contactForm.querySelector('[name="message"]') || {}).value || '';
      if (!name.trim() || !message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        if (status) {
          status.textContent = 'Please add your name, a valid email and a message.';
          status.classList.add('is-error');
        }
        return;
      }
      var body = 'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\n' + message;
      window.location.href = 'mailto:hello@thekoreantable.com?subject=' +
        encodeURIComponent('[The Korean Table] ' + topic) + '&body=' + encodeURIComponent(body);
      if (status) {
        status.classList.remove('is-error');
        status.textContent = 'Your email app should open with the message ready — press send and it reaches us.';
      }
    });
  }
})();
