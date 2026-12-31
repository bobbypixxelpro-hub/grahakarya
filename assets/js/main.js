/**
* Template Name: Arco
* Template URL: https://bootstrapmade.com/arco-bootstrap-interior-design-template/
* Updated: Nov 28 2026 with Bootstrap v5.3.8
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader) return;
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled, { passive: true });
  document.addEventListener('DOMContentLoaded', toggleScrolled);

  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active') && !navmenu.classList.contains('toggle-dropdown')) {
        mobileNavToogle();
      }
    });
  });

  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  if (scrollTop) {
    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  document.addEventListener('DOMContentLoaded', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop, { passive: true });

  function aosInit() {
    if (typeof AOS === 'undefined') return;
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  document.addEventListener('DOMContentLoaded', aosInit);

  function initSwiper() {
    if (typeof Swiper === 'undefined') return;
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );
      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }
  document.addEventListener('DOMContentLoaded', initSwiper);

  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle, .faq-item .faq-header').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  if (typeof PureCounter !== 'undefined') {
    new PureCounter();
  }

  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    if (typeof Isotope === 'undefined' || typeof imagesLoaded === 'undefined') return;
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });
  });

  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox'
    });
  }

  /* Blog search & category filter */
  const blogGrid = document.getElementById('blog-grid');
  if (blogGrid) {
    const searchForm = document.getElementById('blog-search-form');
    const searchInput = document.getElementById('blog-search-input');
    const countEl = document.getElementById('blog-count');
    const emptyEl = document.getElementById('blog-empty');
    const filterBtns = document.querySelectorAll('.gk-filter-btn');
    const cards = Array.from(blogGrid.querySelectorAll('[data-blog-item]'));
    let activeCat = 'all';

    function filterBlogs() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let visible = 0;
      cards.forEach(function(card) {
        const cat = card.getAttribute('data-category') || '';
        const text = (card.textContent || '').toLowerCase();
        const matchCat = activeCat === 'all' || cat === activeCat;
        const matchQ = !q || text.indexOf(q) !== -1;
        if (matchCat && matchQ) {
          card.style.display = '';
          visible++;
        } else {
          card.style.display = 'none';
        }
      });
      if (countEl) countEl.textContent = String(visible);
      if (emptyEl) emptyEl.style.display = visible === 0 ? 'block' : 'none';
    }

    if (searchForm) {
      searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        filterBlogs();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', filterBlogs);
    }
    filterBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeCat = btn.getAttribute('data-filter') || 'all';
        filterBlogs();
      });
    });
  }

  /* Copy article link */
  document.querySelectorAll('[data-share-url]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const orig = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(function() {
          btn.textContent = 'Tautan Disalin!';
          setTimeout(function() { btn.textContent = orig; }, 2000);
        });
      } else {
        btn.textContent = window.location.href;
      }
    });
  });

  /* Active TOC link on scroll */
  const tocLinks = Array.from(document.querySelectorAll('.gk-toc-list a[href^="#"]'));
  if (tocLinks.length) {
    const headings = tocLinks.map(function(a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);

    function updateToc() {
      let current = headings[0];
      headings.forEach(function(h) {
        if (h.getBoundingClientRect().top <= 140) current = h;
      });
      tocLinks.forEach(function(a) {
        a.classList.toggle('active', current && a.getAttribute('href') === '#' + current.id);
      });
    }
    window.addEventListener('scroll', updateToc, { passive: true });
    updateToc();
  }

})();
