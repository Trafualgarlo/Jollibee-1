const familyBundles = [
    {
        id: 'bundle1',
        name: 'Family Feast Bundle',
        description: '8-pc Chickenjoy + 3 Jolly Spaghetti + 6 Rice + 4 Drinks',
        price: 999,
        originalPrice: 1299,
        image: 'https://regalomanila.com/wp-content/uploads/2024/12/detail_6959_fam-01-2.png',
        savings: 'Save ₱300',
        tag: 'bestseller',
        items: ['8-pc Chickenjoy', '3 Jolly Spaghetti', '6 Rice', '4 Drinks'],
        productIds: [101, 103, 105]
    },
    {
        id: 'bundle2',
        name: 'Chickenjoy Party Bundle',
        description: '12-pc Chickenjoy + 8 Rice + 2 Large Gravy',
        price: 1499,
        originalPrice: 1899,
        image: 'https://tse2.mm.bing.net/th/id/OIP.98EV63-eChmtVX_2FLq5FgHaE8?w=474&h=379&c=7&p=0',
        savings: 'Save ₱400',
        tag: 'family',
        items: ['12-pc Chickenjoy', '8 Rice', '2 Large Gravy'],
        productIds: [101, 112]
    },
    {
        id: 'bundle3',
        name: 'Burger Lovers Bundle',
        description: '6 Yumburgers + 6 Fries + 6 Drinks',
        price: 699,
        originalPrice: 899,
        image: 'https://pinoycupidgifts.com/wp-content/uploads/2022/08/Burger-Bundle-by-Jollibee-600x450.jpg',
        savings: 'Save ₱200',
        tag: 'savings',
        items: ['6 Yumburgers', '6 Fries', '6 Drinks'],
        productIds: [102, 110, 111]
    },
    {
        id: 'bundle4',
        name: 'Spaghetti Family Pack',
        description: '3 Jolly Spaghetti + 6-pc Chickenjoy + 6 Rice',
        price: 899,
        originalPrice: 1199,
        image: 'https://pinoycupidgifts.com/wp-content/uploads/2022/08/6pc-Chickenjoy-with-Rice-Jolly-Spaghetti-Drinks-600x450.jpg',
        savings: 'Save ₱300',
        tag: 'family',
        items: ['3 Jolly Spaghetti', '6-pc Chickenjoy', '6 Rice'],
        productIds: [103, 101]
    },
    {
        id: 'bundle5',
        name: 'Ultimate Fiesta Bundle',
        description: '10-pc Chickenjoy + 4 Spaghetti + 8 Rice + 8 Drinks',
        price: 1799,
        originalPrice: 2299,
        image: 'https://pinoycupidgifts.com/wp-content/uploads/2022/08/8pc-Chickenjoy-with-Rice-Jolly-Spaghetti-Drinks-600x450.jpg',
        savings: 'Save ₱500',
        tag: 'bestseller',
        items: ['10-pc Chickenjoy', '4 Jolly Spaghetti', '8 Rice', '8 Drinks'],
        productIds: [101, 103, 105, 111]
    },
    {
        id: 'bundle6',
        name: 'Quick Family Meal',
        description: '4-pc Chickenjoy + 2 Spaghetti + 4 Rice + 4 Drinks',
        price: 699,
        originalPrice: 899,
        image: 'https://philfastfood.com/wp-content/uploads/2024/12/detail_2935_d9253c52-eb96-4e78-be5a-4f71eea7eded-1.png',
        savings: 'Save ₱200',
        tag: 'savings',
        items: ['4-pc Chickenjoy', '2 Jolly Spaghetti', '4 Rice', '4 Drinks'],
        productIds: [101, 103, 105]
    }
];

let currentFilter = 'all';
let searchTerm = '';

