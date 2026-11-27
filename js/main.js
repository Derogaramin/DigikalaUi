/* ============================================
   DigiKala UI Kit - Main JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initMegaMenu();
  initProductCarousels();
  initHeroCarousel();
  initTabs();
  initQuantityControls();
  initAddToCart();
  initBackToTop();
  initSearchSuggest();
  initStickyHeader();
});

/* ---------- Mobile Menu ---------- */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.main-nav');
  const overlay = document.querySelector('.nav-overlay');

  if (!toggle || !nav) return;

  // Create overlay if not exists
  const overlayEl = overlay || document.createElement('div');
  overlayEl.className = 'nav-overlay';
  if (!overlay) document.body.appendChild(overlayEl);

  toggle.addEventListener('click', function() {
    nav.classList.toggle('open');
    overlayEl.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  overlayEl.addEventListener('click', function() {
    nav.classList.remove('open');
    overlayEl.classList.remove('open');
    document.body.style.overflow = '';
  });
}

/* ---------- Mega Menu ---------- */
function initMegaMenu() {
  const items = document.querySelectorAll('.nav-item.has-mega');
  items.forEach(item => {
    const link = item.querySelector('.nav-link');
    if (window.innerWidth <= 768 && link) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        item.classList.toggle('open');
      });
    }
  });
}

/* ---------- Product Carousels ---------- */
function initProductCarousels() {
  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const inner = carousel.querySelector('.product-carousel-inner');
    const prevBtn = carousel.querySelector('.carousel-arrow.prev');
    const nextBtn = carousel.querySelector('.carousel-arrow.next');
    if (!inner) return;

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        // RTL: prev goes right (positive direction)
        inner.scrollBy({ left: 400, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        inner.scrollBy({ left: -400, behavior: 'smooth' });
      });
    }
  });
}

