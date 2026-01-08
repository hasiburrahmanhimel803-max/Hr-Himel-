// Main JavaScript for ShopStyle E-commerce Website

// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const searchSuggestions = document.getElementById('search-suggestions');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const heroSlider = document.querySelector('.hero-slider');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevSlideBtn = document.getElementById('prev-slide');
const nextSlideBtn = document.getElementById('next-slide');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const quickViewModal = document.getElementById('quick-view-modal');
const closeQuickViewBtn = document.getElementById('close-quick-view');

// Current slide index for hero slider
let currentSlide = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initHeroSlider();
    initNavigation();
    initSearch();
    initCart();
    loadFeaturedProducts();
    loadNewArrivals();
});

// Theme Management
function initTheme() {
    // Check for saved theme or prefer-color-scheme
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    // Apply theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Hero Slider
function initHeroSlider() {
    if (!heroSlider) return;
    
    // Show first slide
    showSlide(currentSlide);
    
    // Next slide button
    nextSlideBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });
    
    // Previous slide button
    prevSlideBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });
    
    // Dot indicators
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // Auto slide every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);
}

function showSlide(index) {
    // Hide all slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show current slide and activate corresponding dot
    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

// Navigation
function initNavigation() {
    if (!navToggle) return;
    
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        icon.className = navMenu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.className = 'fas fa-bars';
        }
    });
    
    // Category filtering
    const categoryLinks = document.querySelectorAll('.nav-menu a[data-category]');
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.getAttribute('data-category');
            window.location.href = `products.html?category=${category}`;
        });
    });
}

// Search Functionality
function initSearch() {
    if (!searchInput) return;
    
    // Show suggestions on focus
    searchInput.addEventListener('focus', showSearchSuggestions);
    
    // Hide suggestions on click outside
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
            hideSearchSuggestions();
        }
    });
    
    // Search on button click
    searchBtn.addEventListener('click', performSearch);
    
    // Search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Real-time suggestions
    searchInput.addEventListener('input', updateSearchSuggestions);
}

function showSearchSuggestions() {
    if (searchSuggestions) {
        searchSuggestions.style.display = 'block';
        updateSearchSuggestions();
    }
}

function hideSearchSuggestions() {
    if (searchSuggestions) {
        searchSuggestions.style.display = 'none';
    }
}

function updateSearchSuggestions() {
    if (!searchSuggestions) return;
    
    const query = searchInput.value.trim().toLowerCase();
    const suggestions = getSearchSuggestions(query);
    
    searchSuggestions.innerHTML = '';
    
    if (suggestions.length === 0 && query === '') {
        // Show popular searches
        const popularSearches = ['Running Shoes', 'Leather Bags', 'Backpacks', 'Sneakers', 'Formal Shoes'];
        popularSearches.forEach(item => {
            const div = document.createElement('div');
            div.className = 'search-suggestion-item';
            div.textContent = item;
            div.addEventListener('click', () => {
                searchInput.value = item;
                performSearch();
            });
            searchSuggestions.appendChild(div);
        });
    } else if (suggestions.length > 0) {
        suggestions.forEach(item => {
            const div = document.createElement('div');
            div.className = 'search-suggestion-item';
            div.innerHTML = `<i class="fas fa-search"></i> ${item}`;
            div.addEventListener('click', () => {
                searchInput.value = item;
                performSearch();
            });
            searchSuggestions.appendChild(div);
        });
    }
}

function getSearchSuggestions(query) {
    // In a real application, this would be fetched from an API
    const allProducts = [
        'Running Shoes', 'Leather Bags', 'Backpacks', 'Travel Bags', 
        'Sneakers', 'Formal Shoes', 'Sports Shoes', 'Handbags',
        'Laptop Bags', 'Hiking Shoes', 'Casual Shoes', 'Wallet'
    ];
    
    return allProducts.filter(item => 
        item.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
}

function performSearch() {
    const query = searchInput.value.trim();
    if (query) {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
}

// Cart Management
function initCart() {
    // Update cart count on page load
    updateCartCount();
    
    // Open cart sidebar
    document.addEventListener('click', (e) => {
        if (e.target.closest('.cart-link') || e.target.closest('.quick-view-btn')) {
            e.preventDefault();
            openCartSidebar();
        }
    });
    
    // Close cart sidebar
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCartSidebar);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartSidebar);
    }
}

