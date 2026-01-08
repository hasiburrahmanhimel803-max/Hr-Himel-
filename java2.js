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