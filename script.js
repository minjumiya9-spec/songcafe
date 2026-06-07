// The Slow Sip Cafe - Static Script

// Static Menu Items
const MENU_ITEMS = [
  {
    id: 'signature-latte-croissant',
    name: '시그니처 라떼 & 크로와상',
    englishName: 'Signature Latte & Croissant',
    description: 'Our perfectly balanced espresso blended with silky steamed milk, paired with a buttery, flaky croissant baked fresh daily.',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1200&q=80',
    tag: 'House Special'
  },
  {
    id: 'hand-drip-coffee',
    name: '콜드 브루 / 핸드 드립',
    englishName: 'Hand-drip Coffee',
    description: 'Carefully sourced single-origin beans, brewed slowly for clarity and complex notes.',
    price: 7000,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'vanilla-bean-latte',
    name: '바닐라 빈 라떼',
    englishName: 'Vanilla Bean Latte',
    description: 'Rich espresso swirled with real Madagascar vanilla bean syrup and velvety milk.',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cinnamon-roll',
    name: '시나몬 롤',
    englishName: 'Cinnamon Roll',
    description: 'Warm, soft dough spiraled with fragrant cinnamon and topped with cream cheese glaze.',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=800&q=80'
  }
];

// Initial state
let cart = [];

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  // Load existing cart from local storage
  loadCart();

  // Render original list UI
  renderMenu();
  updateCartUI();

  // Initialize all Lucide Icons in HTML
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Setup Event Listeners
  setupInteractions();
});

