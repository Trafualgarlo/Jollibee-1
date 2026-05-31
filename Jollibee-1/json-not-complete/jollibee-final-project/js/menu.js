let allProducts = [];
let currentCategory = 'All';

async function loadProducts() {
    try {
        const response = await fetch('data/data.json');
        const data = await response.json();
        allProducts = data.products;
        
        // Check URL params for category filter
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category');
        
        if (categoryParam) {
            const matchedCategory = data.categories.find(cat => 
                cat.toLowerCase() === categoryParam.toLowerCase()
            );
            if (matchedCategory) {
                currentCategory = matchedCategory;
                const filtered = allProducts.filter(p => p.category === matchedCategory);
                displayProducts(filtered);
            } else {
                displayProducts(allProducts);
            }
        } else {
            displayProducts(allProducts);
        }
        
        createCategoryButtons(data.categories);
    } catch(error) {
        console.error('Error loading products:', error);
        showToast('Error loading menu. Please refresh the page.', 'error');
    }
}

function displayProducts(products) {
    const container = document.getElementById('menu-container');
    if (!container) return;
    
    if (products.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 48px; color: #ccc;"></i>
                <h3 style="margin-top: 20px;">No products found</h3>
                <p>Try adjusting your search or filter</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/400x300/red/white?text=${product.name}'">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-category">
                    <i class="fas fa-tag"></i> ${product.category}
                </div>
                <div class="product-description">${product.description.substring(0, 60)}...</div>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, 1)">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-details" onclick="viewDetails(${product.id})">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function createCategoryButtons(categories) {
    const container = document.getElementById('category-buttons');
    if (!container) return;
    
    const categoriesList = ['All', ...categories];
    
    container.innerHTML = categoriesList.map(category => `
        <button class="filter-btn ${category === currentCategory ? 'active' : ''}" data-category="${category}">
            ${category === 'All' ? 'All Items' : category}
        </button>
    `).join('');
    
    // Add event listeners
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            currentCategory = category;
            
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            if (category === 'All') {
                displayProducts(allProducts);
            } else {
                const filtered = allProducts.filter(p => p.category === category);
                displayProducts(filtered);
            }
        });
    });
}

// Search functionality
const searchInput = document.getElementById('search');
if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const keyword = e.target.value.toLowerCase();
            let filtered = currentCategory === 'All' ? allProducts : 
                allProducts.filter(p => p.category === currentCategory);
            
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(keyword) ||
                p.description.toLowerCase().includes(keyword)
            );
            
            displayProducts(filtered);
        }, 300);
    });
}

function viewDetails(id) {
    window.location.href = `details.html?id=${id}`;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});