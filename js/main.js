/* ===================================================
   NP TRAVEL - Main JavaScript
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR SCROLL ── */
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 60) navbar?.classList.add('scrolled');
    else navbar?.classList.remove('scrolled');
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  /* ── 2. HAMBURGER MENU ── */
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.navbar-links');
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks?.classList.toggle('open');
  });

  /* ── 3. ACTIVE NAV LINK ── */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── 4. LANGUAGE SWITCHER ── */
  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      langBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const lang = btn.dataset.lang;
      localStorage.setItem('np-lang', lang);
      // Toggle elements with data-th / data-en attributes
      document.querySelectorAll('[data-th]').forEach(el => {
        el.textContent = lang === 'th' ? el.dataset.th : el.dataset.en;
      });
    });
  });
  // Restore saved lang
  const savedLang = localStorage.getItem('np-lang') || 'th';
  langBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.lang === savedLang);
  });

  /* ── 5. SCROLL-TO-TOP ── */
  const scrollBtn = document.querySelector('.scroll-top');
  window.addEventListener('scroll', () => {
    scrollBtn?.classList.toggle('visible', window.scrollY > 400);
  });
  scrollBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── 6. ANIMATE ON SCROLL (Intersection Observer) ── */
  const animateEls = document.querySelectorAll('.animate-on-scroll');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  animateEls.forEach(el => observer.observe(el));

  /* ── 7. HERO BACKGROUND PARALLAX ── */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY * 0.4;
      heroBg.style.transform = `scale(1.05) translateY(${y}px)`;
    });
    setTimeout(() => heroBg.classList.add('loaded'), 100);
  }

  /* ── 8. SEARCH TABS ── */
  const searchTabs = document.querySelectorAll('.search-tab');
  searchTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      searchTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  /* ── 9. HERO SEARCH ── */
  const heroSearchBtn = document.querySelector('.search-btn');
  heroSearchBtn?.addEventListener('click', () => {
    const dest = document.getElementById('hero-dest')?.value || '';
    const date = document.getElementById('hero-date')?.value || '';
    if (dest) {
      window.location.href = `packages.html?dest=${encodeURIComponent(dest)}&date=${date}`;
    } else {
      showToast('⚠️ กรุณาเลือกจุดหมายปลายทาง');
    }
  });

  /* ── 10. FILTER CHIPS (Packages page) ── */
  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const group = chip.closest('.filter-chips');
      if (group) {
        group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      }
      chip.classList.toggle('active');
      filterTourCards();
    });
  });

  /* ── 11. FILTER TOUR CARDS ── */
  function filterTourCards() {
    const activeChip = document.querySelector('.filter-chips .chip.active');
    const sortSelect = document.querySelector('.filter-select');
    const cards = document.querySelectorAll('.tour-card');
    const filterVal = activeChip?.dataset.filter || 'all';
    const sortVal   = sortSelect?.value || 'popular';

    let arr = Array.from(cards).map(c => c.closest('[data-category]') || c.parentElement);
    // Filter
    arr.forEach(wrapper => {
      const cat = wrapper.dataset.category || 'all';
      const show = filterVal === 'all' || cat === filterVal;
      wrapper.style.display = show ? '' : 'none';
    });

    // Sort (UI hint only)
    const grid = document.querySelector('.packages-grid');
    if (grid && sortVal) {
      const visible = arr.filter(w => w.style.display !== 'none');
      if (sortVal === 'price-low') {
        visible.sort((a, b) => {
          const pa = parseFloat(a.querySelector('.amount')?.textContent.replace(/,/g,'')) || 0;
          const pb = parseFloat(b.querySelector('.amount')?.textContent.replace(/,/g,'')) || 0;
          return pa - pb;
        });
      } else if (sortVal === 'price-high') {
        visible.sort((a, b) => {
          const pa = parseFloat(a.querySelector('.amount')?.textContent.replace(/,/g,'')) || 0;
          const pb = parseFloat(b.querySelector('.amount')?.textContent.replace(/,/g,'')) || 0;
          return pb - pa;
        });
      } else if (sortVal === 'rating') {
        visible.sort((a, b) => {
          const ra = parseFloat(a.querySelector('.rating-num')?.textContent) || 0;
          const rb = parseFloat(b.querySelector('.rating-num')?.textContent) || 0;
          return rb - ra;
        });
      }
      visible.forEach(w => grid.appendChild(w));
    }
  }

  document.querySelector('.filter-select')?.addEventListener('change', filterTourCards);

  /* ── 12. SEARCH INPUT FILTER ── */
  const pkgSearch = document.getElementById('pkg-search');
  pkgSearch?.addEventListener('input', () => {
    const q = pkgSearch.value.toLowerCase().trim();
    document.querySelectorAll('[data-category]').forEach(wrapper => {
      const title = wrapper.querySelector('.tour-card-title')?.textContent.toLowerCase() || '';
      const loc   = wrapper.querySelector('.tour-card-location')?.textContent.toLowerCase() || '';
      wrapper.style.display = (q === '' || title.includes(q) || loc.includes(q)) ? '' : 'none';
    });
  });

  /* ── 13. WISHLIST TOGGLE ── */
  document.querySelectorAll('.tour-card-wishlist').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const icon = btn.querySelector('i');
      if (btn.classList.contains('active')) {
        icon?.classList.replace('far', 'fas');
        showToast('❤️ เพิ่มในรายการโปรดแล้ว');
      } else {
        icon?.classList.replace('fas', 'far');
        showToast('🗑️ นำออกจากรายการโปรดแล้ว');
      }
    });
  });

  /* ── 14. GALLERY LIGHTBOX ── */
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  let galleryImages = [];
  let currentIdx = 0;

  function openLightbox(src, idx) {
    if (!lightbox || !lightboxImg) return;
    currentIdx = idx;
    lightboxImg.src = src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox?.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-img').forEach((img, idx) => {
    galleryImages.push(img.src);
    img.addEventListener('click', () => openLightbox(img.src, idx));
  });

  document.querySelector('.gallery-more-overlay')?.addEventListener('click', () => {
    if (galleryImages.length > 2) openLightbox(galleryImages[2], 2);
  });

  document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  document.querySelector('.lightbox-prev')?.addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + galleryImages.length) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = galleryImages[currentIdx];
  });

  document.querySelector('.lightbox-next')?.addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = galleryImages[currentIdx];
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft')  document.querySelector('.lightbox-prev')?.click();
    if (e.key === 'ArrowRight') document.querySelector('.lightbox-next')?.click();
  });

  /* ── 15. BOOKING PRICE CALCULATOR ── */
  function calcBookingPrice() {
    const basePrice = parseInt(document.getElementById('base-price')?.value || 0);
    const adults    = parseInt(document.getElementById('adults')?.value || 1);
    const children  = parseInt(document.getElementById('children')?.value || 0);
    const childRate = 0.7;
    const adultTotal   = adults * basePrice;
    const childTotal   = children * Math.floor(basePrice * childRate);
    const subtotal     = adultTotal + childTotal;
    const serviceCharge= Math.floor(subtotal * 0.05);
    const total        = subtotal + serviceCharge;

    if (document.getElementById('price-adults'))   document.getElementById('price-adults').textContent   = `฿${adultTotal.toLocaleString()}`;
    if (document.getElementById('price-children')) document.getElementById('price-children').textContent = `฿${childTotal.toLocaleString()}`;
    if (document.getElementById('price-service'))  document.getElementById('price-service').textContent  = `฿${serviceCharge.toLocaleString()}`;
    if (document.getElementById('price-total'))    document.getElementById('price-total').textContent    = `฿${total.toLocaleString()}`;
    if (document.getElementById('summary-total-amount')) document.getElementById('summary-total-amount').textContent = `฿${total.toLocaleString()}`;
  }

  document.getElementById('adults')?.addEventListener('change', calcBookingPrice);
  document.getElementById('children')?.addEventListener('change', calcBookingPrice);
  calcBookingPrice();

  /* ── 16. BOOKING PASSENGER FIELDS (dynamic) ── */
  const adultsSelect = document.getElementById('booking-adults');
  const passengersContainer = document.getElementById('passengers-container');

  adultsSelect?.addEventListener('change', () => {
    const count = parseInt(adultsSelect.value) || 1;
    if (!passengersContainer) return;
    passengersContainer.innerHTML = '';
    for (let i = 1; i <= count; i++) {
      passengersContainer.innerHTML += `
        <div class="passenger-block">
          <div class="passenger-title"><i class="fas fa-user"></i> ผู้โดยสารที่ ${i} ${i === 1 ? '(ผู้จอง)' : ''}</div>
          <div class="form-grid">
            <div class="form-group">
              <label>ชื่อ (ภาษาไทย) <span class="req">*</span></label>
              <input type="text" name="fname_th_${i}" placeholder="ชื่อ" required>
            </div>
            <div class="form-group">
              <label>นามสกุล (ภาษาไทย) <span class="req">*</span></label>
              <input type="text" name="lname_th_${i}" placeholder="นามสกุล" required>
            </div>
            <div class="form-group">
              <label>ชื่อ (ภาษาอังกฤษ) <span class="req">*</span></label>
              <input type="text" name="fname_en_${i}" placeholder="First Name" required>
            </div>
            <div class="form-group">
              <label>นามสกุล (ภาษาอังกฤษ) <span class="req">*</span></label>
              <input type="text" name="lname_en_${i}" placeholder="Last Name" required>
            </div>
            <div class="form-group">
              <label>วันเกิด <span class="req">*</span></label>
              <input type="date" name="dob_${i}" required>
            </div>
            <div class="form-group">
              <label>เลขบัตรประชาชน / พาสปอร์ต <span class="req">*</span></label>
              <input type="text" name="id_${i}" placeholder="หมายเลขบัตร" required>
            </div>
          </div>
        </div>`;
    }
  });

  /* ── 17. BOOKING FORM SUBMIT ── */
  const bookingForm = document.getElementById('booking-form');
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = bookingForm.querySelector('[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> กำลังดำเนินการ...';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
      showToast('✅ จองทัวร์สำเร็จ! เราจะติดต่อกลับภายใน 24 ชั่วโมง');
      bookingForm.reset();
    }, 2000);
  });

  /* ── 18. CONTACT FORM SUBMIT ── */
  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> กำลังส่ง...';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
      showToast('✅ ส่งข้อความสำเร็จ! เราจะตอบกลับเร็วๆ นี้');
      contactForm.reset();
    }, 1500);
  });

  /* ── 19. NEWSLETTER FORM ── */
  document.querySelector('.newsletter-input-wrap button')?.addEventListener('click', () => {
    const input = document.querySelector('.newsletter-input-wrap input');
    if (input?.value && input.value.includes('@')) {
      showToast('📧 สมัครรับข่าวสารสำเร็จ!');
      input.value = '';
    } else {
      showToast('⚠️ กรุณากรอกอีเมลให้ถูกต้อง');
    }
  });

  /* ── 20. COUNTER ANIMATION ── */
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        let current = 0;
        const step = Math.ceil(target / 60);
        const interval = setInterval(() => {
          current = Math.min(current + step, target);
          entry.target.textContent = current.toLocaleString() + (entry.target.dataset.suffix || '');
          if (current >= target) clearInterval(interval);
        }, 30);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  /* ── 21. FLOATING DATE INPUT MIN ── */
  document.querySelectorAll('input[type="date"]').forEach(input => {
    const today = new Date().toISOString().split('T')[0];
    input.setAttribute('min', today);
  });

  /* ── 22. URL QUERY PARAMS ── */
  const urlParams = new URLSearchParams(window.location.search);
  const destParam = urlParams.get('dest');
  const pkgSearchInput = document.getElementById('pkg-search');
  if (destParam && pkgSearchInput) {
    pkgSearchInput.value = destParam;
    pkgSearchInput.dispatchEvent(new Event('input'));
  }

  /* ── HELPER: TOAST ── */
  function showToast(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  window.showToast = showToast;

});
