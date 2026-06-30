/* ===== NAVBAR SCROLL EFFECT ===== */
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');
const allNavLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Update active nav link
  const sections = document.querySelectorAll('section[id]');
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      allNavLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
});

/* ===== MOBILE MENU ===== */
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
allNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

/* ===== BOOKING FORM ===== */
// Set minimum dates to today
const today = new Date().toISOString().split('T')[0];
const checkIn = document.getElementById('checkIn');
const checkOut = document.getElementById('checkOut');
checkIn.setAttribute('min', today);
checkOut.setAttribute('min', today);

checkIn.addEventListener('change', () => {
  checkOut.setAttribute('min', checkIn.value);
  if (checkOut.value && checkOut.value < checkIn.value) {
    checkOut.value = '';
  }
});

function handleBooking(e) {
  e.preventDefault();
  const checkin = document.getElementById('checkIn').value;
  const checkout = document.getElementById('checkOut').value;
  const guests = document.getElementById('guests').value;
  const room = document.getElementById('roomType').value;

  if (!checkin || !checkout) {
    showToast('⚠️ Please select check-in and check-out dates.');
    return;
  }

  // Create WhatsApp booking message
  const message = encodeURIComponent(
    `Hello Hotel Sky Blue & Suites! I'd like to book:\n` +
    `• Room: ${room.charAt(0).toUpperCase() + room.slice(1)}\n` +
    `• Check-in: ${checkin}\n` +
    `• Check-out: ${checkout}\n` +
    `• Guests: ${guests}\n\n` +
    `Please confirm availability. Thank you!`
  );

  showToast('✅ Redirecting to WhatsApp to complete booking...');
  setTimeout(() => {
    window.open(`https://wa.me/8801619125434?text=${message}`, '_blank');
  }, 1500);
}

/* ===== CONTACT FORM ===== */
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const phone = document.getElementById('contactPhone2').value;
  const message = document.getElementById('contactMessage').value;

  const waMessage = encodeURIComponent(
    `Hello! My name is ${name}.\nPhone: ${phone}\n\n${message}`
  );

  showToast(`✅ Thank you ${name}! Connecting you now...`);
  setTimeout(() => {
    window.open(`https://wa.me/8801619125434?text=${waMessage}`, '_blank');
  }, 1500);

  e.target.reset();
}

/* ===== TOAST NOTIFICATION ===== */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ===== SCROLL REVEAL ANIMATION ===== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(
  '.room-card, .amenity-card, .testimonial-card, .about-content, .about-images, .contact-info, .contact-form-wrap, .gallery-item, .feature-item'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

/* ===== SMOOTH SCROLL + HERO PARALLAX ===== */
window.addEventListener('scroll', () => {
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    heroImg.style.transform = `scale(1.1) translateY(${window.scrollY * 0.1}px)`;
  }
});

/* ===== HERO SCROLL HINT HIDE ===== */
const scrollHint = document.getElementById('scrollHint');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100 && scrollHint) {
    scrollHint.style.opacity = '0';
  } else if (scrollHint) {
    scrollHint.style.opacity = '1';
  }
}, { passive: true });

/* ===== ROOM BOOKING BUTTONS ===== */
document.querySelectorAll('.btn-room-book').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const roomName = btn.closest('.room-card').querySelector('.room-name').textContent;
    const message = encodeURIComponent(
      `Hello! I'd like to book the "${roomName}" at Hotel Sky Blue & Suites. Please let me know availability and pricing. Thank you!`
    );
    window.open(`https://wa.me/8801619125434?text=${message}`, '_blank');
  });
});

/* ===== GALLERY ITEM CLICK (Lightbox feel) ===== */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(0,0,0,0.95);
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; animation: fadeIn 0.3s ease;
    `;

    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`;
    document.head.appendChild(style);

    const imgEl = document.createElement('img');
    imgEl.src = img.src;
    imgEl.style.cssText = 'max-height: 90vh; max-width: 90vw; border-radius: 12px; object-fit: contain;';

    const closeHint = document.createElement('p');
    closeHint.textContent = 'Click anywhere to close';
    closeHint.style.cssText = 'color: rgba(255,255,255,0.5); position: absolute; bottom: 24px; font-size: 0.85rem;';

    overlay.appendChild(imgEl);
    overlay.appendChild(closeHint);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    overlay.addEventListener('click', () => {
      document.body.removeChild(overlay);
      document.body.style.overflow = '';
    });
  });
});

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 50;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 30);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = entry.target.querySelectorAll('.stat-num');
      statNums.forEach(num => {
        const text = num.textContent;
        if (text.includes('50')) animateCounter(num, 50, '+');
        if (text.includes('4.8')) { num.textContent = '4.8★'; }
        if (text.includes('24/7')) { num.textContent = '24/7'; }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

console.log('🏨 Hotel Sky Blue & Suites website loaded.');
