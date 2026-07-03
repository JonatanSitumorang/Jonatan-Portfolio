// ========================
// DARK MODE TOGGLE
// ========================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check localStorage untuk tema yang disimpan
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
  themeToggle.textContent = '☀️';
} else {
  themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  
  if (document.body.classList.contains('light-mode')) {
    themeToggle.textContent = '☀️';
    localStorage.setItem('theme', 'light');
  } else {
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'dark');
  }
});

// ========================
// TYPING EFFECT
// ========================
const subtitle = document.querySelector('.subtitle');
const words = ['IT Support', 'Problem Solver', 'IT Engineer', 'Technical Skill'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentWord = words[wordIndex];
  if (isDeleting) {
    subtitle.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    subtitle.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }
  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    setTimeout(type, 1500);
    return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }
  setTimeout(type, isDeleting ? 80 : 120);
}
type();

// ========================
// SCROLL ANIMATION (FADE IN)
// ========================
const fadeElements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });
fadeElements.forEach(el => observer.observe(el));

// ========================
// ACTIVE NAV LINK
// ========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ========================
// SKILL BAR ANIMASI
// ========================
const skillBars = document.querySelectorAll('.skill-bar-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const targetWidth = bar.style.width;
      bar.style.width = '0%';
      setTimeout(() => {
        bar.style.transition = 'width 1.2s ease';
        bar.style.width = targetWidth;
      }, 200);
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ========================
// COUNTER ANIMASI (COUNT UP)
// ========================
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + '+';
    }
  }, 16);
}

const statNumbers = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const raw = el.textContent.replace('+', '').trim();
      const target = parseInt(raw);
      if (!isNaN(target)) animateCounter(el, target);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => statObserver.observe(el));

// ========================
// SKILLS COUNTER COUNT UP
// ========================
const counterNums = document.querySelectorAll('.skills-counter-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      // ambil angka dari teks seperti "🚀 10+"
      const match = el.textContent.match(/\d+/);
      if (match) {
        const emoji = el.textContent.match(/[\p{Emoji}]/u)?.[0] || '';
        const target = parseInt(match[0]);
        let start = 0;
        const increment = target / (1200 / 16);
        const timer = setInterval(() => {
          start += increment;
          if (start >= target) {
            el.textContent = emoji + ' ' + target + '+';
            clearInterval(timer);
          } else {
            el.textContent = emoji + ' ' + Math.floor(start) + '+';
          }
        }, 16);
      }
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counterNums.forEach(el => counterObserver.observe(el));

// ========================
// MOUSE GLOW EFFECT DI HERO
// ========================
const hero = document.querySelector('#hero');
if (hero) {
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    hero.style.background = `radial-gradient(ellipse at ${x}px ${y}px, #1a1a3e 0%, #0f0f1a 60%)`;
  });
  hero.addEventListener('mouseleave', () => {
    hero.style.background = 'radial-gradient(ellipse at center, #1a1a3e 0%, #0f0f1a 70%)';
  });
}

// ========================
// FLOATING PARTICLES DI HERO
// ========================
function createParticles() {
  const heroSection = document.querySelector('#hero');
  if (!heroSection) return;

  for (let i = 0; i < 20; i++) {
    const dot = document.createElement('div');
    dot.classList.add('particle');
    dot.style.left = Math.random() * 100 + '%';
    dot.style.top = Math.random() * 100 + '%';
    dot.style.animationDuration = (Math.random() * 10 + 6) + 's';
    dot.style.animationDelay = (Math.random() * 5) + 's';
    dot.style.width = dot.style.height = (Math.random() * 4 + 2) + 'px';
    heroSection.appendChild(dot);
  }
}
createParticles();

