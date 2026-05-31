let currentProduct = null;
let currentQuantity = 1;

async function loadProductDetails() {
    try {
        const params = new URLSearchParams(window.location.search);
        const productId = parseInt(params.get('id'));
        
        if (isNaN(productId)) {
            throw new Error('Invalid product ID');
        }
        
        const response = await fetch('data/data.json');
        const data = await response.json();
        currentProduct = data.products.find(item => item.id === productId);
        
        if (!currentProduct) {
            throw new Error('Product not found');
        }
        
        const container = document.getElementById('details-container');
        if (!container) return;
        
        container.innerHTML = `
            <div class="product-details">
                <div class="product-gallery">
                    <img src="${currentProduct.image}" alt="${currentProduct.name}" onerror="this.src='https://placehold.co/600x400/red/white?text=${currentProduct.name}'">
                </div>
                <div class="product-info-detailed">
                    <div class="product-category-badge">${currentProduct.category}</div>
                    <h1>${currentProduct.name}</h1>
                    <div class="product-description-large">${currentProduct.description}</div>
                    <div class="product-price-large">${formatPrice(currentProduct.price)}</div>
                    
                    <div class="info-section">
                        <h3><i class="fas fa-list-ul"></i> Ingredients</h3>
                        <ul>
                            ${currentProduct.ingredients.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="info-section">
                        <h3><i class="fas fa-chart-line"></i> Nutritional Information</h3>
                        <ul>
                            <li>Calories: ${currentProduct.nutrition.calories}</li>
                            <li>Protein: ${currentProduct.nutrition.protein}</li>
                            ${currentProduct.nutrition.carbs ? `<li>Carbs: ${currentProduct.nutrition.carbs}</li>` : ''}
                            ${currentProduct.nutrition.fat ? `<li>Fat: ${currentProduct.nutrition.fat}</li>` : ''}
                        </ul>
                    </div>
                    
                    <div class="info-section">
                        <h3><i class="fas fa-box"></i> Availability</h3>
                        <p style="color: ${currentProduct.stock === 'Available' ? '#4CAF50' : '#f44336'}">
                            <i class="fas ${currentProduct.stock === 'Available' ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                            ${currentProduct.stock}
                        </p>
                    </div>
                    
                    <div class="quantity-selector">
                        <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
                        <span id="quantity">1</span>
                        <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
                    </div>
                    
                    <button class="btn-primary btn-block" onclick="addCurrentToCart()">
                        <i class="fas fa-shopping-cart"></i> Add to Cart - ${formatPrice(currentProduct.price)}
                    </button>
                    
                    <button class="btn-secondary btn-block" onclick="window.location.href='menu.html'" style="margin-top: 12px;">
                        <i class="fas fa-arrow-left"></i> Continue Shopping
                    </button>
                </div>
            </div>
        `;
    } catch(error) {
        console.error('Error loading product details:', error);
        const container = document.getElementById('details-container');
        if (container) {
            container.innerHTML = `
                <div style="text-align: center; padding: 60px 20px;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 48px; color: #f44336;"></i>
                    <h3>Product not found</h3>
                    <p>The product you're looking for doesn't exist.</p>
                    <a href="menu.html" class="btn-primary" style="display: inline-block; margin-top: 20px;">Back to Menu</a>
                </div>
            `;
        }
    }
}

function changeQuantity(delta) {
    currentQuantity += delta;
    if (currentQuantity < 1) currentQuantity = 1;
    if (currentQuantity > 99) currentQuantity = 99;
    
    const quantitySpan = document.getElementById('quantity');
    if (quantitySpan) quantitySpan.textContent = currentQuantity;
}

function addCurrentToCart() {
    if (currentProduct) {
        addToCart(currentProduct.id, currentQuantity);
        currentQuantity = 1;
        const quantitySpan = document.getElementById('quantity');
        if (quantitySpan) quantitySpan.textContent = '1';
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProductDetails();
});