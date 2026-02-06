// Game Store App
import { gamesData, bannersData } from './data.js';
import { cart } from './cart.js';

// State
let currentFilter = 'all';
let currentBannerIndex = 0;
let bannerInterval = null;

// DOM Elements
const gamesGrid = document.getElementById('gamesGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBadge = document.getElementById('cartBadge');
const bannerTrack = document.getElementById('bannerTrack');
const bannerDots = document.getElementById('bannerDots');

// Modal elements
const gameModal = document.getElementById('gameModal');
const gameModalOverlay = document.getElementById('gameModalOverlay');
const cartModal = document.getElementById('cartModal');
const cartModalOverlay = document.getElementById('cartModalOverlay');

// Toast container
const toastContainer = document.getElementById('toastContainer');

// Initialize App
function init() {
    renderBanners();
    renderGames();
    setupEventListeners();
    updateCartBadge();
    startBannerAutoPlay();

    // Subscribe to cart updates
    cart.subscribe(() => {
        updateCartBadge();
        renderGames();
        renderCartItems();
    });

    // Telegram WebApp integration
    if (window.Telegram?.WebApp) {
        const tg = window.Telegram.WebApp;
        tg.ready();
        tg.expand();

        // Set theme
        document.documentElement.style.setProperty(
            '--bg-primary',
            tg.themeParams.bg_color || '#0a0a1a'
        );
    }
}

// Render Banner Slider
function renderBanners() {
    bannerTrack.innerHTML = bannersData.map(banner => `
    <div class="banner-slide" style="background-image: url('${banner.image}')">
      <div class="banner-content">
        <h2>${banner.title}</h2>
        <p>${banner.subtitle}</p>
      </div>
    </div>
  `).join('');

    bannerDots.innerHTML = bannersData.map((_, index) => `
    <div class="banner-dot ${index === 0 ? 'active' : ''}" data-index="${index}"></div>
  `).join('');
}

function startBannerAutoPlay() {
    bannerInterval = setInterval(() => {
        currentBannerIndex = (currentBannerIndex + 1) % bannersData.length;
        updateBannerPosition();
    }, 4000);
}

function updateBannerPosition() {
    bannerTrack.style.transform = `translateX(-${currentBannerIndex * 100}%)`;

    document.querySelectorAll('.banner-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentBannerIndex);
    });
}

// Filter and Search Games
function getFilteredGames() {
    let games = [...gamesData];

    // Filter by platform
    if (currentFilter !== 'all') {
        games = games.filter(game => game.platform === currentFilter);
    }

    // Filter by search
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        games = games.filter(game =>
            game.title.toLowerCase().includes(searchTerm) ||
            game.genre.toLowerCase().includes(searchTerm)
        );
    }

    return games;
}