// ========================
// SKILL CARD TILT EFFECT
// ========================
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ========================
// FORM SUBMISSION
// ========================
const form = document.querySelector('.contact-form');
if (form) {
  const nameInput = form.querySelector('input[type="text"]');
  const emailInput = form.querySelector('input[type="email"]');
  const messageInput = form.querySelector('textarea');
  const submitBtn = form.querySelector('button');

  form.addEventListener('submit', function (e) {
    [nameInput, emailInput, messageInput].forEach(el => {
      el.style.borderColor = '';
    });

    let isValid = true;
    if (nameInput.value.trim() === '') {
      nameInput.style.borderColor = 'red';
      isValid = false;
    }
    if (!emailInput.value.includes('@')) {
      emailInput.style.borderColor = 'red';
      isValid = false;
    }
    if (messageInput.value.trim() === '') {
      messageInput.style.borderColor = 'red';
      isValid = false;
    }
    
    if (!isValid) {
      e.preventDefault();
      return;
    }

    // Prevent default form submission
    e.preventDefault();
    
    // Show loading state
    submitBtn.textContent = '⏳ Sending...';
    submitBtn.disabled = true;

    // Send form via fetch
    const formData = new FormData(form);
    fetch('https://formspree.io/f/xpqgokbv', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        // Show success popup
        showSuccessPopup();
        form.reset();
        submitBtn.textContent = 'Send Message 🚀';
        submitBtn.disabled = false;
      } else {
        showErrorPopup();
        submitBtn.textContent = 'Send Message 🚀';
        submitBtn.disabled = false;
      }
    })
    .catch(error => {
      console.error('Error:', error);
      showErrorPopup();
      submitBtn.textContent = 'Send Message 🚀';
      submitBtn.disabled = false;
    });
  });

  // Success popup
  function showSuccessPopup() {
    const popup = document.createElement('div');
    popup.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: #00b894;
      color: white;
      padding: 2rem;
      border-radius: 12px;
      z-index: 10000;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
      text-align: center;
      font-weight: 600;
      font-size: 1.1rem;
      animation: popupSlideIn 0.3s ease;
    `;
    popup.innerHTML = '✅ Message Sent Successfully!';
    
    document.body.appendChild(popup);
    
    setTimeout(() => {
      popup.style.animation = 'popupSlideOut 0.3s ease';
      setTimeout(() => popup.remove(), 300);
    }, 3000);
  }

  // Error popup
  function showErrorPopup() {
    const popup = document.createElement('div');
    popup.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: #ff6b6b;
      color: white;
      padding: 2rem;
      border-radius: 12px;
      z-index: 10000;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
      text-align: center;
      font-weight: 600;
      font-size: 1.1rem;
      animation: popupSlideIn 0.3s ease;
    `;
    popup.innerHTML = '❌ Failed to send message. Please try again.';
    
    document.body.appendChild(popup);
    
    setTimeout(() => {
      popup.style.animation = 'popupSlideOut 0.3s ease';
      setTimeout(() => popup.remove(), 300);
    }, 3000);
  }
}

/// ========================
// PROJECT MODAL
// ========================
const projectModal = document.getElementById('projectModal');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTags = document.getElementById('modalTags');
const modalDemo = document.getElementById('modalDemo');
const modalCode = document.getElementById('modalCode');

if (projectModal && modalClose && modalOverlay) {

  document.querySelectorAll('.project-card').forEach(card => {
    const arrowBtn = card.querySelector('.project-arrow-btn');
    if (!arrowBtn) return;

    arrowBtn.addEventListener('click', (e) => {
      e.stopPropagation();

      const cardImg = card.querySelector('.project-img-wrap img');
      const imgSrc = cardImg && cardImg.src && cardImg.src !== window.location.href
        ? cardImg.src : '';

      if (modalImg) {
        modalImg.src = imgSrc;
        modalImg.alt = card.dataset.title || '';
        modalImg.style.display = imgSrc ? 'block' : 'none';
      }
      if (modalTitle) modalTitle.textContent = card.dataset.title || '';
      if (modalDesc)  modalDesc.textContent  = card.dataset.desc  || '';
      if (modalDemo)  modalDemo.href          = card.dataset.demo  || '#';
      if (modalCode)  modalCode.href          = card.dataset.code  || '#';

      if (modalTags) {
        modalTags.innerHTML = '';
        (card.dataset.tags || '').split(',').forEach(tag => {
          const span = document.createElement('span');
          span.textContent = tag.trim();
          modalTags.appendChild(span);
        });
      }

      projectModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeProjectModal);
  modalOverlay.addEventListener('click', closeProjectModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
}

// ========================
// CERT MODAL
// ========================
const certModal = document.getElementById('certModal');
const certModalOverlay = document.getElementById('certModalOverlay');
const certModalClose = document.getElementById('certModalClose');
const certModalImg = document.getElementById('certModalImg');
const certModalTitle = document.getElementById('certModalTitle');
const certModalIssuer = document.getElementById('certModalIssuer');
const certModalYear = document.getElementById('certModalYear');
const certModalLink = document.getElementById('certModalLink');

if (certModal && certModalClose && certModalOverlay) {
  document.querySelectorAll('.cert-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const certCard = btn.closest('.cert-card');
      const certImg = certCard.querySelector('.cert-img-wrap img');
      const imgSrc = certImg && certImg.src && certImg.src !== window.location.href ? certImg.src : '';

      const certBody = certCard.querySelector('.cert-body');
      const certTitle = certBody.querySelector('h3').textContent;
      const certIssuerText = certBody.querySelector('.cert-issuer').textContent;
      const certYearText = certBody.querySelector('.cert-year').textContent;
      const certLink = certCard.dataset.certlink || '#';

      if (certModalImg) {
        certModalImg.src = imgSrc;
        certModalImg.alt = certTitle;
        certModalImg.style.display = imgSrc ? 'block' : 'none';
      }
      if (certModalTitle) certModalTitle.textContent = certTitle;
      if (certModalIssuer) certModalIssuer.textContent = certIssuerText;
      if (certModalYear) certModalYear.textContent = certYearText;
      if (certModalLink) {
        certModalLink.href = certLink;
        // Sembunyikan tombol jika link nya #
        if (certLink === '#') {
          certModalLink.style.display = 'none';
        } else {
          certModalLink.style.display = 'inline-block';
        }
      }

      certModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeCertModal() {
    certModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  certModalClose.addEventListener('click', closeCertModal);
  certModalOverlay.addEventListener('click', closeCertModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCertModal();
  });
}