function openCartSidebar() {
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeCartSidebar() {
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const cart = getCart();
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Product Loading
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;
    
    const products = getFeaturedProducts();
    featuredContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        featuredContainer.appendChild(productCard);
    });
}

function loadNewArrivals() {
    const arrivalsContainer = document.getElementById('new-arrivals');
    if (!arrivalsContainer) return;
    
    const products = getNewArrivals();
    arrivalsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        arrivalsContainer.appendChild(productCard);
    });
}

function createProductCard(product) {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
        ${product.discount ? `<span class="product-badge">${product.discount}% OFF</span>` : ''}
        <div class="product-img" style="background-image: url('${product.image}')">
            <div class="product-overlay">
                <button class="product-actions quick-view-btn" data-id="${product.id}" title="Quick View">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="product-actions wishlist-btn" data-id="${product.id}" title="Add to Wishlist">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="product-actions add-to-cart-btn" data-id="${product.id}" title="Add to Cart">
                    <i class="fas fa-shopping-cart"></i>
                </button>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-category">${product.category}</p>
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                ${product.discount ? `<span class="discount">Save ${product.discount}%</span>` : ''}
            </div>
            <div class="product-rating">
                <div class="stars">
                    ${generateStarRating(product.rating)}
                </div>
                <span class="rating-count">(${product.reviews})</span>
            </div>
            <div class="product-sizes">
                ${product.sizes ? product.sizes.map(size => 
                    `<button class="size-btn" data-size="${size}">${size}</button>`
                ).join('') : ''}
            </div>
            <button class="add-to-cart add-to-cart-btn" data-id="${product.id}">
                Add to Cart
            </button>
        </div>
    `;
    
    // Add event listeners
    const quickViewBtn = div.querySelector('.quick-view-btn');
    const addToCartBtn = div.querySelector('.add-to-cart-btn');
    const wishlistBtn = div.querySelector('.wishlist-btn');
    const sizeBtns = div.querySelectorAll('.size-btn');
    
    if (quickViewBtn) {
        quickViewBtn.addEventListener('click', () => showQuickView(product.id));
    }
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => addToCart(product.id));
    }
    
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', () => addToWishlist(product.id));
    }
    
    if (sizeBtns) {
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                sizeBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
    
    return div;
}

function generateStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Quick View Modal
function showQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    const content = document.getElementById('quick-view-content');
    content.innerHTML = `
        <div class="quick-view-container">
            <div class="product-images">
                <div class="main-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
            </div>
            <div class="product-details">
                <h2>${product.name}</h2>
                <div class="product-meta">
                    <span class="product-category">${product.category}</span>
                    <div class="product-rating">
                        ${generateStarRating(product.rating)}
                        <span>(${product.reviews} reviews)</span>
                    </div>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    ${product.discount ? `<span class="discount">Save ${product.discount}%</span>` : ''}
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-options">
                    <div class="option-group">
                        <h4>Color</h4>
                        <div class="color-options">
                            ${product.colors ? product.colors.map(color => 
                                `<button class="color-option" style="background-color: ${color.hex}" title="${color.name}"></button>`
                            ).join('') : ''}
                        </div>
                    </div>
                    <div class="option-group">
                        <h4>Size</h4>
                        <div class="size-options">
                            ${product.sizes ? product.sizes.map(size => 
                                `<button class="size-option">${size}</button>`
                            ).join('') : ''}
                        </div>
                    </div>
                </div>
                <div class="product-actions">
                    <div class="quantity-selector">
                        <button class="quantity-btn minus">-</button>
                        <input type="number" class="quantity-input" value="1" min="1" max="10">
                        <button class="quantity-btn plus">+</button>
                    </div>
                    <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
                        Add to Cart
                    </button>
                    <button class="btn btn-outline wishlist-btn" data-id="${product.id}">
                        <i class="fas fa-heart"></i> Wishlist
                    </button>
                </div>
                <div class="product-features">
                    <ul>
                        ${product.features ? product.features.map(feature => 
                            `<li><i class="fas fa-check"></i> ${feature}</li>`
                        ).join('') : ''}
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    quickViewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add event listeners for modal
    const addToCartBtn = content.querySelector('.add-to-cart-btn');
    const wishlistBtn = content.querySelector('.wishlist-btn');
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            addToCart(product.id);
            closeQuickView();
        });
    }
    
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', () => addToWishlist(product.id));
    }
}