function loadBundles() {
    const container = document.getElementById('bundles-container');
    if (!container) return;
    
    let filteredBundles = familyBundles;
    
    // Apply tag filter
    if (currentFilter !== 'all') {
        filteredBundles = filteredBundles.filter(bundle => bundle.tag === currentFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        filteredBundles = filteredBundles.filter(bundle => 
            bundle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            bundle.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    if (filteredBundles.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 80px 20px; grid-column: 1/-1;">
                <i class="fas fa-search" style="font-size: 64px; color: #ccc;"></i>
                <h3 style="margin-top: 20px; color: #666;">No bundles found</h3>
                <p style="color: #999;">Try adjusting your search or filter</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredBundles.map(bundle => `
        <div class="bundle-card">
            <div class="bundle-badge">${bundle.savings}</div>
            <div class="bundle-tag-label ${bundle.tag}">
                ${bundle.tag === 'bestseller' ? '⭐ Bestseller' : bundle.tag === 'savings' ? '💰 Best Value' : '👨‍👩‍👧‍👦 Family Favorite'}
            </div>
            <div class="bundle-image">
                <img src="${bundle.image}" alt="${bundle.name}" onerror="this.src='https://placehold.co/500x400/red/white?text=${bundle.name}'">
            </div>
            <div class="bundle-info">
                <h3>${bundle.name}</h3>
                <p class="bundle-description">${bundle.description}</p>
                <div class="bundle-items-list">
                    ${bundle.items.map(item => `<span class="bundle-item"><i class="fas fa-check-circle"></i> ${item}</span>`).join('')}
                </div>
                <div class="bundle-price">
                    <span class="original">${formatPrice(bundle.originalPrice)}</span>
                    <span class="discount">${formatPrice(bundle.price)}</span>
                </div>
                <div class="bundle-buttons">
                    <button class="btn-add-cart" onclick="addBundleToCart('${bundle.id}')">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-view" onclick="viewBundleDetails('${bundle.id}')">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function addBundleToCart(bundleId) {
    const bundle = familyBundles.find(b => b.id === bundleId);
    if (!bundle) return;
    
    let cart = JSON.parse(localStorage.getItem('jollibee_cart') || '[]');
    
    // Check if bundle already in cart
    const existingIndex = cart.findIndex(item => item.id === bundleId && item.isBundle === true);
    
    if (existingIndex !== -1) {
        // Increase quantity if already in cart
        cart[existingIndex].quantity += 1;
        showToast(`${bundle.name} quantity updated!`, 'success');
    } else {
        // Add new bundle to cart
        cart.push({
            id: bundleId,
            name: bundle.name,
            price: bundle.price,
            image: bundle.image,
            quantity: 1,
            isBundle: true,
            originalPrice: bundle.originalPrice,
            savings: bundle.savings,
            bundleItems: bundle.items,
            productIds: bundle.productIds
        });
        showToast(`${bundle.name} added to cart! 🎉`, 'success');
    }
    
    localStorage.setItem('jollibee_cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function viewBundleDetails(bundleId) {
    const bundle = familyBundles.find(b => b.id === bundleId);
    if (bundle) {
        const itemsList = bundle.items.map(item => `✓ ${item}`).join('\n');
        alert(`🍽️ ${bundle.name}\n\n📝 ${bundle.description}\n\n📦 Includes:\n${itemsList}\n\n💰 Original Price: ${formatPrice(bundle.originalPrice)}\n✨ Bundle Price: ${formatPrice(bundle.price)}\n🎯 ${bundle.savings}\n\nClick OK to add this bundle to your cart!`);
        addBundleToCart(bundleId);
    }
}

// Filter functionality
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-tab');
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            loadBundles();
        });
    });
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchBundles');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchTerm = e.target.value;
                loadBundles();
            }, 300);
        });
    }
}

// Add CSS styles for bundle items and buttons
const bundleStyles = `
    .bundle-tag-label {
        position: absolute;
        top: 20px;
        left: 20px;
        padding: 6px 14px;
        border-radius: 50px;
        font-size: 12px;
        font-weight: 700;
        z-index: 1;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .bundle-tag-label.bestseller {
        background: linear-gradient(135deg, #FFD700, #FFA500);
        color: #8B4513;
    }
    
    .bundle-tag-label.savings {
        background: linear-gradient(135deg, #4CAF50, #45a049);
        color: white;
    }
    
    .bundle-tag-label.family {
        background: linear-gradient(135deg, #2196F3, #1976D2);
        color: white;
    }
    
    .bundle-items-list {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 16px 0;
    }
    
    .bundle-item {
        background: #f8f8f8;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
        color: #555;
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }
    
    .bundle-item i {
        color: #4CAF50;
        font-size: 10px;
    }
    
    .bundle-buttons {
        display: flex;
        gap: 12px;
        margin-top: 20px;
    }
    
    .btn-view {
        flex: 1;
        background: transparent;
        border: 2px solid #e0e0e0;
        padding: 12px;
        border-radius: 50px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .btn-view:hover {
        border-color: var(--primary-red);
        color: var(--primary-red);
        transform: translateX(3px);
    }
    
    .btn-add-cart {
        flex: 2;
        background: var(--primary-red);
        color: white;
        border: none;
        padding: 12px;
        border-radius: 50px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
    }
    
    .btn-add-cart:hover {
        background: var(--primary-dark);
        transform: scale(1.02);
        box-shadow: 0 4px 15px rgba(227, 25, 55, 0.4);
    }
    
    .bundle-description {
        color: #666;
        line-height: 1.5;
        margin-bottom: 8px;
    }
`;

// Add styles to document
if (!document.querySelector('#bundle-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'bundle-styles';
    styleSheet.textContent = bundleStyles;
    document.head.appendChild(styleSheet);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadBundles();
    setupFilters();
    setupSearch();
});