/* ---------- Hero Carousel ---------- */
function initHeroCarousel() {
  const carousels = document.querySelectorAll('.hero-carousel');
  carousels.forEach(carousel => {
    const slides = carousel.querySelector('.hero-slides');
    const dots = carousel.querySelectorAll('.hero-dot');
    const prevBtn = carousel.querySelector('.hero-control.prev');
    const nextBtn = carousel.querySelector('.hero-control.next');
    if (!slides) return;

    let current = 0;
    const total = slides.children.length;

    function goTo(index) {
      current = (index + total) % total;
      // RTL: translate positive direction
      slides.style.transform = `translateX(${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

    // Auto-play
    let interval = setInterval(() => goTo(current + 1), 5000);

    carousel.addEventListener('mouseenter', () => clearInterval(interval));
    carousel.addEventListener('mouseleave', () => {
      interval = setInterval(() => goTo(current + 1), 5000);
    });
  });
}

/* ---------- Tabs ---------- */
function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach(tabGroup => {
    const links = tabGroup.querySelectorAll('.tab-link');
    const contents = tabGroup.querySelectorAll('.tab-content');
    links.forEach(link => {
      link.addEventListener('click', () => {
        const target = link.getAttribute('data-tab');
        links.forEach(l => l.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        link.classList.add('active');
        const content = tabGroup.querySelector(`[data-tab-content="${target}"]`);
        if (content) content.classList.add('active');
      });
    });
  });

  // Auth tabs
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-auth');
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      const form = document.querySelector(`[data-auth-form="${target}"]`);
      if (form) form.classList.add('active');
    });
  });
}

/* ---------- Quantity Controls ---------- */
function initQuantityControls() {
  document.querySelectorAll('.quantity-control').forEach(control => {
    const decBtn = control.querySelector('.quantity-dec');
    const incBtn = control.querySelector('.quantity-inc');
    const valueEl = control.querySelector('.quantity-value');

    if (!valueEl) return;
    let value = parseInt(valueEl.textContent) || 1;

    if (decBtn) {
      decBtn.addEventListener('click', () => {
        if (value > 1) {
          value--;
          valueEl.textContent = value;
          updateCartTotals();
        }
      });
    }

    if (incBtn) {
      incBtn.addEventListener('click', () => {
        value++;
        valueEl.textContent = value;
        updateCartTotals();
      });
    }
  });
}

/* ---------- Add to Cart ---------- */
function initAddToCart() {
  document.querySelectorAll('[data-add-to-cart]').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const productName = this.getAttribute('data-product-name') || 'محصول';
      showToast(`${productName} به سبد خرید اضافه شد`, 'success');

      // Update cart badge
      const badge = document.querySelector('.cart-badge .badge');
      if (badge) {
        let count = parseInt(badge.textContent) || 0;
        count++;
        badge.textContent = count;
        badge.style.display = 'flex';
      }
    });
  });
}

/* ---------- Back to Top ---------- */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.innerHTML = '↑';
  btn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background-color: var(--color-primary);
    color: white;
    border: none;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 100;
    transition: all 0.3s;
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 400 ? 'flex' : 'none';
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Search Suggestion ---------- */
function initSearchSuggest() {
  const searchInput = document.querySelector('.search-box input');
  if (!searchInput) return;

  const suggestions = [
    'گوشی موبایل سامسونگ',
    'لپ تاپ لنوو',
    'هدفون بلوتوثی',
    'ساعت هوشمند',
    'کفش ورزشی',
    'تلویزیون ال‌جی',
    'ماشین لباسشویی',
    'یخچال فریزر'
  ];

  const dropdown = document.createElement('div');
  dropdown.className = 'search-dropdown';
  dropdown.style.cssText = `
    position: absolute;
    top: 100%;
    right: 0;
    left: 0;
    background: white;
    border: 1px solid var(--color-border);
    border-radius: 0 0 8px 8px;
    box-shadow: 0 4px 16px rgba(0,0,0,0.08);
    z-index: 50;
    display: none;
    max-height: 320px;
    overflow-y: auto;
  `;
  searchInput.parentElement.appendChild(dropdown);

  searchInput.addEventListener('focus', function() {
    if (this.value.length >= 0) {
      showSuggestions(suggestions);
    }
  });

  searchInput.addEventListener('input', function() {
    const q = this.value.toLowerCase();
    const filtered = suggestions.filter(s => s.includes(q) || s.toLowerCase().includes(q));
    showSuggestions(filtered);
  });

  document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-box')) {
      dropdown.style.display = 'none';
    }
  });

  function showSuggestions(items) {
    if (!items.length) {
      dropdown.style.display = 'none';
      return;
    }
    dropdown.innerHTML = items.map(item => `
      <a href="search.html?q=${encodeURIComponent(item)}" style="display:block;padding:10px 16px;font-size:0.85rem;color:var(--color-text);border-bottom:1px solid var(--color-border-light);">
        ${item}
      </a>
    `).join('');
    dropdown.style.display = 'block';
  }
}

/* ---------- Sticky Header ---------- */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 100) {
      header.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    } else {
      header.style.boxShadow = 'var(--shadow-sm)';
    }
    lastScroll = currentScroll;
  });
}

/* ---------- Toast Notification ---------- */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
    </svg>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ---------- Cart Totals Update ---------- */
function updateCartTotals() {
  const cartItems = document.querySelectorAll('.cart-item');
  let subtotal = 0;

  cartItems.forEach(item => {
    const priceText = item.querySelector('.cart-item-price .price-final')?.textContent || '0';
    const price = parseInt(priceText.replace(/[^0-9]/g, '')) || 0;
    const qty = parseInt(item.querySelector('.quantity-value')?.textContent) || 1;
    subtotal += price * qty;
  });

  const subtotalEl = document.querySelector('.summary-subtotal .price-final');
  if (subtotalEl) {
    subtotalEl.textContent = subtotal.toLocaleString('fa-IR') + ' تومان';
  }

  const totalEl = document.querySelector('.summary-total .price-final');
  if (totalEl) {
    const shipping = 35000;
    totalEl.textContent = (subtotal + shipping).toLocaleString('fa-IR') + ' تومان';
  }
}

/* ---------- Persian Number Helper ---------- */
function toPersianNum(num) {
  return num.toString().replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
}

/* ---------- Filter Toggle (Category Page) ---------- */
function toggleFilterGroup(header) {
  const group = header.parentElement;
  const options = group.querySelector('.filter-options, .price-range');
  if (options) {
    options.style.display = options.style.display === 'none' ? 'block' : 'none';
    group.classList.toggle('collapsed');
  }
}

/* ---------- Address / Shipping selection ---------- */
document.addEventListener('click', function(e) {
  if (e.target.closest('.address-card')) {
    document.querySelectorAll('.address-card').forEach(c => c.classList.remove('selected'));
    e.target.closest('.address-card').classList.add('selected');
  }
  if (e.target.closest('.shipping-option')) {
    document.querySelectorAll('.shipping-option').forEach(c => c.classList.remove('selected'));
    e.target.closest('.shipping-option').classList.add('selected');
  }
  if (e.target.closest('.payment-method')) {
    document.querySelectorAll('.payment-method').forEach(c => c.classList.remove('selected'));
    e.target.closest('.payment-method').classList.add('selected');
  }
});

/* ---------- Remove from Cart ---------- */
document.addEventListener('click', function(e) {
  if (e.target.closest('.cart-item-remove')) {
    const item = e.target.closest('.cart-item');
    if (item) {
      item.style.opacity = '0';
      item.style.transform = 'translateX(-100%)';
      item.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        item.remove();
        updateCartTotals();
        showToast('محصول از سبد حذف شد', 'warning');
      }, 300);
    }
  }
});

/* ---------- OTP Input Auto-advance ---------- */
document.querySelectorAll('.otp-input').forEach((input, index, inputs) => {
  input.addEventListener('input', function() {
    if (this.value.length === 1 && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });
  input.addEventListener('keydown', function(e) {
    if (e.key === 'Backspace' && !this.value && index > 0) {
      inputs[index - 1].focus();
    }
  });
});

/* ============================================
   EXTENDED INTERACTIONS (v2)
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  initAccordion();
  initAdminMobileMenu();
  initFaqCategories();
  initChartHover();
  initTableRowSelection();
  initCopyToClipboard();
});

/* ---------- Accordion ---------- */
function initAccordion() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', function() {
      const item = this.parentElement;
      const wasOpen = item.classList.contains('open');

      // Close siblings in same accordion (single-open behavior)
      const accordion = item.closest('.accordion');
      if (accordion) {
        accordion.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      }

      if (!wasOpen) {
        item.classList.add('open');
      }
    });
  });
}

/* ---------- Admin Mobile Menu ---------- */
function initAdminMobileMenu() {
  const toggle = document.querySelector('.admin-menu-toggle');
  const sidebar = document.querySelector('.admin-sidebar');
  if (!toggle || !sidebar) return;

  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);

  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
  });

  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  });
}

/* ---------- FAQ Categories ---------- */
function initFaqCategories() {
  document.querySelectorAll('.faq-category').forEach(cat => {
    cat.addEventListener('click', function() {
      document.querySelectorAll('.faq-category').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      const target = this.getAttribute('data-category');
      if (target) {
        document.querySelectorAll('.accordion-item').forEach(item => {
          const cat = item.getAttribute('data-category') || '';
          if (target === 'all' || cat === target) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      }
    });
  });
}

/* ---------- Chart Hover ---------- */
function initChartHover() {
  document.querySelectorAll('.bar-chart-item').forEach(item => {
    const bar = item.querySelector('.bar-chart-bar');
    if (!bar) return;
    // Set value display from data attribute
    const value = bar.getAttribute('data-value');
    if (value) {
      const valueEl = item.querySelector('.bar-chart-value');
      if (valueEl) valueEl.textContent = value;
    }
    // Set height from data-percent
    const percent = bar.getAttribute('data-percent') || 50;
    bar.style.height = percent + '%';
  });
}

/* ---------- Table Row Selection ---------- */
function initTableRowSelection() {
  document.querySelectorAll('.data-table .select-all').forEach(cb => {
    cb.addEventListener('change', function() {
      const table = this.closest('.data-table');
      table.querySelectorAll('.row-checkbox input[type="checkbox"]').forEach(c => {
        c.checked = this.checked;
      });
    });
  });
}

/* ---------- Copy to Clipboard ---------- */
function initCopyToClipboard() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', function() {
      const target = this.getAttribute('data-copy');
      const el = document.querySelector(target);
      if (el) {
        const text = el.textContent || el.value;
        navigator.clipboard.writeText(text).then(() => {
          showToast('کپی شد', 'success');
        }).catch(() => {
          showToast('خطا در کپی', 'error');
        });
      }
    });
  });
}

/* ---------- Confirm Action ---------- */
function confirmAction(message, callback) {
  if (window.confirm(message)) {
    callback();
  }
}

/* ---------- Print Receipt ---------- */
function printReceipt() {
  window.print();
}
