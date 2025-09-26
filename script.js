// Product data
const products = [
    {
        id: 1,
        name: "MacBook Pro 16-inch",
        price: 2399,
        originalPrice: 2699,
        image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp14-spaceblack-select-202410?wid=892&hei=820&fmt=jpeg&qlt=90&.v=YnlWZDdpMFo0bUpJZnBpZjhKM2M3VGhTSEZFNjlmT2xUUDNBTjljV1BxWjZkZE52THZKR1lubXJyYmRyWWlhOXZvdUZlR0V0VUdJSjBWaDVNVG95Yk15Y0c3T3Y4UWZwZExHUFdTUC9lN28",
        rating: 4.8,
        reviews: 324,
        category: "laptops",
        isNew: false,
        isSale: true
    },
    {
        id: 2,
        name: "iPhone 15 Pro",
        price: 999,
        image: "https://m.media-amazon.com/images/I/81SigpJN1KL._UF1000,1000_QL80_.jpg",
        rating: 4.9,
        reviews: 567,
        category: "smartphones",
        isNew: true,
        isSale: false
    },
    {
        id: 3,
        name: "Sony WH-1000XM5",
        price: 349,
        originalPrice: 399,
        image: "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Headphones%20and%20Earphones/Images/262566_0_emihyi.png",
        rating: 4.7,
        reviews: 892,
        category: "headphones",
        isNew: false,
        isSale: true
    },
    {
        id: 4,
        name: "Dell XPS 13",
        price: 1299,
        image: "https://exceldisc.com/_next/image?url=https%3A%2F%2Fapiv2.exceldisc.com%2Fmedia%2F39817%2Fdell-xps-13-plus-9320.webp&w=3840&q=75",
        rating: 4.6,
        reviews: 234,
        category: "laptops",
        isNew: false,
        isSale: false
    },
    {
        id: 5,
        name: "Samsung Galaxy S24",
        price: 899,
        originalPrice: 999,
        image: "https://m.media-amazon.com/images/I/61+g6KrDXdL._UF1000,1000_QL80_.jpg",
        rating: 4.5,
        reviews: 445,
        category: "smartphones",
        isNew: false,
        isSale: true
    },
    {
        id: 6,
        name: "AirPods Pro",
        price: 249,
        image: "https://inventstore.in/wp-content/uploads/2023/05/airpods-pro-2nd-gen-600x600-1.webp",
        rating: 4.8,
        reviews: 1123,
        category: "headphones",
        isNew: true,
        isSale: false
    },
    {
        id: 7,
        name: "Surface Laptop 5",
        price: 1599,
        image: "https://i.ytimg.com/vi/9_FQW36r0n8/maxresdefault.jpg",
        rating: 4.4,
        reviews: 156,
        category: "laptops",
        isNew: false,
        isSale: false
    },
    {
        id: 8,
        name: "Google Pixel 8",
        price: 699,
        originalPrice: 799,
        image: "https://m.media-amazon.com/images/I/61iLQG-KbLL._UF894,1000_QL80_.jpg",
        rating: 4.6,
        reviews: 378,
        category: "smartphones",
        isNew: false,
        isSale: true
    }
];

// Global state
let cart = [];
let filteredProducts = products;
let currentCategory = 'all';
let currentPriceRange = 'all';
let searchQuery = '';

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const productsTitle = document.getElementById('productsTitle');
const productsCount = document.getElementById('productsCount');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const cartBody = document.getElementById('cartBody');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const closeCart = document.getElementById('closeCart');
const searchInput = document.getElementById('searchInput');
const toast = document.getElementById('toast');
const categoryFilters = document.getElementById('categoryFilters');
const priceFilters = document.getElementById('priceFilters');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    updateCartUI();
});

// Event listeners
function setupEventListeners() {
    // Cart modal
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('open');
        renderCart();
    });
    
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('open');
    });
    
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('open');
        }
    });
    
    // Search
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        filterProducts();
    });
    
    // Category filters
    categoryFilters.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            // Remove active class from all category buttons
            categoryFilters.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            // Add active class to clicked button
            e.target.classList.add('active');
            currentCategory = e.target.dataset.category;
            filterProducts();
        }
    });
    
    // Price filters
    priceFilters.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            // Remove active class from all price buttons
            priceFilters.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            // Add active class to clicked button
            e.target.classList.add('active');
            currentPriceRange = e.target.dataset.price;
            filterProducts();
        }
    });
}

// Filter products
function filterProducts() {
    filteredProducts = products.filter(product => {
        // Category filter
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        
        // Price filter
        let matchesPrice = true;
        if (currentPriceRange !== 'all') {
            if (currentPriceRange === '0-500') {
                matchesPrice = product.price < 500;
            } else if (currentPriceRange === '500-1000') {
                matchesPrice = product.price >= 500 && product.price <= 1000;
            } else if (currentPriceRange === '1000+') {
                matchesPrice = product.price > 1000;
            }
        }
        
        // Search filter
        const matchesSearch = searchQuery === '' || 
            product.name.toLowerCase().includes(searchQuery) ||
            product.category.toLowerCase().includes(searchQuery);
        
        return matchesCategory && matchesPrice && matchesSearch;
    });
    
    renderProducts();
}

// Render products
function renderProducts() {
    // Update title and count
    const categoryName = currentCategory === 'all' ? 'All Products' : 
        currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
    productsTitle.textContent = categoryName;
    productsCount.textContent = `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''} found`;
    
    // Clear grid
    productsGrid.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-secondary);">No products found matching your filters.</div>';
        return;
    }
    
    // Render each product
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        <div class="product-content">
            <div class="product-badges">
                ${product.isNew ? '<span class="badge badge-new">New</span>' : ''}
                ${product.isSale ? '<span class="badge badge-sale">Sale</span>' : ''}
            </div>
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">
                ⭐ ${product.rating} (${product.reviews} reviews)
            </div>
            <div class="product-price">
                <span class="price-current">$${product.price}</span>
                ${product.originalPrice ? `<span class="price-original">$${product.originalPrice}</span>` : ''}
                ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ''}
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;
    
    return card;
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    showToast(`${product.name} added to cart`);
}

// Update cart quantity
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartUI();
        renderCart();
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    renderCart();
}

// Update cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Render cart
function renderCart() {
    if (cart.length === 0) {
        cartBody.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartFooter.style.display = 'none';
        return;
    }
    
    cartBody.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span style="margin: 0 0.5rem;">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="margin-left: 0.5rem; background: #dc2626; color: white;">×</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
    cartFooter.style.display = 'block';
}

// Show toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Scroll to products
function scrollToProducts() {
    document.querySelector('.products-section').scrollIntoView({ 
        behavior: 'smooth' 
    });
}