/* ==========================================================================
   DELTIC PS Automobiles — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year & Sticky Header
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }
  }, { passive: true });

  // 2. Mobile Slide-Out Drawer
  const menuToggle = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.hidden = false;
    drawerBackdrop.hidden = false;
    menuToggle?.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (!drawer || !drawerBackdrop) return;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
  }

  menuToggle?.addEventListener('click', openDrawer);
  drawerCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  // 3. 3-Image Hero Slider (Auto-play + Buttons + Dots + Touch Swipe)
  const slider = document.getElementById('heroSlider');
  const track = document.getElementById('heroSliderTrack');
  const prevBtn = document.getElementById('heroPrevBtn');
  const nextBtn = document.getElementById('heroNextBtn');
  const dots = document.querySelectorAll('.slider-dot');
  const totalSlides = dots.length;
  let currentSlide = 0;
  let autoSlideTimer = null;

  function goToSlide(index) {
    if (!track || totalSlides === 0) return;
    currentSlide = (index + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, idx) => {
      const isActive = idx === currentSlide;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  prevBtn?.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    startAutoSlide();
  });

  nextBtn?.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    startAutoSlide();
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide || 0);
      goToSlide(idx);
      startAutoSlide();
    });
  });

  slider?.addEventListener('mouseenter', stopAutoSlide);
  slider?.addEventListener('mouseleave', startAutoSlide);

  let touchStartX = 0;
  slider?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
    stopAutoSlide();
  }, { passive: true });

  slider?.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
    }
    startAutoSlide();
  }, { passive: true });

  startAutoSlide();

  // 4. Scooter Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const modelCards = document.querySelectorAll('.model-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      modelCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden-card', !show);
      });
    });
  });

  // 5. Scooter Specifications Modal Data & Handler
  const SCOOTER_SPECS = {
    'zgs-red': {
      name: 'Deltic ZGS (Crimson Red)',
      image: 'assets/images/scooter-red-zgs.jpg',
      tagline: 'High-Utility Family & Commute Electric Scooter',
      specs: [
        ['Range per Charge', '70 – 95 km (mode dependent)'],
        ['Top Speed', '45 km/h'],
        ['Charging Time', '4 – 5 Hours (Auto-Cut Charger)'],
        ['Battery Options', 'Lithium-Ion / VRLA'],
        ['Braking System', 'Front Disc / Rear Drum'],
        ['Key Features', 'Digital Speedometer, USB Port, Anti-Theft Alarm, Reverse Gear']
      ]
    },
    'zgs-silver': {
      name: 'Deltic ZGS (Metallic Silver)',
      image: 'assets/images/scooter-silver-zgs.jpg',
      tagline: 'Spacious, Comfortable & Built for Daily Rides',
      specs: [
        ['Range per Charge', '75 – 100 km'],
        ['Top Speed', '45 km/h'],
        ['Charging Time', '4 – 5 Hours'],
        ['Suspension', 'Telescopic Front + Dual Hydraulic Rear'],
        ['Ground Clearance', '170 mm (Indian Road Ready)'],
        ['Key Features', 'Wide Floorboard, Under-Seat Storage, Keyless Start']
      ]
    },
    'legion-yellow': {
      name: 'Deltic Legion (Solar Yellow)',
      image: 'assets/images/scooter-yellow-legion.jpg',
      tagline: 'Sporty Urban Performer with Bold Road Presence',
      specs: [
        ['Range per Charge', '85 – 110 km'],
        ['Top Speed', '50+ km/h'],
        ['Charging Time', '4 Hours Fast Charge'],
        ['Lighting', 'Full LED Projector Headlamp & DRLs'],
        ['Braking', 'Combined Braking System (CBS)'],
        ['Key Features', '3 Riding Modes, Reverse Assist, Tubeless Tyres']
      ]
    },
    'drixx-red': {
      name: 'Deltic Drixx (Ruby Red)',
      image: 'assets/images/scooter-red-closeup.jpg',
      tagline: 'No-License City Commuter — Effortless & Economical',
      specs: [
        ['Range per Charge', '65 – 85 km'],
        ['Top Speed', '25 km/h (No License / No RTO)'],
        ['Charging Time', '4 – 5 Hours'],
        ['Running Cost', 'Approx. ₹0.15 per km'],
        ['Weight Capacity', '150 kg'],
        ['Key Features', 'Smart Regenerative Braking, Anti-Theft Lock, Remote Key']
      ]
    },
    'star-grey': {
      name: 'Deltic Star (Graphite Grey)',
      image: 'assets/images/scooter-silver-outside.jpg',
      tagline: 'Reliable Everyday Electric Scooter for All Ages',
      specs: [
        ['Range per Charge', '60 – 80 km'],
        ['Top Speed', '25 km/h (No License Needed)'],
        ['Charging Time', '4 – 5 Hours via 3-Pin Socket'],
        ['Tyres', '10-inch Tubeless'],
        ['Warranty', 'Manufacturer Warranty on Motor & Battery'],
        ['Key Features', 'Easy Step-Through Frame, Bright LED Tail Lamp']
      ]
    }
  };

  const specsModal = document.getElementById('specsModal');
  const specsModalBody = document.getElementById('specsModalBody');

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.view-specs-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = SCOOTER_SPECS[btn.dataset.model];
      if (!data || !specsModalBody) return;

      const rowsHtml = data.specs
        .map(([k, v]) => `<tr><th style="text-align:left;padding:8px 10px;border-bottom:1px solid #e2e8f0;color:#475569;font-weight:600;">${k}</th><td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#0f172a;">${v}</td></tr>`)
        .join('');

      specsModalBody.innerHTML = `
        <img src="${data.image}" alt="${data.name}" style="width:100%;height:210px;object-fit:cover;border-radius:12px;margin-bottom:14px;" />
        <h3 id="specsModalTitle" style="margin:0 0 4px;font-family:var(--font-display);font-size:1.35rem;">${data.name}</h3>
        <p style="margin:0 0 14px;color:#059669;font-weight:600;font-size:0.9rem;">${data.tagline}</p>
        <table style="width:100%;border-collapse:collapse;font-size:0.88rem;margin-bottom:18px;">${rowsHtml}</table>
        <button type="button" class="btn btn-primary btn-full modal-book-now" data-model-name="${data.name}">Book Free Test Ride for ${data.name}</button>
      `;

      specsModalBody.querySelector('.modal-book-now')?.addEventListener('click', () => {
        closeModal(specsModal);
        openTestRideModal(data.name);
      });

      openModal(specsModal);
    });
  });

  // 6. Test Ride Modal
  const testRideModal = document.getElementById('testRideModal');
  const trModelSelect = document.getElementById('trModel');
  const trForm = document.getElementById('testRideForm');
  const trStatus = document.getElementById('trFormStatus');

  function openTestRideModal(preselectedModel) {
    closeDrawer();
    if (trModelSelect && preselectedModel) {
      const match = Array.from(trModelSelect.options).find((o) => o.value === preselectedModel);
      if (match) trModelSelect.value = preselectedModel;
    }
    if (trStatus) {
      trStatus.className = 'form-status';
      trStatus.textContent = '';
    }
    openModal(testRideModal);
  }

  document.querySelectorAll('.open-test-ride-btn').forEach((btn) => {
    btn.addEventListener('click', () => openTestRideModal());
  });

  document.querySelectorAll('.book-model-btn').forEach((btn) => {
    btn.addEventListener('click', () => openTestRideModal(btn.dataset.modelName));
  });

  trForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('trName')?.value.trim();
    const phone = document.getElementById('trPhone')?.value.trim();
    const model = trModelSelect?.value || 'Deltic EV Scooter';

    if (!name || !phone || phone.replace(/\D/g, '').length < 10) {
      trStatus.className = 'form-status error';
      trStatus.textContent = 'Please enter your name and a valid 10-digit mobile number.';
      return;
    }

    trStatus.className = 'form-status success';
    trStatus.textContent = `Thank you, ${name}! Your test ride request for ${model} is received. Our Birati showroom team will call you on ${phone} shortly (or call 089817 25058).`;
    trForm.reset();
  });

  // 7. Interactive Petrol vs. EV Savings & EMI Calculator
  const dailyKmRange = document.getElementById('dailyKmRange');
  const downPaymentRange = document.getElementById('downPaymentRange');
  const tenureSelect = document.getElementById('tenureSelect');

  const dailyKmValue = document.getElementById('dailyKmValue');
  const downPaymentValue = document.getElementById('downPaymentValue');
  const tenureValue = document.getElementById('tenureValue');
  const yearlySavingsOutput = document.getElementById('yearlySavingsOutput');
  const monthlySavingsOutput = document.getElementById('monthlySavingsOutput');
  const emiOutput = document.getElementById('emiOutput');
  const petrolCostLabel = document.getElementById('petrolCostLabel');
  const evCostLabel = document.getElementById('evCostLabel');
  const evBar = document.getElementById('evBar');

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function updateCalculator() {
    if (!dailyKmRange || !downPaymentRange || !tenureSelect) return;

    const kmPerDay = Number(dailyKmRange.value);
    const downPayment = Number(downPaymentRange.value);
    const months = Number(tenureSelect.value);

    dailyKmValue.textContent = `${kmPerDay} km/day`;
    downPaymentValue.textContent = formatINR(downPayment);
    tenureValue.textContent = `${months} Months`;

    // Monthly distance = kmPerDay * 30
    const monthlyKm = kmPerDay * 30;
    // Petrol: ₹105/L at 45 km/L => ₹2.333/km
    const petrolMonthly = monthlyKm * (105 / 45);
    // Deltic EV: ₹0.15/km
    const evMonthly = monthlyKm * 0.15;
    const monthlySavings = petrolMonthly - evMonthly;
    const yearlySavings = monthlySavings * 12;

    // Estimated EMI on base ₹78,000 EV scooter at 10.5% flat/reducing approx
    const principal = Math.max(20000, 78000 - downPayment);
    const monthlyRate = 0.11 / 12;
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);

    yearlySavingsOutput.textContent = formatINR(yearlySavings);
    monthlySavingsOutput.textContent = formatINR(monthlySavings);
    emiOutput.textContent = formatINR(emi);
    petrolCostLabel.textContent = formatINR(petrolMonthly);
    evCostLabel.textContent = formatINR(evMonthly);

    const ratio = Math.max(6, Math.min(25, (evMonthly / petrolMonthly) * 100));
    if (evBar) evBar.style.width = `${ratio}%`;
  }

  dailyKmRange?.addEventListener('input', updateCalculator);
  downPaymentRange?.addEventListener('input', updateCalculator);
  tenureSelect?.addEventListener('change', updateCalculator);
  updateCalculator();

  // 8. Gallery Lightbox
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      if (!lightboxImg || !lightboxCaption) return;
      lightboxImg.src = item.dataset.full || '';
      lightboxImg.alt = item.dataset.caption || 'DELTIC PS Automobiles Showroom';
      lightboxCaption.textContent = item.dataset.caption || '';
      openModal(lightboxModal);
    });
  });

  // Close Modals (Close button, Backdrop click, Escape key)
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      closeModal(target);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal(specsModal);
      closeModal(testRideModal);
      closeModal(lightboxModal);
    }
  });

  // 9. FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling;
      const icon = trigger.querySelector('.faq-icon');
      const isOpen = panel.classList.contains('open');

      panel.classList.toggle('open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
      if (icon) icon.textContent = isOpen ? '+' : '−';
    });
  });

  // 10. Contact Callback Form
  const cbForm = document.getElementById('contactCallbackForm');
  const cbStatus = document.getElementById('cbFormStatus');

  cbForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cbName')?.value.trim();
    const phone = document.getElementById('cbPhone')?.value.trim();
    const model = document.getElementById('cbModel')?.value;

    if (!name || !phone || phone.replace(/\D/g, '').length < 10) {
      cbStatus.className = 'form-status error';
      cbStatus.textContent = 'Please enter your name and a valid 10-digit mobile number.';
      return;
    }

    cbStatus.className = 'form-status success';
    cbStatus.textContent = `Enquiry submitted! Thanks ${name}, our DELTIC PS Automobiles team will reach out regarding "${model}" on ${phone}.`;
    cbForm.reset();
  });

  // 11. Scroll Reveal Animations
  const revealItems = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }
});
