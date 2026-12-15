(function () {
  'use strict';

  const FIGMA_BASE_URL =
    'https://www.figma.com/design/fAB5qB5m5oBtQgistfGxCc/Ui-Kit-UI---UX_Fiih';

  const PROTOTYPE_SCREENS = [
    {
      step: '01',
      category: 'pengunjung',
      categoryLabel: 'Pengunjung',
      title: 'Daftar Menu',
      src: 'assets/screens/Daftar%20Menu.png',
      objective:
        'Pengunjung dapat melihat katalog daftar menu (kopi & pastry) beserta harga dan langsung menuju halaman masuk pengelola.',
      toc: ['Tombol Masuk', 'Kartu Katalog Daftar Menu', 'Label Kategori Menu', 'Tautan Lihat Detail']
    },
    {
      step: '02',
      category: 'pengunjung',
      categoryLabel: 'Pengunjung',
      title: 'Detail Menu',
      src: 'assets/screens/Detail%20Menu.png',
      objective:
        'Pengunjung dapat melihat informasi lengkap menu mulai dari nama menu, harga, hingga foto produk sebelum kembali ke katalog.',
      toc: ['Nama Menu', 'Harga Menu', 'Gambar Menu', 'Tombol Kembali ke Katalog']
    },
    {
      step: '03',
      category: 'auth',
      categoryLabel: 'Autentikasi',
      title: 'Login',
      src: 'assets/screens/Login.png',
      objective:
        'Pengelola stand dapat masuk menggunakan email dan kata sandi akun StandApp atau berpindah ke halaman registrasi.',
      toc: ['Input Email', 'Input Kata Sandi', 'Tombol Masuk', 'Tombol Registrasi', 'Tombol Home']
    },
    {
      step: '04',
      category: 'auth',
      categoryLabel: 'Autentikasi',
      title: 'Registrasi',
      src: 'assets/screens/Registrasi.png',
      objective:
        'Pengelola baru dapat membuat akun untuk mulai mengatur cabang stand, daftar produk, dan akses pengguna.',
      toc: ['Input Email', 'Input Kata Sandi', 'Tombol Daftar', 'Tombol Masuk', 'Tombol Home']
    },
    {
      step: '05',
      category: 'admin',
      categoryLabel: 'Panel Pengelola',
      title: 'Dashboard',
      src: 'assets/screens/Dashboard.png',
      objective:
        'Pengelola dapat memantau data terkini: total stand, produk aktif, jumlah pengguna, kinerja mingguan, dan laporan terbaru.',
      toc: [
        'Kartu Ringkasan Statistik',
        'Grafik Kinerja Stand & Produk Terlaris',
        'Tombol Sidebar Pengguna / Produk / Stands',
        'Tombol Logout'
      ]
    },
    {
      step: '06',
      category: 'admin',
      categoryLabel: 'Panel Pengelola',
      title: 'Manajemen User',
      src: 'assets/screens/Manajemen%20User.png',
      objective:
        'Pengelola dapat melihat daftar akun staf, mengedit data pengguna, atau membuka form untuk menambahkan pengguna baru.',
      toc: ['Tombol Tambah Pengguna', 'Tabel Daftar User', 'Badge Jabatan', 'Navigasi Sidebar']
    },
    {
      step: '07',
      category: 'admin',
      categoryLabel: 'Panel Pengelola',
      title: 'Data Pengguna',
      src: 'assets/screens/Data%20Pengguna.png',
      objective:
        'Pengelola dapat melihat dan mengisi detail pengguna baru meliputi nama, jabatan, nomor telepon, dan alamat.',
      toc: ['Nama Pengguna', 'Jabatan Pengguna', 'No. Telpon Pengguna', 'Alamat Pengguna', 'Tombol Kembali']
    },
    {
      step: '08',
      category: 'admin',
      categoryLabel: 'Panel Pengelola',
      title: 'Manajemen Produk',
      src: 'assets/screens/Manajemen%20Produk.png',
      objective:
        'Pengelola dapat memantau daftar produk aktif, harga, indikator status stok berwarna, serta menambah atau mengubah produk.',
      toc: ['Tombol Tambah Produk', 'Tabel Daftar Produk', 'Badge Indikator Stok', 'Tombol Detail']
    },
    {
      step: '09',
      category: 'admin',
      categoryLabel: 'Panel Pengelola',
      title: 'Data Produk',
      src: 'assets/screens/Data%20Produk.png',
      objective:
        'Pengelola dapat melihat atau mengisi rincian produk berupa nama produk, harga, jumlah stok, dan deskripsi produk.',
      toc: ['Nama Produk', 'Harga Produk', 'Stok Produk', 'Deskripsi Produk', 'Tombol Kembali ke Daftar Produk']
    },
    {
      step: '10',
      category: 'admin',
      categoryLabel: 'Panel Pengelola',
      title: 'Manajemen Stand',
      src: 'assets/screens/Manajemen%20Stand.png',
      objective:
        'Pengelola dapat melihat daftar cabang stand terdaftar, mengedit detail stand, maupun menambahkan stand baru.',
      toc: ['Tombol Tambah Stand', 'Tabel Daftar Stand', 'Tombol Sidebar Dashboard / Pengguna / Produk', 'Tombol Logout']
    },
    {
      step: '11',
      category: 'admin',
      categoryLabel: 'Panel Pengelola',
      title: 'Data Stand',
      src: 'assets/screens/Data%20Stand.png',
      objective:
        'Pengelola dapat melihat dan mengisi detail informasi stand meliputi nama, nomor telepon, alamat, dan deskripsi.',
      toc: ['Nama Stand', 'No. Telpon Stand', 'Alamat Stand', 'Deskripsi Stand', 'Tombol Kembali ke Daftar Stands']
    }
  ];

  function filterScreens(screens, category) {
    if (!category || category === 'all') {
      return screens.slice();
    }
    const filtered = screens.filter((item) => item.category === category);
    return filtered.length ? filtered : screens.slice();
  }

  function clampIndex(index, length) {
    if (length <= 0) return 0;
    if (index < 0) return 0;
    if (index >= length) return length - 1;
    return index;
  }

  function stepIndex(current, delta, length) {
    if (length <= 0) return 0;
    return (((current + delta) % length) + length) % length;
  }

  function buildFigmaNodeUrl(nodeId) {
    return `${FIGMA_BASE_URL}?node-id=${encodeURIComponent(nodeId)}`;
  }

  function buildFigmaEmbedUrl(nodeId) {
    return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(buildFigmaNodeUrl(nodeId))}`;
  }

  function initNavigation() {
    const header = document.getElementById('site-header');
    const logoBtn = document.getElementById('logo-home');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    function updateHeaderScroll() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    }

    function closeDrawer() {
      if (!mobileBtn || !mobileDrawer) return;
      mobileDrawer.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
    }

    if (logoBtn) {
      logoBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        closeDrawer();
      });
    }

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        mobileBtn.setAttribute('aria-expanded', String(!isOpen));
      });

      mobileDrawer.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
          closeDrawer();
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !mobileDrawer.hidden) {
          closeDrawer();
          mobileBtn.focus();
        }
      });

      document.addEventListener('click', (event) => {
        if (!mobileDrawer.hidden && !header.contains(event.target)) {
          closeDrawer();
        }
      });
    }

    if ('IntersectionObserver' in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('is-active', matches);
            });
          }
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
      );
      sections.forEach((section) => spy.observe(section));
    }

    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    updateHeaderScroll();
  }

  function initScrollReveals() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initFigmaEmbeds() {
    const empathizeTabs = document.querySelector('[data-embed-switcher="empathize"]');
    const empathizeFrame = document.getElementById('empathize-frame');
    const empathizeExternal = document.getElementById('empathize-external');
    const empathizeFallbackTitle = document.getElementById('empathize-fallback-title');

    if (empathizeTabs && empathizeFrame) {
      empathizeTabs.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-node]');
        if (!btn) return;
        const nodeId = btn.getAttribute('data-node');
        const label = btn.getAttribute('data-label') || 'Papan Riset Figma';

        empathizeTabs.querySelectorAll('.tab-btn').forEach((tab) => {
          const active = tab === btn;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', String(active));
        });

        empathizeFrame.src = buildFigmaEmbedUrl(nodeId);
        empathizeFrame.title = label;
        if (empathizeExternal) {
          empathizeExternal.href = buildFigmaNodeUrl(nodeId);
        }
        if (empathizeFallbackTitle) {
          empathizeFallbackTitle.textContent =
            nodeId === '16-389'
              ? 'Ringkasan User Journey Map: 5 Tahap Pengelolaan Usaha'
              : 'Ringkasan Persona: Nur Buawanati (49 Tahun · Madiun)';
        }
      });
    }

    document.querySelectorAll('[data-board-toggle]').forEach((toggleBtn) => {
      const boardKey = toggleBtn.getAttribute('data-board-toggle');
      const frameWrap = document.getElementById(`${boardKey}-frame-wrap`);
      const fallback = document.getElementById(`${boardKey}-fallback`);
      if (!frameWrap || !fallback) return;

      toggleBtn.addEventListener('click', () => {
        const showingFrame = !frameWrap.hidden;
        frameWrap.hidden = showingFrame;
        fallback.hidden = !showingFrame;

        if (boardKey === 'uikit') {
          toggleBtn.textContent = showingFrame ? 'Tampilkan Figma Live' : 'Tampilkan Gambar UI Kit';
        } else {
          toggleBtn.textContent = showingFrame ? 'Tampilkan Figma Live' : 'Mode Ringkas Offline';
        }
      });
    });
  }

  function initPrototypeExplorer() {
    const filtersEl = document.getElementById('proto-filters');
    const stageImg = document.getElementById('proto-stage-img');
    const stageStep = document.getElementById('proto-stage-step');
    const stageTitle = document.getElementById('proto-stage-title');
    const stageObjective = document.getElementById('proto-stage-objective');
    const stageToc = document.getElementById('proto-stage-toc');
    const thumbsEl = document.getElementById('proto-thumbs');
    const prevBtn = document.getElementById('proto-prev');
    const nextBtn = document.getElementById('proto-next');
    const zoomBtn = document.getElementById('proto-zoom-btn');

    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');
    const modalCaption = document.getElementById('lightbox-caption');
    const modalClose = document.getElementById('lightbox-close');

    if (!stageImg || !thumbsEl) return;

    let currentFilter = 'all';
    let visibleScreens = filterScreens(PROTOTYPE_SCREENS, currentFilter);
    let activeIndex = 0;
    let lastFocusedBeforeModal = null;

    function renderStage() {
      activeIndex = clampIndex(activeIndex, visibleScreens.length);
      const item = visibleScreens[activeIndex];
      if (!item) return;

      stageImg.src = item.src;
      stageImg.alt = `Layar ${item.step} — ${item.title} StandApp`;
      if (stageStep) stageStep.textContent = `${item.step} / ${item.categoryLabel}`;
      if (stageTitle) stageTitle.textContent = item.title;
      if (stageObjective) stageObjective.textContent = item.objective;

      if (stageToc) {
        stageToc.innerHTML = '';
        item.toc.forEach((label) => {
          const li = document.createElement('li');
          li.textContent = label;
          stageToc.appendChild(li);
        });
      }

      thumbsEl.querySelectorAll('.thumb-btn').forEach((btn, idx) => {
        const isActive = idx === activeIndex;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-current', isActive ? 'true' : 'false');
      });

      if (modal && !modal.hidden && modalImg && modalCaption) {
        modalImg.src = item.src;
        modalImg.alt = stageImg.alt;
        modalCaption.textContent = `${item.step} · ${item.title} — ${item.objective}`;
      }
    }

    function renderThumbs() {
      thumbsEl.innerHTML = '';
      visibleScreens.forEach((item, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'thumb-btn';
        btn.innerHTML = `<img src="${item.src}" alt="" loading="lazy" /><span>${item.step} · ${item.title}</span>`;
        btn.addEventListener('click', () => {
          activeIndex = idx;
          renderStage();
        });
        thumbsEl.appendChild(btn);
      });
    }

    function openLightbox() {
      if (!modal || !modalImg || !modalCaption) return;
      const item = visibleScreens[activeIndex];
      if (!item) return;
      lastFocusedBeforeModal = document.activeElement;
      modalImg.src = item.src;
      modalImg.alt = `Perbesaran layar ${item.title} StandApp`;
      modalCaption.textContent = `${item.step} · ${item.title} — ${item.objective}`;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (modalClose) modalClose.focus();
    }

    function closeLightbox() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
      }
    }

    if (filtersEl) {
      filtersEl.addEventListener('click', (event) => {
        const btn = event.target.closest('button[data-filter]');
        if (!btn) return;
        currentFilter = btn.getAttribute('data-filter') || 'all';
        filtersEl.querySelectorAll('.filter-btn').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        visibleScreens = filterScreens(PROTOTYPE_SCREENS, currentFilter);
        activeIndex = 0;
        renderThumbs();
        renderStage();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        activeIndex = stepIndex(activeIndex, -1, visibleScreens.length);
        renderStage();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        activeIndex = stepIndex(activeIndex, 1, visibleScreens.length);
        renderStage();
      });
    }

    if (zoomBtn) {
      zoomBtn.addEventListener('click', openLightbox);
    }

    if (modal) {
      modal.addEventListener('click', (event) => {
        if (event.target.hasAttribute('data-close-lightbox') || event.target === modalClose) {
          closeLightbox();
        }
      });

      document.addEventListener('keydown', (event) => {
        if (modal.hidden) return;
        if (event.key === 'Escape') {
          closeLightbox();
        } else if (event.key === 'ArrowLeft') {
          activeIndex = stepIndex(activeIndex, -1, visibleScreens.length);
          renderStage();
        } else if (event.key === 'ArrowRight') {
          activeIndex = stepIndex(activeIndex, 1, visibleScreens.length);
          renderStage();
        }
      });
    }

    renderThumbs();
    renderStage();
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      initNavigation();
      initScrollReveals();
      initFigmaEmbeds();
      initPrototypeExplorer();
    });
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      PROTOTYPE_SCREENS,
      filterScreens,
      clampIndex,
      stepIndex,
      buildFigmaNodeUrl,
      buildFigmaEmbedUrl
    };
  }
})();
