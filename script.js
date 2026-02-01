// script.js - COMPLETE WORKING VERSION

// Products Data
let products = [
    {
        id: 1,
        name: "Indomie Noodles",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop",
        priceSingle: 100,
        priceCarton: 4500,
        featured: true
    },
    {
        id: 2,
        name: "Digestive Biscuits",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop",
        priceSingle: 200,
        priceCarton: 9000,
        featured: true
    },
    {
        id: 3,
        name: "Coca Cola Soft Drink",
        image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop",
        priceSingle: 150,
        priceCarton: 6500,
        featured: false
    },
    {
        id: 4,
        name: "Tissue Paper Roll",
        image: "https://images.unsplash.com/photo-1584988398999-7fabda4ae023?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        priceSingle: 300,
        priceCarton: 13000,
        featured: true
    },
    {
        id: 5,
        name: "Tom Tom Sweets",
        image: "https://images.unsplash.com/photo-1582058091505-f87a2e6d47ce?w=400&h=300&fit=crop",
        priceSingle: 50,
        priceCarton: 2200,
        featured: false
    },
    {
        id: 6,
        name: "Fanta Orange Drink",
        image: "https://images.unsplash.com/photo-1581006917905-5e1e57d8d2fb?w=400&h=300&fit=crop",
        priceSingle: 150,
        priceCarton: 6500,
        featured: false
    },
    {
        id: 7,
        name: "Cabin Biscuits",
        image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=300&fit=crop",
        priceSingle: 180,
        priceCarton: 8000,
        featured: false
    },
    {
        id: 8,
        name: "Sprite Drink",
        image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop",
        priceSingle: 150,
        priceCarton: 6500,
        featured: true
    },
    {
        id: 9,
        name: "Gala Sausage Roll",
        image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop",
        priceSingle: 200,
        priceCarton: 9000,
        featured: false
    },
    {
        id: 10,
        name: "Peak Milk",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop",
        priceSingle: 250,
        priceCarton: 11000,
        featured: false
    },
    {
        id: 11,
        name: "Milo Chocolate Drink",
        image: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=400&h=300&fit=crop",
        priceSingle: 350,
        priceCarton: 15500,
        featured: false
    },
    {
        id: 12,
        name: "Chinchin Snack",
        image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=300&fit=crop",
        priceSingle: 120,
        priceCarton: 5500,
        featured: false
    }
];

// Load products from localStorage if available
const loadProductsFromStorage = () => {
    const stored = localStorage.getItem('enugu_products');
    if (stored) {
        products = JSON.parse(stored);
    }
};

// Save products to localStorage
const saveProductsToStorage = () => {
    localStorage.setItem('enugu_products', JSON.stringify(products));
};

// Shopping Cart
let cart = [];

// Load cart from localStorage
const loadCart = () => {
    const stored = localStorage.getItem('enugu_cart');
    if (stored) {
        cart = JSON.parse(stored);
    }
    updateCartUI();
};

// Save cart to localStorage
const saveCart = () => {
    localStorage.setItem('enugu_cart', JSON.stringify(cart));
    updateCartUI();
};

// Add to cart
const addToCart = (productId, type) => {
    logAnalytics('cart_add', { productId, type });
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const price = type === 'single' ? product.priceSingle : product.priceCarton;
    const existingItem = cart.find(item => item.id === productId && item.type === type);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            type: type,
            price: price,
            quantity: 1
        });
    }

    saveCart();
    showNotification(`${product.name} (${type}) added to cart!`);
};

// Remove from cart
const removeFromCart = (productId, type) => {
    cart = cart.filter(item => !(item.id === productId && item.type === type));
    saveCart();
};

// Clear cart
const clearCart = () => {
    cart = [];
    saveCart();
    showNotification('Cart cleared!');
};

// Update cart UI
const updateCartUI = () => {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-whatsapp');

    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; padding: 20px;">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <strong>${item.name}</strong>
                        <p>${item.type === 'single' ? 'Single Pack' : 'Carton'} - ₦${item.price.toLocaleString()} x ${item.quantity}</p>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id}, '${item.type}')">Remove</button>
                </div>
            `).join('');
        }
    }

    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toLocaleString();
    }

    if (checkoutBtn && cart.length > 0) {
        const message = cart.map(item => 
            `${item.name} (${item.type === 'single' ? 'Single Pack' : 'Carton'}) x${item.quantity} - ₦${(item.price * item.quantity).toLocaleString()}`
        ).join('%0A');
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        checkoutBtn.href = `https://wa.me/2347076798989?text=Hello!%20I%20want%20to%20order:%0A${message}%0A%0ATotal:%20₦${total.toLocaleString()}`;
    }
};

