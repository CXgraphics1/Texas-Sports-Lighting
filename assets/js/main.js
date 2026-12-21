// ===================== MOBILE NAV & DROPDOWNS =====================
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // don't let this bubble to document click
    const isOpen = siteNav.classList.toggle('is-open'); // matches CSS
    navToggle.setAttribute('aria-expanded', String(isOpen));

    // When closing the nav, also close any open submenus
    if (!isOpen) {
      document.querySelectorAll('.has-sub').forEach(el => el.classList.remove('open'));
      document.querySelectorAll('.has-sub .sub-toggle').forEach(btn => {
        btn.setAttribute('aria-expanded', 'false');
      });
    }
  });
}

// Services (and other) submenus
document.querySelectorAll('.has-sub .sub-toggle').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent document click from immediately closing

    const parent = e.currentTarget.closest('.has-sub');
    const isOpen = parent.classList.toggle('open');

    // Update aria-expanded for this button
    btn.setAttribute('aria-expanded', String(isOpen));

    // Close other open submenus
    document.querySelectorAll('.has-sub').forEach(sib => {
      if (sib !== parent) {
        sib.classList.remove('open');
        const sibBtn = sib.querySelector('.sub-toggle');
        if (sibBtn) sibBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });
});

// Close submenus (and optionally nav) when clicking elsewhere
document.addEventListener('click', () => {
  document.querySelectorAll('.has-sub').forEach(el => el.classList.remove('open'));
  document.querySelectorAll('.has-sub .sub-toggle').forEach(btn => {
    btn.setAttribute('aria-expanded', 'false');
  });
  // Note: we are NOT closing the whole nav here so the mobile menu
  // stays open until the user taps the burger again.
});


// ===================== SIMPLE LIGHTBOX =====================
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<img alt=""/>';
document.body.appendChild(lightbox);

document.addEventListener('click', (e) => {
  const t = e.target;

  // Open lightbox
  if (t.matches('[data-lightbox]')) {
    e.preventDefault();
    const src = t.getAttribute('href') || t.getAttribute('src');
    lightbox.querySelector('img').src = src;
    lightbox.classList.add('open');
    return;
  }

  // Close lightbox when clicking on the overlay
  if (t === lightbox) {
    lightbox.classList.remove('open');
  }
});


// ===================== BASIC FORM VALIDATION =====================
function validateRequired(form) {
  let ok = true;
  form.querySelectorAll('[required]').forEach(el => {
    if (!el.value.trim()) {
      ok = false;
      el.setCustomValidity('This field is required');
      el.reportValidity();
    } else {
      el.setCustomValidity('');
    }
  });
  return ok;
}

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-validate]').forEach(form => {
    form.addEventListener('submit', (e) => {
      if (!validateRequired(form)) e.preventDefault();
    });
  });
});




// ===================== GLOBAL FOOTER REPLACE =====================
window.addEventListener('DOMContentLoaded', () => {
  const newFooterHTML = `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <div class="brand cluster">
          <img class="brand-mark" src="/assets/img/Logo.png" alt="" />
          <span class="brand-text">Texas Sports Lighting</span>
        </div>
        <p class="muted">
          Premium LED sports lighting solutions for fields, courts, arenas, and aquatic facilities across the U.S.
        </p>
        <p class="muted small">© 2025 Texas Sports Lighting. All rights reserved.</p>
      </div>
      <div>
        <h4>Company</h4>
        <ul class="link-list">
          <li><a href="/about.html">About</a></li>
          <li><a href="/products.html">Products</a></li>
          <li><a href="/controls.html">Controls</a></li>
          <li><a href="/retrofit-new-build.html">Retrofits &amp; New Build</a></li>
        </ul>
      </div>
      <div>
        <h4>Services</h4>
        <ul class="link-list">
          <li><a href="/services/tennis-centers.html">Tennis Centers</a></li>
          <li><a href="/services/football-stadium.html">Football Stadium</a></li>
          <li><a href="/services/indoor-arenas.html">Indoor Arenas</a></li>
          <li><a href="/services/aquatic-centers.html">Aquatic Centers</a></li>
          <li><a href="/services/sports-complex.html">Sports Complex</a></li>
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul class="link-list">
          <li><a href="mailto:info@texassportslighting.com">info@texassportslighting.com</a></li>
          <li>503-828-8770</li>
          <li><a href="/contact.html">Request a Quote</a></li>
        </ul>
        <div class="social cluster">
          <a href="https://www.facebook.com/p/Texas-Sports-Lighting-LLC-61575293167609/" target="_blank" rel="noopener" aria-label="Facebook"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M13 22v-9h3l1-4h-4V7c0-1.03.34-2 2-2h2V1h-3c-3.09 0-5 1.91-5 5v3H6v4h3v9h4z"/></svg></a>
          <a href="https://www.instagram.com/texassportslighting/" target="_blank" rel="noopener" aria-label="Instagram"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm0 2h10c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3zm5 2a6 6 0 100 12A6 6 0 0012 6zm0 2a4 4 0 110 8 4 4 0 010-8zm6.5-.25a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z"/></svg></a>
        </div>
      </div>
    </div>
  </footer>
  `;

  const oldFooter = document.querySelector('footer.site-footer');
  if (oldFooter) {
    oldFooter.outerHTML = newFooterHTML;
  }
});
