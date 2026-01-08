// Products Data and Functions

// Sample products database
const productsDatabase = [
    {
        id: 1,
        name: 'Premium Leather Backpack',
        category: 'bags',
        subcategory: 'travel',
        brand: 'TravelPro',
        price: 89.99,
        originalPrice: 129.99,
        discount: 30,
        description: 'Water-resistant leather backpack with laptop compartment and multiple pockets.',
        features: ['Water-resistant', 'Laptop compartment', 'USB charging port', 'Anti-theft design'],
        image: 'images/products/bag1.jpg',
        images: [
            'images/products/bag1.jpg',
            'images/products/bag1-2.jpg',
            'images/products/bag1-3.jpg'
        ],
        rating: 4.5,
        reviews: 128,
        sizes: ['S (15")', 'M (17")', 'L (19")'],
        colors: [
            { name: 'Black', hex: '#000000', image: 'images/products/bag1-black.jpg' },
            { name: 'Brown', hex: '#8B4513', image: 'images/products/bag1-brown.jpg' }
        ],
        inStock: true,
        isFeatured: true,
        tags: ['backpack', 'travel', 'leather', 'laptop']
    },
    {
        id: 2,
        name: 'Running Sneakers Pro',
        category: 'shoes',
        subcategory: 'sneakers',
        brand: 'RunMaster',
        price: 119.99,
        originalPrice: null,
        discount: 0,
        description: 'Professional running shoes with advanced cushioning technology for maximum comfort.',
        features: ['Memory foam insoles', 'Breathable mesh', 'Non-slip sole', 'Lightweight design'],
        image: 'images/products/shoe1.jpg',
        images: [
            'images/products/shoe1.jpg',
            'images/products/shoe1-2.jpg',
            'images/products/shoe1-3.jpg'
        ],
        rating: 4.8,
        reviews: 256,
        sizes: ['8', '9', '10', '11', '12'],
        colors: [
            { name: 'White', hex: '#FFFFFF', image: 'images/products/shoe1-white.jpg' },
            { name: 'Black', hex: '#000000', image: 'images/products/shoe1-black.jpg' },
            { name: 'Blue', hex: '#0000FF', image: 'images/products/shoe1-blue.jpg' }
        ],
        inStock: true,
        isFeatured: true,
        tags: ['sneakers', 'running', 'sports', 'athletic']
    },
    // Add more products as needed...
];

// Filter and sort products
function filterProducts(filters = {}) {
    let filtered = [...productsDatabase];
    
    // Category filter
    if (filters.category && filters.category !== 'all') {
        filtered = filtered.filter(product => 
            product.category === filters.category || 
            product.subcategory === filters.category
        );
    }
    
    // Price range filter
    if (filters.minPrice) {
        filtered = filtered.filter(product => product.price >= filters.minPrice);
    }
    
    if (filters.maxPrice) {
        filtered = filtered.filter(product => product.price <= filters.maxPrice);
    }
    
    // Brand filter
    if (filters.brands && filters.brands.length > 0) {
        filtered = filtered.filter(product => filters.brands.includes(product.brand));
    }
    
    // Size filter
    if (filters.sizes && filters.sizes.length > 0) {
        filtered = filtered.filter(product => 
            filters.sizes.some(size => product.sizes.includes(size))
        );
    }
    
    // Color filter
    if (filters.colors && filters.colors.length > 0) {
        filtered = filtered.filter(product => 
            product.colors.some(color => filters.colors.includes(color.name))
        );
    }
    
    // Search filter
    if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm) ||
            product.tags.some(tag => tag.includes(searchTerm))
        );
    }
    
    // Sort products
    if (filters.sort) {
        switch (filters.sort) {
            case 'price-low-high':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high-low':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'popularity':
                filtered.sort((a, b) => b.reviews - a.reviews);
                break;
            case 'newest':
                filtered.sort((a, b) => b.id - a.id);
                break;
        }
    }
    
    return filtered;
}

// Get unique values for filters
function getFilterOptions(products) {
    const brands = [...new Set(products.map(p => p.brand))];
    const sizes = [...new Set(products.flatMap(p => p.sizes))];
    const colors = [...new Set(products.flatMap(p => p.colors.map(c => c.name)))];
    const categories = [...new Set(products.map(p => p.category))];
    
    // Price range
    const prices = products.map(p => p.price);
    const minPrice = Math.floor(Math.min(...prices));
    const maxPrice = Math.ceil(Math.max(...prices));
    
    return { brands, sizes, colors, categories, minPrice, maxPrice };
}

