function addToCart(productId, quantity = 1) {
    let cart = JSON.parse(localStorage.getItem('jollibee_cart') || '[]');
    const existingIndex = cart.findIndex(item => item.id === productId);
    
    fetch('data/data.json')
        .then(response => response.json())
        .then(data => {
            const product = data.products.find(p => p.id === productId);
            if (!product) return;
            
            if (existingIndex !== -1) {
                cart[existingIndex].quantity += quantity;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: quantity
                });
            }
            
            localStorage.setItem('jollibee_cart', JSON.stringify(cart));
            updateCartCount();
            showToast(`${product.name} added to cart!`, 'success');
            displayCart();
        })
        .catch(error => console.error('Error adding to cart:', error));
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('jollibee_cart') || '[]');
    const removedItem = cart.find(item => item.id === productId);
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('jollibee_cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
    if (removedItem) {
        showToast(`${removedItem.name} removed from cart`, 'info');
    }
}

function updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('jollibee_cart') || '[]');
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('jollibee_cart', JSON.stringify(cart));
            updateCartCount();
            displayCart();
        }
    }
}

function displayCart() {
    const cart = JSON.parse(localStorage.getItem('jollibee_cart') || '[]');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalSpan = document.getElementById('cart-total');
    const cartGrandTotalSpan = document.getElementById('cart-grand-total');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; padding: 40px 20px;">
                <i class="fas fa-shopping-cart" style="font-size: 48px; color: #ccc;"></i>
                <p style="margin-top: 16px;">Your cart is empty</p>
                <button onclick="closeModal()" class="btn-secondary" style="margin-top: 16px;">Continue Shopping</button>
            </div>
        `;
        if (cartTotalSpan) cartTotalSpan.textContent = formatPrice(0);
        if (cartGrandTotalSpan) cartGrandTotalSpan.textContent = formatPrice(49);
        return;
    }
    
    let subtotal = 0;
    cartItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" onerror="this.src='https://placehold.co/80x80/red/white?text='">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                </div>
                <div class="cart-item-actions">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span style="margin: 0 8px; min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeFromCart(${item.id})" style="background: #f44346; color: white;">×</button>
                </div>
                <div class="cart-item-total">
                    <strong>${formatPrice(itemTotal)}</strong>
                </div>
            </div>
        `;
    });
    
    const deliveryFee = 49;
    const total = subtotal + deliveryFee;
    
    if (cartTotalSpan) cartTotalSpan.textContent = formatPrice(subtotal);
    if (cartGrandTotalSpan) cartGrandTotalSpan.textContent = formatPrice(total);
}

function checkout() {
    const cart = JSON.parse(localStorage.getItem('jollibee_cart') || '[]');
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 49;
    const total = subtotal + deliveryFee;
    
    const orderSummary = cart.map(item => 
        `${item.name} x${item.quantity} = ${formatPrice(item.price * item.quantity)}`
    ).join('\n');
    
    const message = `🧡 JOLLIBEE ORDER SUMMARY 🧡\n\n${orderSummary}\n\n📦 Subtotal: ${formatPrice(subtotal)}\n🚚 Delivery Fee: ${formatPrice(deliveryFee)}\n💰 TOTAL: ${formatPrice(total)}\n\nThank you for ordering! 🐝`;
    
    alert(message);
    localStorage.removeItem('jollibee_cart');
    updateCartCount();
    displayCart();
    showToast('Order placed successfully! Thank you!', 'success');
    
    setTimeout(() => {
        const modal = document.getElementById('cart-modal');
        if (modal) modal.style.display = 'none';
        window.location.href = 'index.html';
    }, 2000);
}

function closeModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) modal.style.display = 'none';
}

// Cart Modal Events
document.addEventListener('DOMContentLoaded', () => {
    const cartIcon = document.getElementById('cart-icon');
    const modal = document.getElementById('cart-modal');
    const closeBtn = document.querySelector('.close');
    const checkoutBtn = document.getElementById('checkout-btn');
    const continueShopping = document.getElementById('continue-shopping');
    
    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            displayCart();
            if (modal) modal.style.display = 'block';
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    if (continueShopping) {
        continueShopping.addEventListener('click', closeModal);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
});