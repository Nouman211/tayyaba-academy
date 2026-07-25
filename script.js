/* ═══════════════════════════════════════════
   Tayyaba Quran Academy — JavaScript
   Language Toggle · Mobile Nav · Form · Scroll FX
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Cache DOM elements ──
  const body       = document.body;
  const html       = document.documentElement;
  const header     = document.getElementById('header');
  const langToggle = document.getElementById('langToggle');
  const hamburger  = document.getElementById('hamburger');
  const mainNav    = document.getElementById('mainNav');
  const trialForm  = document.getElementById('trialForm');

  let currentLang = 'ur'; // default

  // ══════════════════════════════
  //  LANGUAGE TOGGLE
  // ══════════════════════════════
  function setLanguage(lang) {
    currentLang = lang;

    // Switch direction & font
    if (lang === 'en') {
      html.setAttribute('lang', 'en');
      html.setAttribute('dir', 'ltr');
      body.classList.add('en');
    } else {
      html.setAttribute('lang', 'ur');
      html.setAttribute('dir', 'rtl');
      body.classList.remove('en');
    }

    // Translate all [data-ur] / [data-en] elements
    document.querySelectorAll('[data-ur]').forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text) el.innerHTML = text;
    });

    // Update placeholders
    document.querySelectorAll('[data-placeholder-ur]').forEach(el => {
      const ph = el.getAttribute(`data-placeholder-${lang}`);
      if (ph) el.placeholder = ph;
    });

    // Update select options
    document.querySelectorAll('select option[data-ur]').forEach(opt => {
      const text = opt.getAttribute(`data-${lang}`);
      if (text) opt.textContent = text;
    });

    // Update logo text
    const logo = document.querySelector('.header__logo');
    const logoText = logo && logo.querySelector('.header__logo-text');
    if (logoText) {
      logoText.textContent = lang === 'en'
        ? 'Tayyaba Quran Academy'
        : 'طیبہ قرآن اکیڈمی';
    }

    // Set initial placeholders
    setPlaceholders(lang);
  }

  function setPlaceholders(lang) {
    document.querySelectorAll('[data-placeholder-ur]').forEach(el => {
      const ph = el.getAttribute(`data-placeholder-${lang}`);
      if (ph) el.placeholder = ph;
    });
  }

  langToggle.addEventListener('click', () => {
    setLanguage(currentLang === 'ur' ? 'en' : 'ur');
  });

  // Set initial placeholders on load
  setPlaceholders('ur');

  // ══════════════════════════════
  //  MOBILE NAV TOGGLE
  // ══════════════════════════════
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mainNav.classList.toggle('open');
  });

  // Close nav on link click
  mainNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mainNav.classList.remove('open');
    });
  });

  // ══════════════════════════════
  //  HEADER SCROLL EFFECT
  // ══════════════════════════════
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 60);
    lastScroll = scrollY;
  }, { passive: true });

  // ══════════════════════════════
  //  ACTIVE NAV LINK HIGHLIGHT
  // ══════════════════════════════
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ══════════════════════════════
  //  SCROLL REVEAL ANIMATION
  // ══════════════════════════════
  // Add .reveal to animatable elements
  const revealTargets = [
    '.course-card',
    '.pricing-card',
    '.contact-form',
    '.contact__info-card',
    '.section-header'
  ];

  revealTargets.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.classList.add('reveal');
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ══════════════════════════════
  //  FORM SUBMISSION → WHATSAPP
  // ══════════════════════════════
  trialForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('studentName').value.trim();
    const phone   = document.getElementById('whatsapp').value.trim();
    const course  = document.getElementById('course');
    const country = document.getElementById('country').value.trim();

    // Basic validation
    if (!name || !phone || !course.value || !country) {
      const msg = currentLang === 'ur'
        ? 'براہ کرم تمام فیلڈز پُر کریں'
        : 'Please fill in all fields';
      showToast(msg, 'error');
      return;
    }

    // Get selected course text
    const courseText = course.options[course.selectedIndex].getAttribute(`data-${currentLang}`)
      || course.options[course.selectedIndex].textContent;

    // Build WhatsApp message
    const message = currentLang === 'ur'
      ? `السلام علیکم!\n\nمیں طیبہ قرآن اکیڈمی میں مفت ٹرائل کے لیے رجسٹریشن کروانا چاہتا/چاہتی ہوں۔\n\n📋 *تفصیلات:*\n👤 نام: ${name}\n📱 واٹس ایپ: ${phone}\n📖 کورس: ${courseText}\n🌍 ملک: ${country}\n\nشکریہ!`
      : `Assalamu Alaikum!\n\nI would like to register for a free trial at Tayyaba Quran Academy.\n\n📋 *Details:*\n👤 Name: ${name}\n📱 WhatsApp: ${phone}\n📖 Course: ${courseText}\n🌍 Country: ${country}\n\nThank you!`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/923098950691?text=${encoded}`;

    showToast(
      currentLang === 'ur' ? 'واٹس ایپ پر بھیجا جا رہا ہے...' : 'Redirecting to WhatsApp...',
      'success'
    );

    setTimeout(() => {
      window.open(url, '_blank');
    }, 600);
  });

  // ══════════════════════════════
  //  TOAST NOTIFICATION
  // ══════════════════════════════
  function showToast(message, type = 'success') {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;

    // Style the toast
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '100px',
      left: '50%',
      transform: 'translateX(-50%) translateY(20px)',
      padding: '14px 28px',
      borderRadius: '14px',
      color: '#fff',
      fontFamily: currentLang === 'ur' ? "'Noto Nastaliq Urdu', serif" : "'Inter', sans-serif",
      fontSize: '.95rem',
      fontWeight: '600',
      zIndex: '9999',
      opacity: '0',
      transition: 'all .4s cubic-bezier(.4, 0, .2, 1)',
      background: type === 'error'
        ? 'linear-gradient(135deg, #e74c3c, #c0392b)'
        : 'linear-gradient(135deg, #25d366, #1ebe57)',
      boxShadow: '0 8px 30px rgba(0,0,0,.2)',
    });

    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    // Auto-remove
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  // ══════════════════════════════
  //  COURSE DETAILS DATASET (BILINGUAL)
  // ══════════════════════════════
  const courseData = {
    qaida: {
      icon: '📖',
      title: { ur: 'نورانی قاعدہ کورس', en: 'Basic Tajweed & Qaida' },
      level: { ur: 'ابتدائی', en: 'Beginner' },
      syllabus: {
        ur: [
          'حروفِ تہجی کی درست ادائیگی و مخارج',
          'حروفِ مرکبات، حرکات (زیر، زبر، پیش) اور تنوین کی مشق',
          'کھڑی حرکات، حروفِ مدہ اور جزم (سکون) کے قواعد',
          'قوانینِ ادغام، اخفاء، اظہار اور قلقلہ کا عملی اجرا',
          'تشدید، نون قطنی، سکتہ اور وقف کے بنیادی احکام'
        ],
        en: [
          'Correct pronunciation & Makharij of Arabic letters',
          'Practice of compound letters, Harakaat & Tanween',
          'Rules of Standing Harakaat, Madd & Jazm',
          'Practical application of Idgham, Ikhfa, Izhar & Qalqalah',
          'Rules of Tashdeed, Noon Qutni, Saktah & Waqf (stopping)'
        ]
      },
      eligibility: {
        ur: [
          'ہر عمر کے طلباء (بچے اور بڑے) داخلہ لے سکتے ہیں',
          'پہلے سے عربی یا قرآنی تعلیم کا ہونا ضروری نہیں'
        ],
        en: [
          'Students of all ages (kids and adults) can enroll',
          'No prior knowledge of Arabic or Quran is required'
        ]
      },
      duration: { ur: '2 سے 3 ماہ', en: '2 to 3 Months' },
      fee: { ur: 'پاکستان: 2,500 روپے | بیرونِ ملک: 35 ڈالر', en: 'Pakistan: 2,500 PKR | Abroad: $35 USD' }
    },
    nazira: {
      icon: '🕌',
      title: { ur: 'ناظرہ قرآن پاک', en: 'Quran Recitation' },
      level: { ur: 'درمیانہ', en: 'Intermediate' },
      syllabus: {
        ur: [
          'تجوید کے قواعد کے ساتھ مکمل قرآن پاک کی ناظرہ تلاوت',
          'مخارج کی درستی اور تلاوت میں حسن و روانی پیدا کرنا',
          'بنیادی مسنون دعائیں، کلمات اور روزمرہ کے اذکار یاد کرنا',
          'نماز کا مکمل طریقہ (طہارت، وضو اور عملی مشق)',
          'آخری پارے کی اہم سورتوں کی تجوید کے ساتھ مشق و زبانی یاد کرنا'
        ],
        en: [
          'Complete recitation of the Holy Quran with Tajweed rules',
          'Improving Makharij and developing fluency in recitation',
          'Memorization of daily Sunnah Duas, Kalimas & Azkar',
          'Complete method of Salah (cleanliness, wudu & practice)',
          'Recitation practice and memorization of key Surahs from Juz 30'
        ]
      },
      eligibility: {
        ur: [
          'نورانی قاعدہ یا بنیادی عربی حروف کی پہچان ضروری ہے',
          'تجوید کے بنیادی قوانین کا تھوڑا بہت ادراک ہو'
        ],
        en: [
          'Knowledge of Noorani Qaida or basic Arabic letters is required',
          'Basic understanding of pronunciation points'
        ]
      },
      duration: { ur: '1 سے 2 سال (طالب علم کی رفتار کے مطابق)', en: '1 to 2 Years (based on student\'s pace)' },
      fee: { ur: 'پاکستان: 2,500 روپے | بیرونِ ملک: 35 ڈالر', en: 'Pakistan: 2,500 PKR | Abroad: $35 USD' }
    },
    hifz: {
      icon: '🌙',
      title: { ur: 'حفظِ قرآن کریم', en: 'Quran Memorization' },
      level: { ur: 'ایڈوانسڈ', en: 'Advanced' },
      syllabus: {
        ur: [
          'روزانہ نیا سبق یاد کرنا اور استاد کو سنانا (سبق)',
          'حالیہ پارے کے پچھلے اسباق کی دہرائی سنانا (سبقی)',
          'پہلے سے حفظ کردہ پاروں کا روزانہ دور سنانا (منزل/دور)',
          'تجوید کے اعلیٰ قواعد کی پابندی اور لحنِ حجازی کی مشق',
          'رمضان المبارک میں تراویح سنانے کے لیے خصوصی تیاری'
        ],
        en: [
          'Memorizing a new lesson daily and reciting to the tutor (Sabq)',
          'Revision of recently memorized lessons of the current Juz (Sabqi)',
          'Daily revision of older memorized parts (Manzil/Daur)',
          'Adherence to advanced Tajweed rules and tone improvement',
          'Special preparation for leading Taraweeh prayers in Ramadan'
        ]
      },
      eligibility: {
        ur: [
          'ناظرہ قرآن پاک تجوید اور مکمل روانی کے ساتھ پڑھنا آتا ہو',
          'مضبوط عزم، مستقل مزاجی اور روزانہ وقت دینے کی پابندی'
        ],
        en: [
          'Must be able to recite Quran fluently with proper Tajweed rules',
          'Strong commitment, dedication, and daily time allocation'
        ]
      },
      duration: { ur: '2 سے 3 سال (طالب علم کی صلاحیت کے مطابق)', en: '2 to 3 Years (depending on capability)' },
      fee: { ur: 'پاکستان: 2,500 روپے | بیرونِ ملک: 35 ڈالر', en: 'Pakistan: 2,500 PKR | Abroad: $35 USD' }
    },
    tafseer: {
      icon: '📚',
      title: { ur: 'ترجمہ و تفسیر', en: 'Quran Translation & Tafseer' },
      level: { ur: 'ایڈوانسڈ', en: 'Advanced' },
      syllabus: {
        ur: [
          'قرآنی الفاظ کے معانی اور لغوی و صرفی تحقیق',
          'آیات کا سلیس اور باقاعدہ بامحاورہ ترجمہ (لفظ بہ لفظ)',
          'شانِ نزول (آیات کے اترنے کا پسِ منظر اور تاریخی ربط)',
          'عقائد، فقہی احکام، اخلاقی اسباق اور ہماری عملی زندگی پر ان کا اطلاق',
          'منتخب اہم سورتوں (جیسے سورہ یٰسین، سورہ رحمان وغیرہ) کی تفصیلی تفسیر'
        ],
        en: [
          'Meanings of Quranic words and linguistic/grammatical analysis',
          'Fluent word-for-word and idiomatic translation of verses',
          'Shan-e-Nuzool (revelation context and historical background)',
          'Beliefs, jurisprudence, moral lessons and practical applications',
          'Detailed Tafseer of key selected Surahs (e.g., Surah Yaseen, Rahman)'
        ]
      },
      eligibility: {
        ur: [
          'قرآن پاک ناظرہ پڑھنا لازمی آتا ہو',
          'اردو یا انگریزی زبان میں فہمِ دین حاصل کرنے کا سچا جذبہ'
        ],
        en: [
          'Must be able to read Quran recitation fluently',
          'Genuine interest to learn and understand Islam in English/Urdu'
        ]
      },
      duration: { ur: '1 سے 2 سال', en: '1 to 2 Years' },
      fee: { ur: 'پاکستان: 2,500 روپے | بیرونِ ملک: 35 ڈالر', en: 'Pakistan: 2,500 PKR | Abroad: $35 USD' }
    }
  };

  // ══════════════════════════════
  //  MODAL INTERACTION LOGIC
  // ══════════════════════════════
  const courseModal   = document.getElementById('courseModal');
  const modalClose     = document.getElementById('modalClose');
  const modalIcon      = document.getElementById('modalIcon');
  const modalTitle     = document.getElementById('modalTitle');
  const modalLevel     = document.getElementById('modalLevel');
  const modalBody      = document.getElementById('modalBody');
  const modalTrialBtn  = document.getElementById('modalTrialBtn');
  let activeCourseId   = null;

  function openModal(courseId) {
    activeCourseId = courseId;
    const data = courseData[courseId];
    if (!data) return;

    // Fill content
    modalIcon.textContent = data.icon;
    modalTitle.textContent = data.title[currentLang];
    modalLevel.textContent = data.level[currentLang];

    // Generate HTML for syllabus & eligibility
    const syllabusList = data.syllabus[currentLang].map(item => `<li>🔹 ${item}</li>`).join('');
    const eligibilityList = data.eligibility[currentLang].map(item => `<li>✔ ${item}</li>`).join('');

    const syllabusHeading = currentLang === 'ur' ? 'کورس کا سلیبس' : 'Course Syllabus';
    const eligibilityHeading = currentLang === 'ur' ? 'داخلہ لینے کی اہلیت' : 'Admission Eligibility';
    const durationLabel = currentLang === 'ur' ? 'کورس کی مدت' : 'Duration';
    const feeLabel = currentLang === 'ur' ? 'کورس فیس' : 'Monthly Fee';

    modalBody.innerHTML = `
      <div class="modal__section">
        <h3 class="modal__section-title">
          <span class="sec-icon">📖</span>
          <span>${syllabusHeading}</span>
        </h3>
        <ul class="modal__list">${syllabusList}</ul>
      </div>

      <div class="modal__section">
        <h3 class="modal__section-title">
          <span class="sec-icon">🎓</span>
          <span>${eligibilityHeading}</span>
        </h3>
        <ul class="modal__list">${eligibilityList}</ul>
      </div>

      <div class="modal__section">
        <div class="modal__info-grid">
          <div class="modal__info-item">
            <span class="info-label">${durationLabel}</span>
            <span class="info-value">${data.duration[currentLang]}</span>
          </div>
          <div class="modal__info-item">
            <span class="info-label">${feeLabel}</span>
            <span class="info-value">${data.fee[currentLang]}</span>
          </div>
        </div>
      </div>
    `;

    // Open Modal
    courseModal.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent background scroll
  }

  function closeModal() {
    courseModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Bind clicks on Course card buttons
  document.querySelectorAll('.course-card').forEach(card => {
    const btn = card.querySelector('.course-card__link');
    const courseId = card.getAttribute('data-course');

    if (btn && courseId) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openModal(courseId);
      });
    }
  });

  // Modal close handlers
  modalClose.addEventListener('click', closeModal);
  courseModal.addEventListener('click', (e) => {
    if (e.target === courseModal) closeModal();
  });

  // Handle Free Trial click from modal
  modalTrialBtn.addEventListener('click', () => {
    closeModal();
    // Autoselect course in dropdown
    const courseSelect = document.getElementById('course');
    if (courseSelect && activeCourseId) {
      // map activeCourseId to select option values
      let selectValue = "";
      if (activeCourseId === 'qaida') selectValue = "نورانی قاعدہ";
      else if (activeCourseId === 'nazira') selectValue = "ناظرہ قرآن";
      else if (activeCourseId === 'hifz') selectValue = "حفظ قرآن";
      else if (activeCourseId === 'tafseer') selectValue = "ترجمہ و تفسیر";

      if (selectValue) {
        courseSelect.value = selectValue;
      }
    }
  });

  // Update modal language if language toggle is clicked while modal is open
  const originalToggle = langToggle.addEventListener;
  langToggle.addEventListener('click', () => {
    if (courseModal.classList.contains('open') && activeCourseId) {
      openModal(activeCourseId);
    }
  });

  // ══════════════════════════════
  //  SMOOTH SCROLL POLYFILL
  // ══════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
