async function loadCategories() {
    try {
        const response = await fetch('data/data.json');
        const data = await response.json();
        
        const container = document.getElementById('categories-grid');
        if (!container) return;
        
        const categories = [
            { name: 'Chickenjoy', icon: 'fa-drumstick-bite', color: '#E31837' },
            { name: 'Burgers', icon: 'fa-hamburger', color: '#FFC72C' },
            { name: 'Pasta', icon: 'fa-utensils', color: '#8B1E2E' },
            { name: 'Desserts', icon: 'fa-ice-cream', color: '#FF6B6B' },
            { name: 'Drinks', icon: 'fa-coffee', color: '#4A90E2' },
            { name: 'Rice Meals', icon: 'fa-utensils', color: '#F5A623' }
        ];
        
        container.innerHTML = categories.map(cat => `
            <a href="menu.html?category=${cat.name.toLowerCase()}" class="category-card">
                <div class="category-icon" style="color: ${cat.color}">
                    <i class="fas ${cat.icon}"></i>
                </div>
                <h4>${cat.name}</h4>
                <p>View All</p>
            </a>
        `).join('');
    } catch(error) {
        console.error('Error loading categories:', error);
    }
}

async function loadFeaturedProducts() {
    try {
        const response = await fetch('data/data.json');
        const data = await response.json();
        
        const container = document.getElementById('featured-container');
        if (!container) return;
        
        const featuredItems = data.products.filter(product =>
            data.featuredProducts.includes(product.id)
        );
        
        container.innerHTML = featuredItems.map(product => `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/400x300/red/white?text=${product.name}'">
                    <div class="product-badge">Bestseller</div>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-category">${product.category}</div>
                    <div class="product-description">${product.description.substring(0, 60)}...</div>
                    <div class="product-price">${formatPrice(product.price)}</div>
                    <div class="product-actions">
                        <button class="btn-add-cart" onclick="addToCart(${product.id}, 1)">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="btn-details" onclick="viewDetails(${product.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    } catch(error) {
        console.error('Error loading featured products:', error);
    }
}

function viewDetails(id) {
    window.location.href = `details.html?id=${id}`;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCategories();
    loadFeaturedProducts();
});