function closeQuickView() {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Event Listeners for modal
if (closeQuickViewBtn) {
    closeQuickViewBtn.addEventListener('click', closeQuickView);
}

document.addEventListener('click', (e) => {
    if (e.target === quickViewModal) {
        closeQuickView();
    }
});

// Sample data functions (to be replaced with API calls)
function getFeaturedProducts() {
    return [
        {
            id: 1,
            name: 'Premium Leather Backpack',
            category: 'Travel Bags',
            price: 89.99,
            originalPrice: 129.99,
            discount: 30,
            image: 'images/products/bag1.jpg',
            rating: 4.5,
            reviews: 128,
            sizes: ['S', 'M', 'L'],
            colors: [{name: 'Black', hex: '#000000'}, {name: 'Brown', hex: '#8B4513'}]
        },
        {
            id: 2,
            name: 'Running Sneakers Pro',
            category: 'Sneakers',
            price: 119.99,
            originalPrice: null,
            discount: 0,
            image: 'images/products/shoe1.jpg',
            rating: 4.8,
            reviews: 256,
            sizes: ['8', '9', '10', '11'],
            colors: [{name: 'White', hex: '#FFFFFF'}, {name: 'Black', hex: '#000000'}]
        },
        {
            id: 3,
            name: 'Formal Oxford Shoes',
            category: 'Formal Shoes',
            price: 149.99,
            originalPrice: 199.99,
            discount: 25,
            image: 'images/products/shoe2.jpg',
            rating: 4.7,
            reviews: 89,
            sizes: ['8', '9', '10', '11'],
            colors: [{name: 'Black', hex: '#000000'}, {name: 'Brown', hex: '#8B4513'}]
        },
        {
            id: 4,
            name: 'Designer Handbag',
            category: 'Bags',
            price: 199.99,
            originalPrice: 299.99,
            discount: 33,
            image: 'images/products/bag2.jpg',
            rating: 4.9,
            reviews: 342,
            sizes: ['One Size'],
            colors: [{name: 'Red', hex: '#FF0000'}, {name: 'Black', hex: '#000000'}]
        }
    ];
}

function getNewArrivals() {
    return [
        {
            id: 5,
            name: 'Sports Running Shoes',
            category: 'Sneakers',
            price: 79.99,
            originalPrice: null,
            discount: 0,
            image: 'images/products/shoe3.jpg',
            rating: 4.3,
            reviews: 45,
            sizes: ['8', '9', '10', '11'],
            colors: [{name: 'Blue', hex: '#0000FF'}, {name: 'Gray', hex: '#808080'}]
        },
        {
            id: 6,
            name: 'Laptop Messenger Bag',
            category: 'Bags',
            price: 69.99,
            originalPrice: 99.99,
            discount: 30,
            image: 'images/products/bag3.jpg',
            rating: 4.6,
            reviews: 78,
            sizes: ['15"', '17"'],
            colors: [{name: 'Gray', hex: '#808080'}, {name: 'Black', hex: '#000000'}]
        },
        {
            id: 7,
            name: 'Casual Loafers',
            category: 'Shoes',
            price: 59.99,
            originalPrice: 79.99,
            discount: 25,
            image: 'images/products/shoe4.jpg',
            rating: 4.4,
            reviews: 56,
            sizes: ['8', '9', '10', '11'],
            colors: [{name: 'Brown', hex: '#8B4513'}, {name: 'Black', hex: '#000000'}]
        },
        {
            id: 8,
            name: 'Travel Duffel Bag',
            category: 'Travel Bags',
            price: 89.99,
            originalPrice: 129.99,
            discount: 30,
            image: 'images/products/bag4.jpg',
            rating: 4.7,
            reviews: 92,
            sizes: ['S', 'M', 'L'],
            colors: [{name: 'Navy', hex: '#000080'}, {name: 'Black', hex: '#000000'}]
        }
    ];
}

function getProductById(id) {
    const allProducts = [...getFeaturedProducts(), ...getNewArrivals()];
    return allProducts.find(product => product.id === parseInt(id));
}