// Render products
const renderProducts = (container, productList) => {
    if (!container) return;

    if (productList.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 40px; grid-column: 1/-1; font-size: 1.2rem; color: var(--text-color);">No products found matching your search.</p>';
        return;
    }

    container.innerHTML = productList.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image" onclick="openLightbox('${product.image}')">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-prices">
                    <div class="price-item">
                        <span>Single Pack:</span>
                        <span class="price">₦${product.priceSingle.toLocaleString()}</span>
                    </div>
                    <div class="price-item">
                        <span>Carton:</span>
                        <span class="price">₦${product.priceCarton.toLocaleString()}</span>
                    </div>
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, 'single')">Add Single</button>
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, 'carton')">Add Carton</button>
                </div>
                <a href="https://wa.me/2347076798989?text=Hi!%20I%20want%20to%20order%20${encodeURIComponent(product.name)}" class="btn-whatsapp" target="_blank" style="display: block; text-align: center; margin-top: 10px;">Order via WhatsApp</a>
            </div>
        </div>
    `).join('');
};

// Search products
const searchProducts = (query) => {
    const container = document.getElementById('products-grid');
    if (!container) return;

    const searchTerm = query.trim().toLowerCase();

    if (searchTerm === '') {
        renderProducts(container, products);
        return;
    }

    const filtered = products.filter(product => {
        const productName = product.name.toLowerCase();
        return productName.includes(searchTerm);
    });

    renderProducts(container, filtered);
    logAnalytics('search', { query: searchTerm, results: filtered.length });
};

// Dark mode
const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('enugu_dark_mode', isDark);
    const btn = document.getElementById('dark-mode-toggle');
    if (btn) {
        btn.textContent = isDark ? '☀️' : '🌙';
    }
};

// Load dark mode preference
const loadDarkMode = () => {
    const isDark = localStorage.getItem('enugu_dark_mode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
        const btn = document.getElementById('dark-mode-toggle');
        if (btn) btn.textContent = '☀️';
    }
};

// Lightbox
const openLightbox = (src) => {
    logAnalytics('image_view', { src });
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    if (lightbox && img) {
        img.src = src;
        lightbox.classList.add('show');
    }
};

const closeLightbox = () => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('show');
    }
};

// Hamburger menu
const toggleMenu = () => {
    const nav = document.getElementById('nav');
    if (nav) {
        nav.classList.toggle('active');
    }
};

// Smooth scroll
const smoothScroll = (target) => {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};

// Show notification
const showNotification = (message) => {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
};

// Analytics logging
const logAnalytics = (event, data) => {
    console.log(`[Analytics] ${event}:`, data);
    const analytics = JSON.parse(localStorage.getItem('enugu_analytics') || '{}');
    analytics[event] = (analytics[event] || 0) + 1;
    localStorage.setItem('enugu_analytics', JSON.stringify(analytics));
};

// Contact form
const handleContactForm = async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    const whatsappMessage = `Name: ${name}%0AEmail: ${email}%0APhone: ${phone}%0AMessage: ${message}`;
    window.open(`https://wa.me/2347076798989?text=${whatsappMessage}`, '_blank');
    
    e.target.reset();
    showNotification('Message sent via WhatsApp!');
};

// ========== ADMIN FUNCTIONALITY - FIXED VERSION ==========
let isAdminLoggedIn = false;

const checkAdminLogin = () => {
    isAdminLoggedIn = localStorage.getItem('enugu_admin_logged_in') === 'true';
    const loginSection = document.getElementById('admin-login-section');
    const panelSection = document.getElementById('admin-panel-section');

    if (loginSection && panelSection) {
        if (isAdminLoggedIn) {
            loginSection.classList.add('hidden');
            panelSection.classList.remove('hidden');
            loadAdminData();
        } else {
            loginSection.classList.remove('hidden');
            panelSection.classList.add('hidden');
        }
    }
};

const handleAdminLogin = (e) => {
    e.preventDefault();
    const password = document.getElementById('admin-password').value;
    
    if (password === 'admin123') {
        localStorage.setItem('enugu_admin_logged_in', 'true');
        isAdminLoggedIn = true;
        checkAdminLogin();
        showNotification('Login successful!');
    } else {
        showNotification('Incorrect password!');
    }
};

const handleAdminLogout = () => {
    localStorage.removeItem('enugu_admin_logged_in');
    isAdminLoggedIn = false;
    checkAdminLogin();
    showNotification('Logged out successfully!');
};