// Render products grid
function renderProductsGrid(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria</p>
                <button class="btn btn-primary" id="clear-filters">Clear All Filters</button>
            </div>
        `;
        
        const clearBtn = document.getElementById('clear-filters');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                window.location.href = 'products.html';
            });
        }
        
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            ${product.discount ? `<span class="product-badge">${product.discount}% OFF</span>` : ''}
            <div class="product-img" style="background-image: url('${product.image}')">
                <div class="product-overlay">
                    <button class="product-actions quick-view" data-id="${product.id}" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-actions wishlist" data-id="${product.id}" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="product-actions add-to-cart" data-id="${product.id}" title="Add to Cart">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-category">${product.brand} • ${product.category}</p>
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
                    ${product.sizes.slice(0, 3).map(size => 
                        `<button class="size-btn" data-size="${size}">${size}</button>`
                    ).join('')}
                    ${product.sizes.length > 3 ? '<span class="more-sizes">+ more</span>' : ''}
                </div>
                <button class="add-to-cart-btn" data-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners
    container.querySelectorAll('.quick-view').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.closest('[data-id]').dataset.id;
            showQuickView(productId);
        });
    });
    
    container.querySelectorAll('.add-to-cart-btn, .add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.closest('[data-id]').dataset.id;
            const sizeBtn = e.target.closest('.product-card').querySelector('.size-btn.active');
            const size = sizeBtn ? sizeBtn.dataset.size : null;
            addToCart(productId, 1, size);
        });
    });
    
    container.querySelectorAll('.wishlist').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productId = e.target.closest('[data-id]').dataset.id;
            addToWishlist(productId);
        });
    });
    
    container.querySelectorAll('.size-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.product-card');
            card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Product detail page functions
function renderProductDetail(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    // Update page title
    document.title = `${product.name} - ShopStyle`;
    
    // Render product images
    const imageGallery = document.querySelector('.product-image-gallery');
    if (imageGallery) {
        const mainImage = imageGallery.querySelector('.main-image img');
        const thumbnails = imageGallery.querySelector('.thumbnails');
        
        if (mainImage) {
            mainImage.src = product.image;
            mainImage.alt = product.name;
        }
        
        if (thumbnails) {
            thumbnails.innerHTML = product.images.map((img, index) => `
                <div class="thumbnail ${index === 0 ? 'active' : ''}" data-image="${img}">
                    <img src="${img}" alt="${product.name} view ${index + 1}">
                </div>
            `).join('');
            
            thumbnails.querySelectorAll('.thumbnail').forEach(thumb => {
                thumb.addEventListener('click', function() {
                    thumbnails.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    mainImage.src = this.dataset.image;
                });
            });
        }
    }
    
    // Render product info
    const productInfo = document.querySelector('.product-info');
    if (productInfo) {
        productInfo.innerHTML = `
            <h1 class="product-title">${product.name}</h1>
            <div class="product-meta">
                <span class="product-brand">Brand: ${product.brand}</span>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span>${product.rating} (${product.reviews} reviews)</span>
                </div>
            </div>
            <div class="product-price">
                <span class="current-price">$${product.price.toFixed(2)}</span>
                ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                ${product.discount ? `<span class="discount">Save ${product.discount}%</span>` : ''}
            </div>
            <p class="product-description">${product.description}</p>
            
            <div class="product-options">
                ${product.colors ? `
                <div class="option-group">
                    <h4>Color: <span id="selected-color">${product.colors[0].name}</span></h4>
                    <div class="color-options">
                        ${product.colors.map((color, index) => `
                            <button class="color-option ${index === 0 ? 'active' : ''}" 
                                    data-color="${color.name}" 
                                    data-image="${color.image || product.image}"
                                    style="background-color: ${color.hex}"
                                    title="${color.name}">
                            </button>
                        `).join('')}
                    </div>
                </div>
                ` : ''}
                
                ${product.sizes ? `
                <div class="option-group">
                    <h4>Size: <span id="selected-size">${product.sizes[0]}</span></h4>
                    <div class="size-options">
                        ${product.sizes.map(size => `
                            <button class="size-option" data-size="${size}">${size}</button>
                        `).join('')}
                    </div>
                    <a href="#" class="size-guide">Size Guide</a>
                </div>
                ` : ''}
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
                <button class="btn btn-outline buy-now-btn" data-id="${product.id}">
                    Buy Now
                </button>
                <button class="btn btn-icon wishlist-btn" data-id="${product.id}" title="Add to Wishlist">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            
            <div class="product-features">
                <h4>Features</h4>
                <ul>
                    ${product.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                </ul>
            </div>
        `;
        
        // Add event listeners
        const colorOptions = productInfo.querySelectorAll('.color-option');
        const sizeOptions = productInfo.querySelectorAll('.size-option');
        const quantityInput = productInfo.querySelector('.quantity-input');
        const addToCartBtn = productInfo.querySelector('.add-to-cart-btn');
        const buyNowBtn = productInfo.querySelector('.buy-now-btn');
        const wishlistBtn = productInfo.querySelector('.wishlist-btn');
        
        colorOptions.forEach(option => {
            option.addEventListener('click', function() {
                colorOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                document.getElementById('selected-color').textContent = this.dataset.color;
                
                // Update main image
                const mainImage = document.querySelector('.main-image img');
                if (mainImage) {
                    mainImage.src = this.dataset.image;
                }
            });
        });
        
        sizeOptions.forEach(option => {
            option.addEventListener('click', function() {
                sizeOptions.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                document.getElementById('selected-size').textContent = this.dataset.size;
            });
        });
        
        productInfo.querySelector('.quantity-btn.minus').addEventListener('click', () => {
            const value = parseInt(quantityInput.value);
            if (value > 1) {
                quantityInput.value = value - 1;
            }
        });
        
        productInfo.querySelector('.quantity-btn.plus').addEventListener('click', () => {
            const value = parseInt(quantityInput.value);
            if (value < 10) {
                quantityInput.value = value + 1;
            }
        });
        
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                const color = productInfo.querySelector('.color-option.active')?.dataset.color;
                const size = productInfo.querySelector('.size-option.active')?.dataset.size;
                const quantity = parseInt(quantityInput.value);
                addToCart(product.id, quantity, size, color);
            });
        }
        
        if (buyNowBtn) {
            buyNowBtn.addEventListener('click', () => {
                const color = productInfo.querySelector('.color-option.active')?.dataset.color;
                const size = productInfo.querySelector('.size-option.active')?.dataset.size;
                const quantity = parseInt(quantityInput.value);
                addToCart(product.id, quantity, size, color);
                window.location.href = 'checkout.html';
            });
        }
        
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', () => addToWishlist(product.id));
        }
    }
    
    // Render reviews
    renderProductReviews(product);
}

function renderProductReviews(product) {
    const reviewsContainer = document.querySelector('.product-reviews');
    if (!reviewsContainer) return;
    
    // Mock reviews data
    const reviews = [
        {
            id: 1,
            user: 'John D.',
            rating: 5,
            date: '2024-01-15',
            title: 'Excellent quality!',
            comment: 'The product exceeded my expectations. Very comfortable and durable.',
            helpful: 24
        },
        {
            id: 2,
            user: 'Sarah M.',
            rating: 4,
            date: '2024-01-10',
            title: 'Great value for money',
            comment: 'Good quality product at a reasonable price. Would recommend.',
            helpful: 12
        },
        {
            id: 3,
            user: 'Mike R.',
            rating: 3,
            date: '2024-01-05',
            title: 'Average product',
            comment: 'It\'s okay for the price, but could be better.',
            helpful: 5
        }
    ];
    
    // Calculate rating distribution
    const totalReviews = product.reviews;
    const averageRating = product.rating;
    
    reviewsContainer.innerHTML = `
        <div class="reviews-summary">
            <div class="average-rating">
                <h3>${averageRating.toFixed(1)}</h3>
                <div class="stars">${generateStarRating(averageRating)}</div>
                <p>${totalReviews} reviews</p>
            </div>
            <div class="rating-distribution">
                ${[5, 4, 3, 2, 1].map(stars => `
                    <div class="rating-bar">
                        <span>${stars} stars</span>
                        <div class="bar">
                            <div class="fill" style="width: ${Math.random() * 100}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="reviews-list">
            ${reviews.map(review => `
                <div class="review">
                    <div class="review-header">
                        <div class="reviewer">
                            <span class="reviewer-name">${review.user}</span>
                            <div class="stars">${generateStarRating(review.rating)}</div>
                        </div>
                        <span class="review-date">${review.date}</span>
                    </div>
                    <h4 class="review-title">${review.title}</h4>
                    <p class="review-comment">${review.comment}</p>
                    <div class="review-helpful">
                        <span>Helpful? </span>
                        <button class="helpful-btn">Yes (${review.helpful})</button>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="write-review">
            <h3>Write a Review</h3>
            <form id="review-form">
                <div class="form-group">
                    <label>Rating</label>
                    <div class="rating-input">
                        ${[1, 2, 3, 4, 5].map(star => `
                            <i class="far fa-star" data-rating="${star}"></i>
                        `).join('')}
                        <input type="hidden" name="rating" id="review-rating" value="5">
                    </div>
                </div>
                <div class="form-group">
                    <label for="review-title">Title</label>
                    <input type="text" id="review-title" name="title" required>
                </div>
                <div class="form-group">
                    <label for="review-comment">Comment</label>
                    <textarea id="review-comment" name="comment" rows="4" required></textarea>
                </div>
                <button type="submit" class="btn btn-primary">Submit Review</button>
            </form>
        </div>
    `;
    
    // Add event listeners for review form
    const ratingStars = reviewsContainer.querySelectorAll('.rating-input i');
    ratingStars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.dataset.rating);
            document.getElementById('review-rating').value = rating;
            ratingStars.forEach((s, index) => {
                if (index < rating) {
                    s.className = 'fas fa-star';
                } else {
                    s.className = 'far fa-star';
                }
            });
        });
    });
    
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your review!');
            this.reset();
            ratingStars.forEach((s, index) => {
                s.className = index < 5 ? 'fas fa-star' : 'far fa-star';
            });
        });
    }
}

// Helper function for star rating display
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

// Global function to get product by ID
function getProductById(id) {
    return productsDatabase.find(product => product.id === parseInt(id));
}

// Wishlist function
function addToWishlist(productId) {
    const wishlist = JSON.parse(localStorage.getItem('shopstyle_wishlist') || '[]');
    
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('shopstyle_wishlist', JSON.stringify(wishlist));
        
        // Show notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-heart"></i>
                <span>Added to wishlist!</span>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: var(--error-color);
            color: white;
            padding: 15px 20px;
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}






// Cart Management System

class Cart {
    constructor() {
        this.items = this.loadCart();
        this.updateCartDisplay();
    }
    
    // Load cart from localStorage
    loadCart() {
        const cartData = localStorage.getItem('shopstyle_cart');
        return cartData ? JSON.parse(cartData) : [];
    }
    
    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('shopstyle_cart', JSON.stringify(this.items));
        this.updateCartDisplay();
    }
    
    // Add item to cart
    addItem(productId, quantity = 1, size = null, color = null) {
        const product = getProductById(productId);
        if (!product) return false;
        
        const existingItem = this.items.find(item => 
            item.id === productId && 
            item.size === size && 
            item.color === color
        );
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity,
                size: size,
                color: color
            });
        }
        
        this.saveCart();
        this.showNotification('Item added to cart!');
        return true;
    }
    
    // Remove item from cart
    removeItem(index) {
        this.items.splice(index, 1);
        this.saveCart();
        this.showNotification('Item removed from cart');
    }
    
    // Update item quantity
    updateQuantity(index, quantity) {
        if (quantity < 1) {
            this.removeItem(index);
            return;
        }
        
        this.items[index].quantity = quantity;
        this.saveCart();
    }
    
    // Get cart total
    getTotal() {
        return this.items.reduce((total, item) => 
            total + (item.price * item.quantity), 0
        );
    }
    
    // Get item count
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }
    
    // Clear cart
    clearCart() {
        this.items = [];
        this.saveCart();
    }
    
    // Update cart display
    updateCartDisplay() {
        // Update cart count
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            cartCount.textContent = this.getItemCount();
        }
        
        // Update cart sidebar if open
        const cartItemsContainer = document.getElementById('cart-items');
        if (cartItemsContainer) {
            this.renderCartItems(cartItemsContainer);
        }
        
        // Update cart total if displayed
        const cartSubtotal = document.getElementById('cart-subtotal');
        if (cartSubtotal) {
            cartSubtotal.textContent = `$${this.getTotal().toFixed(2)}`;
        }
    }
    
    // Render cart items
    renderCartItems(container) {
        if (this.items.length === 0) {
            container.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Your cart is empty</p>
                    <a href="products.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.items.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-img" style="background-image: url('${item.image}')"></div>
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    ${item.size ? `<p class="cart-item-size">Size: ${item.size}</p>` : ''}
                    ${item.color ? `<p class="cart-item-color">Color: ${item.color}</p>` : ''}
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-selector">
                            <button class="quantity-btn minus" data-index="${index}">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" min="1" readonly>
                            <button class="quantity-btn plus" data-index="${index}">+</button>
                        </div>
                        <button class="remove-item" data-index="${index}">
                            <i class="fas fa-trash"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add event listeners
        container.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                const newQuantity = this.items[index].quantity - 1;
                this.updateQuantity(index, newQuantity);
            });
        });
        
        container.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                const newQuantity = this.items[index].quantity + 1;
                this.updateQuantity(index, newQuantity);
            });
        });
        
        container.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.removeItem(index);
            });
        });
    }
    
    // Show notification
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: var(--success-color);
            color: white;
            padding: 15px 20px;
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-lg);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        
        // Add animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        // Add to document
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
                if (style.parentNode) {
                    style.parentNode.removeChild(style);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize cart
const cart = new Cart();

// Global functions for other scripts
function addToCart(productId, quantity = 1, size = null, color = null) {
    return cart.addItem(productId, quantity, size, color);
}

function getCart() {
    return cart.items;
}

function updateCartCount() {
    cart.updateCartDisplay();
}