// Load cart structure
function loadCart() {
  try {
    const saved = localStorage.getItem('slow_sip_cart');
    if (saved) {
      cart = JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed parsing cart state:', e);
    cart = [];
  }
}

// Save cart structure
function saveCart() {
  try {
    localStorage.setItem('slow_sip_cart', JSON.stringify(cart));
  } catch (e) {
    console.error('Failed saving cart state:', e);
  }
  updateCartUI();
}

// Render menu items dynamically to HTML
function renderMenu() {
  const mainSpecialContainer = document.getElementById('main-special-container');
  const otherItemsContainer = document.getElementById('other-items-container');

  if (!mainSpecialContainer || !otherItemsContainer) return;

  const mainSpecial = MENU_ITEMS.find(item => item.id === 'signature-latte-croissant');
  const otherItems = MENU_ITEMS.filter(item => item.id !== 'signature-latte-croissant');

  // 1. Render Main Signature Card
  if (mainSpecial) {
    mainSpecialContainer.innerHTML = `
      <div class="w-full bg-[#fdfdfb] rounded-brand-xl overflow-hidden shadow-sm border border-brand-beige-dark/40 mb-8 transition-transform duration-300 hover:-translate-y-1">
        <div class="relative h-64 sm:h-80 w-full overflow-hidden">
          <img
            src="${mainSpecial.image}"
            alt="${mainSpecial.englishName}"
            referrerpolicy="no-referrer"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-brand-charcoal/30 to-transparent"></div>
        </div>

        <div class="p-6 sm:p-8">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-beige-dim text-brand-charcoal-muted font-sans font-medium text-xs rounded-full mb-3.5 border border-brand-beige-dark/60">
            <i data-lucide="sparkles" class="w-3 h-3 text-brand-accent animate-pulse"></i>
            <span>${mainSpecial.tag}</span>
          </div>

          <div class="mb-3">
            <h3 class="font-serif text-2xl md:text-3xl text-brand-primary font-bold">
              ${mainSpecial.englishName}
            </h3>
            <p class="font-sans text-xs text-brand-charcoal-muted uppercase tracking-wider font-semibold mt-1">
              ${mainSpecial.name}
            </p>
          </div>

          <p class="font-sans text-sm md:text-base text-brand-charcoal-muted leading-relaxed mb-6">
            ${mainSpecial.description}
          </p>

          <div class="flex items-center justify-between pt-4 border-t border-brand-beige-dim">
            <div class="flex flex-col">
              <span class="font-sans text-xs text-brand-charcoal-muted font-medium mb-0.5">Price</span>
              <span class="font-serif text-lg sm:text-xl font-bold text-brand-charcoal">
                ${mainSpecial.price.toLocaleString()} KRW
              </span>
            </div>

            <button
              id="add-btn-${mainSpecial.id}"
              onclick="addToCart('${mainSpecial.id}')"
              class="px-6 py-2.5 bg-brand-primary hover:bg-brand-primary-hover text-brand-beige rounded-full font-sans text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-sm hover:shadow"
            >
              <i data-lucide="plus" class="w-4 h-4"></i>
              <span>Add to Sip</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // 2. Render remaining stack items
  otherItemsContainer.innerHTML = otherItems.map(item => `
    <div class="w-full bg-[#fdfdfb] rounded-brand-lg p-5 flex items-center justify-between shadow-sm hover:shadow border border-brand-beige-dark/30 gap-4 transition-transform duration-200 hover:translate-x-0.5">
      <div class="flex items-center gap-4 flex-1">
        <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-brand-md overflow-hidden bg-brand-beige flex-shrink-0">
          <img
            src="${item.image}"
            alt="${item.englishName}"
            referrerpolicy="no-referrer"
            class="w-full h-full object-cover"
          />
        </div>

        <div class="flex-1">
          <h4 class="font-serif text-lg font-bold text-brand-primary">
            ${item.englishName}
          </h4>
          <p class="font-sans text-xs text-brand-charcoal-muted tracking-wider font-semibold">
            ${item.name}
          </p>
          <p class="font-sans text-xs text-brand-charcoal-muted line-clamp-2 leading-relaxed mt-1.5 pr-2 hidden sm:block">
            ${item.description}
          </p>
          <span class="font-serif text-sm font-bold text-brand-charcoal block mt-2 sm:hidden">
            ${item.price.toLocaleString()} KRW
          </span>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row items-end sm:items-center gap-3 justify-end h-full">
        <span class="font-serif text-sm font-bold text-brand-charcoal hidden sm:block">
          ${item.price.toLocaleString()} KRW
        </span>

        <button
          id="add-btn-${item.id}"
          onclick="addToCart('${item.id}')"
          class="w-9 h-9 sm:w-10 sm:h-10 bg-brand-beige-dim hover:bg-brand-primary text-brand-charcoal hover:text-brand-beige rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer shadow-sm"
          aria-label="Add ${item.englishName} to order"
        >
          <i data-lucide="plus" class="w-4 h-4 sm:w-5 sm:h-5"></i>
        </button>
      </div>
    </div>
  `).join('');

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Add item to cart state
window.addToCart = function(id) {
  const item = MENU_ITEMS.find(i => i.id === id);
  if (!item) return;

  const existing = cart.find(cartItem => cartItem.item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ item, quantity: 1 });
  }

  // Trigger button micro transition
  animateAddButton(id);

  // Sync state
  saveCart();
  
  // Highlight badge trigger
  const badge = document.getElementById('cart-count-badge');
  if (badge) {
    badge.classList.remove('scale-100');
    badge.classList.add('scale-125');
    setTimeout(() => {
      badge.classList.remove('scale-125');
      badge.classList.add('scale-100');
    }, 200);
  }
};

function animateAddButton(id) {
  const btn = document.getElementById(`add-btn-${id}`);
  if (!btn) return;

  const isMain = id === 'signature-latte-croissant';
  const originalHTML = btn.innerHTML;

  if (isMain) {
    btn.innerHTML = `
      <i data-lucide="check" class="w-4 h-4"></i>
      <span>Added</span>
    `;
    btn.classList.remove('bg-brand-primary', 'hover:bg-brand-primary-hover');
    btn.classList.add('bg-brand-sage', 'text-white');
  } else {
    btn.innerHTML = `<i data-lucide="check" class="w-4 h-4 sm:w-5 sm:h-5"></i>`;
    btn.classList.remove('bg-brand-beige-dim', 'text-brand-charcoal', 'hover:bg-brand-primary');
    btn.classList.add('bg-brand-sage', 'text-white');
  }

  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    btn.innerHTML = originalHTML;
    if (isMain) {
      btn.classList.add('bg-brand-primary', 'hover:bg-brand-primary-hover');
      btn.classList.remove('bg-brand-sage', 'text-white');
    } else {
      btn.classList.add('bg-brand-beige-dim', 'text-brand-charcoal', 'hover:bg-brand-primary');
      btn.classList.remove('bg-brand-sage', 'text-white');
    }
    if (window.lucide) window.lucide.createIcons();
  }, 950);
}

// Decrease item / Increase item
window.updateQty = function(id, d) {
  const targetIndex = cart.findIndex(c => c.item.id === id);
  if (targetIndex === -1) return;

  const nextQty = cart[targetIndex].quantity + d;
  if (nextQty <= 0) {
    cart.splice(targetIndex, 1);
  } else {
    cart[targetIndex].quantity = nextQty;
  }
  saveCart();
};

window.removeFromCart = function(id) {
  cart = cart.filter(c => c.item.id !== id);
  saveCart();
};

// Render Cart HTML State
function updateCartUI() {
  const listContainer = document.getElementById('cart-list-container');
  const bottomContainer = document.getElementById('cart-bottom-container');
  const countBadge = document.getElementById('cart-count-badge');
  const emptyView = document.getElementById('cart-empty-view');
  const successView = document.getElementById('checkout-success-view');

  const totalCount = cart.reduce((acc, c) => acc + c.quantity, 0);
  const subtotal = cart.reduce((acc, c) => acc + (c.item.price * c.quantity), 0);

  // Update navbar shopping bag count
  if (countBadge) {
    if (totalCount > 0) {
      countBadge.innerText = totalCount;
      countBadge.classList.replace('hidden', 'flex');
    } else {
      countBadge.classList.replace('flex', 'hidden');
    }
  }

  // Handle visible pages
  if (successView && successView.classList.contains('hidden') === false) {
    // If we're displaying success page, do not overwrite list panel
    return;
  }

  if (cart.length === 0) {
    if (emptyView) emptyView.classList.remove('hidden');
    if (listContainer) listContainer.innerHTML = '';
    if (bottomContainer) bottomContainer.classList.add('hidden');
  } else {
    if (emptyView) emptyView.classList.add('hidden');
    if (bottomContainer) {
      bottomContainer.classList.remove('hidden');
      document.getElementById('subtotal-price').innerText = `${subtotal.toLocaleString()} KRW`;
    }

    if (listContainer) {
      listContainer.innerHTML = cart.map(({ item, quantity }) => `
        <div class="bg-white rounded-brand-lg p-4 flex items-center gap-4 shadow-sm border border-brand-beige-dark/40">
          <div class="w-14 h-14 rounded-brand-md overflow-hidden bg-brand-beige flex-shrink-0">
            <img src="${item.image}" alt="${item.englishName}" class="w-full h-full object-cover">
          </div>

          <div class="flex-1 min-w-0">
            <h4 class="font-serif text-sm font-bold text-brand-charcoal truncate">${item.englishName}</h4>
            <p class="font-sans text-[11px] text-brand-charcoal-muted font-semibold">${item.price.toLocaleString()} KRW</p>
            
            <div class="flex items-center gap-2.5 mt-2">
              <button onclick="updateQty('${item.id}', -1)" class="w-6 h-6 rounded-brand-sm border border-brand-beige-dark/80 bg-brand-beige hover:bg-brand-beige-dark flex items-center justify-center text-brand-charcoal cursor-pointer" aria-label="Decrease quantity">
                <i data-lucide="minus" class="w-3.5 h-3.5"></i>
              </button>
              <span class="font-sans font-bold text-xs text-brand-charcoal min-w-[12px] text-center">${quantity}</span>
              <button onclick="updateQty('${item.id}', 1)" class="w-6 h-6 rounded-brand-sm border border-brand-beige-dark/80 bg-brand-beige hover:bg-brand-beige-dark flex items-center justify-center text-brand-charcoal cursor-pointer" aria-label="Increase quantity">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>

          <div class="flex flex-col items-end gap-3 justify-between">
            <button onclick="removeFromCart('${item.id}')" class="text-brand-charcoal-muted hover:text-red-600 transition-colors cursor-pointer" aria-label="Remove item">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
            <span class="font-serif text-sm font-bold text-brand-charcoal">${(item.price * quantity).toLocaleString()}</span>
          </div>
        </div>
      `).join('');
    }
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Interactive Triggers Configuration
function setupInteractions() {
  const menuBtn = document.getElementById('menu-toggle-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const menuDrawer = document.getElementById('menu-drawer');
  const menuBackdrop = document.getElementById('menu-backdrop');

  const cartBtn = document.getElementById('cart-toggle-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');

  const copyAddressBtn = document.getElementById('copy-address-btn');
  const checkoutBtn = document.getElementById('checkout-trigger-btn');
  const resetCartBtn = document.getElementById('reset-cart-btn');

  // Menu Toggle Callbacks
  const toggleMenu = (open) => {
    if (open) {
      menuBackdrop.classList.remove('hidden');
      setTimeout(() => {
        menuBackdrop.classList.remove('opacity-0');
        menuBackdrop.classList.add('opacity-40');
        menuDrawer.style.transform = 'translateX(0)';
      }, 20);
    } else {
      menuDrawer.style.transform = 'translateX(-100%)';
      menuBackdrop.classList.remove('opacity-40');
      menuBackdrop.classList.add('opacity-0');
      setTimeout(() => {
        menuBackdrop.classList.add('hidden');
      }, 400);
    }
  };

  if (menuBtn) menuBtn.addEventListener('click', () => toggleMenu(true));
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', () => toggleMenu(false));
  if (menuBackdrop) menuBackdrop.addEventListener('click', () => toggleMenu(false));

  // Anchor Navigation helpers
  const links = document.querySelectorAll('[data-scroll-to]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-scroll-to');
      toggleMenu(false);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Cart Toggle Callbacks
  const toggleCart = (open) => {
    if (open) {
      // Clear success state when opening normally
      document.getElementById('checkout-success-view').classList.add('hidden');
      document.getElementById('cart-empty-view').classList.toggle('hidden', cart.length > 0);
      document.getElementById('cart-bottom-container').classList.toggle('hidden', cart.length === 0);
      updateCartUI();

      cartBackdrop.classList.remove('hidden');
      setTimeout(() => {
        cartBackdrop.classList.remove('opacity-0');
        cartBackdrop.classList.add('opacity-50');
        cartDrawer.style.transform = 'translateX(0)';
      }, 20);
    } else {
      cartDrawer.style.transform = 'translateX(100%)';
      cartBackdrop.classList.remove('opacity-50');
      cartBackdrop.classList.add('opacity-0');
      setTimeout(() => {
        cartBackdrop.classList.add('hidden');
      }, 400);
    }
  };

  if (cartBtn) cartBtn.addEventListener('click', () => toggleCart(true));
  if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCart(false));
  if (cartBackdrop) cartBackdrop.addEventListener('click', () => toggleCart(false));

  // Visit Us scrolling inside hero
  const heroVisitBtn = document.getElementById('hero-visit-us-btn');
  if (heroVisitBtn) {
    heroVisitBtn.addEventListener('click', () => {
      const el = document.getElementById('find-us-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Address copy trigger
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      const text = '서울시 종로구 삼청로 123, The Slow Sip';
      navigator.clipboard.writeText(text).then(() => {
        showToast('주소가 복사되었습니다.');
      }).catch(err => {
        console.error('Failed to copy text:', err);
      });
    });
  }

  // Checkout process simulation
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;

      const submitText = checkoutBtn.querySelector('span');
      const loader = checkoutBtn.querySelector('.animate-spin');

      // Enter loading state
      if (loader) loader.classList.remove('hidden');
      if (submitText) submitText.innerText = 'PREPARING SIP...';
      checkoutBtn.disabled = true;

      setTimeout(() => {
        // Change views
        if (loader) loader.classList.add('hidden');
        if (submitText) submitText.innerText = 'SECURE QUIET CHECKOUT';
        checkoutBtn.disabled = false;

        document.getElementById('cart-list-container').innerHTML = '';
        document.getElementById('cart-empty-view').classList.add('hidden');
        document.getElementById('cart-bottom-container').classList.add('hidden');
        document.getElementById('checkout-success-view').classList.remove('hidden');

        // Reset cart model completely
        cart = [];
        saveCart();
      }, 1500);
    });
  }

  // Reset cart screen view
  if (resetCartBtn) {
    resetCartBtn.addEventListener('click', () => {
      toggleCart(false);
      setTimeout(() => {
        document.getElementById('checkout-success-view').classList.add('hidden');
        updateCartUI();
      }, 550);
    });
  }
}

// Helper: Custom Toast Notification
function showToast(msg) {
  // Check if toast already exists
  let toast = document.getElementById('sip-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'sip-toast';
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-55 px-5 py-2.5 bg-brand-charcoal text-brand-beige text-xs font-semibold rounded-full shadow-lg border border-brand-accent-hover/20 transition-all duration-300 opacity-0 translate-y-2';
    document.body.appendChild(toast);
  }

  toast.innerText = msg;
  toast.classList.remove('opacity-0', 'translate-y-2', 'hidden');
  toast.classList.add('opacity-100', 'translate-y-0');

  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-2');
  }, 2200);
}