const loadAdminData = () => {
    const totalProducts = document.getElementById('total-products');
    const pageViews = document.getElementById('page-views');
    const cartInteractions = document.getElementById('cart-interactions');

    if (totalProducts) totalProducts.textContent = products.length;

    const analytics = JSON.parse(localStorage.getItem('enugu_analytics') || '{}');
    if (pageViews) pageViews.textContent = analytics.page_view || 0;
    if (cartInteractions) cartInteractions.textContent = analytics.cart_add || 0;

    renderAdminProducts();
};

const renderAdminProducts = () => {
    const container = document.getElementById('admin-products-list');
    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="admin-product-item">
            <div class="admin-product-info">
                <strong>${product.name}</strong>
                <p>Single: ₦${product.priceSingle.toLocaleString()} | Carton: ₦${product.priceCarton.toLocaleString()}</p>
                <p><small>${product.featured ? '⭐ Featured' : ''}</small></p>
            </div>
            <div class="admin-product-actions">
                <button class="btn-edit" onclick="editProduct(${product.id})">Edit</button>
                <button class="btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
            </div>
        </div>
    `).join('');
};

const handleProductForm = (e) => {
    e.preventDefault();
    
    const id = document.getElementById('product-id').value;
    const name = document.getElementById('product-name').value;
    const image = document.getElementById('product-image').value;
    const priceSingle = parseInt(document.getElementById('product-price-single').value);
    const priceCarton = parseInt(document.getElementById('product-price-carton').value);
    const featured = document.getElementById('product-featured').checked;

    if (id) {
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            products[index] = { ...products[index], name, image, priceSingle, priceCarton, featured };
        }
    } else {
        const newId = Math.max(...products.map(p => p.id), 0) + 1;
        products.push({ id: newId, name, image, priceSingle, priceCarton, featured });
    }

    saveProductsToStorage();
    renderAdminProducts();
    resetProductForm();
    showNotification('Product saved successfully!');
};

const editProduct = (id) => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('product-id').value = product.id;
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-image').value = product.image;
    document.getElementById('product-price-single').value = product.priceSingle;
    document.getElementById('product-price-carton').value = product.priceCarton;
    document.getElementById('product-featured').checked = product.featured;

    document.getElementById('product-form').scrollIntoView({ behavior: 'smooth' });
};

const deleteProduct = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== id);
        saveProductsToStorage();
        renderAdminProducts();
        showNotification('Product deleted successfully!');
    }
};

const resetProductForm = () => {
    document.getElementById('product-form').reset();
    document.getElementById('product-id').value = '';
};

// ========== INITIALIZE ==========
document.addEventListener('DOMContentLoaded', () => {
    // Hide loader
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
    }, 500);

    // Log page view
    logAnalytics('page_view', { page: window.location.pathname });

    // Load data
    loadProductsFromStorage();
    loadCart();
    loadDarkMode();

    // Render products
    const featuredGrid = document.getElementById('featured-grid');
    if (featuredGrid) {
        const featuredProducts = products.filter(p => p.featured).slice(0, 4);
        renderProducts(featuredGrid, featuredProducts);
    }

    const productsGrid = document.getElementById('products-grid');
    if (productsGrid) {
        renderProducts(productsGrid, products);
    }

    // Event listeners
    const darkModeBtn = document.getElementById('dark-mode-toggle');
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', toggleDarkMode);
    }

    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    if (cartBtn && cartModal) {
        cartBtn.addEventListener('click', () => {
            cartModal.classList.add('show');
        });
    }

    const modalClose = document.querySelector('.modal .close');
    if (modalClose && cartModal) {
        modalClose.addEventListener('click', () => {
            cartModal.classList.remove('show');
        });
    }

    if (cartModal) {
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                cartModal.classList.remove('show');
            }
        });
    }

    const clearCartBtn = document.getElementById('clear-cart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }

    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchProducts(e.target.value);
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchProducts(e.target.value);
            }
        });
    }

    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.querySelector('.lightbox-close');
    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

// Admin
    const adminLoginForm = document.getElementById('admin-login-form');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', handleAdminLogin);
        checkAdminLogin();
    }

    const adminLogoutBtn = document.getElementById('admin-logout');
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', handleAdminLogout);
    }

    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', handleProductForm);
    }

    const resetFormBtn = document.getElementById('reset-form');
    if (resetFormBtn) {
        resetFormBtn.addEventListener('click', resetProductForm);
    }

    // Set active nav link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);