// Render Games Grid
function renderGames() {
    const games = getFilteredGames();

    if (games.length === 0) {
        gamesGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">
        <div style="font-size: 3rem; margin-bottom: 16px;">🎮</div>
        <p>Игры не найдены</p>
      </div>
    `;
        return;
    }

    gamesGrid.innerHTML = games.map(game => {
        const inCart = cart.hasItem(game.id);
        return `
      <div class="game-card" data-game-id="${game.id}">
        <div class="game-image-container">
          <img class="game-image" src="${game.image}" alt="${game.title}" loading="lazy">
          ${game.discount ? `<div class="discount-badge">-${game.discount}%</div>` : ''}
          <div class="platform-badge">${game.platform === 'steam' ? 'Steam' : 'PS'}</div>
        </div>
        <div class="game-info">
          <div class="game-title">${game.title}</div>
          <div class="game-rating">
            <span class="star">★</span>
            ${game.rating}
          </div>
          <div class="game-price-row">
            <div class="game-prices">
              ${game.oldPrice ? `<div class="old-price">$${game.oldPrice.toFixed(2)}</div>` : ''}
              <div class="current-price ${game.price === 0 ? 'free' : ''}">
                ${game.price === 0 ? 'Бесплатно' : `$${game.price.toFixed(2)}`}
              </div>
            </div>
            <button class="add-to-cart-btn ${inCart ? 'in-cart' : ''}" data-game-id="${game.id}" onclick="event.stopPropagation(); toggleCart(${game.id})">
              ${inCart ? '✓' : '🛒'}
            </button>
          </div>
        </div>
      </div>
    `;
    }).join('');
}

// Toggle Cart
window.toggleCart = function (gameId) {
    const game = gamesData.find(g => g.id === gameId);
    if (!game) return;

    if (cart.hasItem(gameId)) {
        cart.removeItem(gameId);
        showToast('Удалено из корзины');
    } else {
        cart.addItem(game);
        showToast('Добавлено в корзину', 'success');

        // Pulse animation
        const btn = document.querySelector(`.add-to-cart-btn[data-game-id="${gameId}"]`);
        if (btn) {
            btn.classList.add('pulse');
            setTimeout(() => btn.classList.remove('pulse'), 300);
        }
    }
};

// Update Cart Badge
function updateCartBadge() {
    const count = cart.getCount();
    cartBadge.textContent = count;
    cartBadge.classList.toggle('visible', count > 0);
}

// Show Toast Notification
function showToast(message, type = '') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Open Game Detail Modal
function openGameModal(gameId) {
    const game = gamesData.find(g => g.id === gameId);
    if (!game) return;

    const inCart = cart.hasItem(game.id);

    document.getElementById('gameDetailContent').innerHTML = `
    <img class="game-detail-image" src="${game.image}" alt="${game.title}">
    <div class="game-detail-header">
      <h2 class="game-detail-title">${game.title}</h2>
      <span class="game-detail-platform">${game.platform === 'steam' ? 'Steam' : 'PlayStation'}</span>
    </div>
    <div class="game-detail-meta">
      <span>⭐ ${game.rating}</span>
      <span>🎮 ${game.genre}</span>
    </div>
    <p class="game-detail-description">${game.description}</p>
    <div class="game-detail-price">
      ${game.oldPrice ? `<span class="old-price">$${game.oldPrice.toFixed(2)}</span>` : ''}
      <span class="current-price ${game.price === 0 ? 'free' : ''}">
        ${game.price === 0 ? 'Бесплатно' : `$${game.price.toFixed(2)}`}
      </span>
      ${game.discount ? `<span class="discount-badge">-${game.discount}%</span>` : ''}
    </div>
    <button class="btn-primary ${inCart ? 'in-cart' : ''}" onclick="toggleCart(${game.id}); closeGameModal();">
      ${inCart ? '✓ В корзине' : '🛒 Добавить в корзину'}
    </button>
  `;

    gameModalOverlay.classList.add('visible');
    gameModal.classList.add('visible');
}

function closeGameModal() {
    gameModalOverlay.classList.remove('visible');
    gameModal.classList.remove('visible');
}

// Cart Modal
function openCartModal() {
    renderCartItems();
    cartModalOverlay.classList.add('visible');
    cartModal.classList.add('visible');
}

function closeCartModal() {
    cartModalOverlay.classList.remove('visible');
    cartModal.classList.remove('visible');
}

function renderCartItems() {
    const items = cart.getItems();
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    const cartEmpty = document.getElementById('cartEmpty');

    if (items.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartSummary.classList.add('hidden');
        cartEmpty.classList.remove('hidden');
        return;
    }

    cartEmpty.classList.add('hidden');
    cartSummary.classList.remove('hidden');

    cartItemsContainer.innerHTML = items.map(item => `
    <div class="cart-item">
      <img class="cart-item-image" src="${item.image}" alt="${item.title}">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-platform">${item.platform === 'steam' ? 'Steam' : 'PlayStation'}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');

    document.getElementById('cartTotal').textContent = `$${cart.getTotal().toFixed(2)}`;
}

window.removeFromCart = function (gameId) {
    cart.removeItem(gameId);
    showToast('Удалено из корзины');
};

window.checkout = function () {
    const result = cart.checkout();

    if (result.success) {
        closeCartModal();
        showToast('Заказ оформлен! 🎉', 'success');

        // Show order confirmation
        setTimeout(() => {
            alert(result.message);
        }, 500);
    } else {
        showToast(result.message);
    }
};

// Event Listeners
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', () => {
        renderGames();
    });

    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderGames();
        });
    });

    // Game cards
    gamesGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.game-card');
        if (card && !e.target.closest('.add-to-cart-btn')) {
            openGameModal(parseInt(card.dataset.gameId));
        }
    });

    // Banner dots
    bannerDots.addEventListener('click', (e) => {
        if (e.target.classList.contains('banner-dot')) {
            currentBannerIndex = parseInt(e.target.dataset.index);
            updateBannerPosition();
            clearInterval(bannerInterval);
            startBannerAutoPlay();
        }
    });

    // Modal close
    gameModalOverlay.addEventListener('click', closeGameModal);
    document.getElementById('closeGameModal').addEventListener('click', closeGameModal);
    cartModalOverlay.addEventListener('click', closeCartModal);
    document.getElementById('closeCartModal').addEventListener('click', closeCartModal);

    // Cart button
    document.getElementById('cartBtn').addEventListener('click', openCartModal);

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const page = item.dataset.page;
            if (page === 'cart') {
                openCartModal();
            }
        });
    });
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', init);
