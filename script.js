document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Hero slider ---------- */
  const heroSlider = document.getElementById('heroSlider');
  if (heroSlider) {
    const slides = heroSlider.querySelectorAll('.hero-slide');
    const dots = heroSlider.querySelectorAll('.hero-dot');
    let current = 0;
    let timer;

    const goTo = (index) => {
      slides[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      dots[current].classList.add('is-active');
    };

    const startAutoplay = () => {
      clearInterval(timer);
      timer = setInterval(() => goTo(current + 1), 6000);
    };

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goTo(i);
        startAutoplay();
      });
    });

    if (slides.length > 1) startAutoplay();
  }

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.classList.toggle('open', isOpen);
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
    });
  });

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('[data-count]');

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1400;
    const start = performance.now();

    const format = (val) => val.toLocaleString('en-US');

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(target * eased);
      el.textContent = format(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = format(target);
      }
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(el => counterObserver.observe(el));

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.service-card, .news-card, .ticket, .story-card, .accred-card'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Sticky header shadow on scroll ---------- */
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 8
      ? '0 8px 24px -18px rgba(15,61,46,0.5)'
      : 'none';
  });

  /* ---------- Contact form (client-side demo only) ---------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        formNote.textContent = 'Please fill in all fields correctly.';
        return;
      }
      const name = document.getElementById('fname').value.trim();
      formNote.textContent = `Thanks, ${name}! We'll get back to you soon.`;
      form.reset();
    });
  }

  /* ---------- Generic demo-form handler (register / careers / contact page) ---------- */
  const demoForms = [
    { formId: 'registerForm', noteId: 'registerNote', msg: "Registration received! We'll contact you soon about the aptitude test." },
    { formId: 'careersForm', noteId: 'careersNote', msg: "Application submitted! We'll reach out if a matching role opens up." },
    { formId: 'contactPageForm', noteId: 'contactPageNote', msg: "Message sent! Our Karachi support team will respond shortly." }
  ];
  demoForms.forEach(({ formId, noteId, msg }) => {
    const f = document.getElementById(formId);
    const note = document.getElementById(noteId);
    if (!f) return;
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!f.checkValidity()) {
        note.textContent = 'Please fill in all required fields.';
        return;
      }
      note.textContent = msg;
      f.reset();
    });
  });

  /* ---------- CV upload box (careers page) ---------- */
  const cvBox = document.getElementById('cvUploadBox');
  const cvFile = document.getElementById('cvFile');
  if (cvBox && cvFile) {
    cvBox.addEventListener('click', () => cvFile.click());
    cvFile.addEventListener('change', () => {
      if (cvFile.files.length) {
        cvBox.querySelector('strong').textContent = cvFile.files[0].name;
      }
    });
  }

  /* ---------- Course / Faculty category filter chips ---------- */
  const filterChips = document.querySelectorAll('.filter-chip');
  const categoryBlocks = document.querySelectorAll('.course-category, .faculty-category');
  if (filterChips.length && categoryBlocks.length) {
    filterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const label = chip.textContent.trim();
        categoryBlocks.forEach(block => {
          const heading = block.querySelector('h2').textContent.trim();
          const show = label === 'All Categories' || label === 'All' || heading === label;
          block.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Campus search ---------- */
  const campusSearch = document.getElementById('campusSearch');
  const campusGrid = document.getElementById('campusGrid');
  const campusCount = document.getElementById('campusCount');
  if (campusSearch && campusGrid) {
    const cards = Array.from(campusGrid.querySelectorAll('.campus-card'));
    campusSearch.addEventListener('input', () => {
      const q = campusSearch.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const match = text.includes(q);
        card.classList.toggle('hidden', !match);
        if (match) visible++;
      });
      campusCount.textContent = `${visible} campus${visible === 1 ? '' : 'es'}`;
    });
  }

  /* ---------- Contact page: city selector ---------- */
  const cityKarachi = document.getElementById('cityKarachi');
  const karachiForm = document.getElementById('karachiForm');
  if (cityKarachi && karachiForm) {
    cityKarachi.addEventListener('click', () => {
      karachiForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      cityKarachi.style.borderColor = 'var(--green)';
    });
  }

});
