const promos = [
    {
        id: 'promo1',
        title: 'Weekend Special',
        description: 'Get 20% off on all Family Bundles every Saturday and Sunday',
        code: 'WEEKEND20',
        discount: '20% OFF',
        validUntil: 'December 31, 2026',
        image: 'https://regalomanila.com/wp-content/uploads/2024/12/detail_6959_fam-01-2.png',
        bgColor: '#E31837'
    },
    {
        id: 'promo2',
        title: 'New Customer Offer',
        description: 'First time ordering? Get ₱100 off on your first order',
        code: 'JOLLINEW100',
        discount: '₱100 OFF',
        validUntil: 'December 31, 2026',
        image: 'https://pinoycupidgifts.com/wp-content/uploads/2022/08/Burger-Bundle-by-Jollibee-600x450.jpg',
        bgColor: '#FFC72C'
    },
    {
        id: 'promo3',
        title: 'Free Delivery',
        description: 'Free delivery on orders above ₱500',
        code: 'FREEDELIVERY',
        discount: 'FREE DELIVERY',
        validUntil: 'December 31, 2026',
        image: 'https://www.jollibeefoods.com/_next/image?url=https%3A%2F%2Folo-images-live.imgix.net%2Fb8%2Fb824607b2a234292ab505c0cd17734bc.jpg%3Fauto%3Dformat%252Ccompress%26q%3D60%26cs%3Dtinysrgb%26w%3D1200%26h%3D800%26fit%3Dfill%26fm%3Dpng32%26bg%3Dtransparent%26s%3D7f1a9c68396f565502b80e0f28d5603d&w=1920&q=75',
        bgColor: '#8B1E2E'
    },
    {
        id: 'promo4',
        title: 'Student Discount',
        description: 'Show your school ID and get 10% off on all items',
        code: 'STUDENT10',
        discount: '10% OFF',
        validUntil: 'December 31, 2026',
        image: 'https://www.jollibeefoods.com/_next/image?url=https%3A%2F%2Folo-images-live.imgix.net%2F9e%2F9ee8c21bf52946818e476e4505b0c768.jpg%3Fauto%3Dformat%252Ccompress%26q%3D60%26cs%3Dtinysrgb%26w%3D1200%26h%3D800%26fit%3Dfill%26fm%3Dpng32%26bg%3Dtransparent%26s%3D25f5f98befceebae4e593313f3b1ae1c&w=1920&q=75',
        bgColor: '#4A90E2'
    },
    {
        id: 'promo5',
        title: 'Birthday Treat',
        description: 'Celebrate your birthday with us! Get a free dessert',
        code: 'BDAYTREAT',
        discount: 'FREE DESSERT',
        validUntil: 'December 31, 2026',
        image: 'https://pinoycupidgifts.com/wp-content/uploads/2022/08/8pc-Chickenjoy-with-Rice-Jolly-Spaghetti-Drinks-600x450.jpg',
        bgColor: '#F5A623'
    },
    {
        id: 'promo6',
        title: 'Refer a Friend',
        description: 'Refer a friend and both get ₱50 off your next order',
        code: 'REFER50',
        discount: '₱50 OFF',
        validUntil: 'December 31, 2026',
        image: 'https://www.jollibeefoods.com/_next/image?url=https%3A%2F%2Folo-images-live.imgix.net%2F2e%2F2ecef47337374590a8361cd10ee36309.jpg%3Fauto%3Dformat%252Ccompress%26q%3D60%26cs%3Dtinysrgb%26w%3D1200%26h%3D800%26fit%3Dfill%26fm%3Dpng32%26bg%3Dtransparent%26s%3D36e393168ef1930a3d79bcb918319fa6&w=1920&q=75',
        bgColor: '#E31837'
    }
];

function loadPromos() {
    const container = document.getElementById('promos-container');
    if (!container) return;
    
    container.innerHTML = promos.map(promo => `
        <div class="promo-card">
            <div class="promo-badge">${promo.discount}</div>
            <div class="promo-image" style="background: ${promo.bgColor}">
                <img src="${promo.image}" alt="${promo.title}">
            </div>
            <div class="promo-info">
                <h3>${promo.title}</h3>
                <p>${promo.description}</p>
                <div class="promo-code">
                    <span>Promo Code:</span>
                    <strong>${promo.code}</strong>
                    <button onclick="copyPromoCode('${promo.code}')" class="btn-copy">
                        <i class="fas fa-copy"></i>
                    </button>
                </div>
                <div class="promo-validity">
                    <i class="fas fa-calendar-alt"></i> Valid until ${promo.validUntil}
                </div>
                <button class="btn-order-promo" onclick="window.location.href='menu.html'">
                    Order Now <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function copyPromoCode(code) {
    navigator.clipboard.writeText(code).then(() => {
        showToast(`Promo code ${code} copied!`, 'success');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    loadPromos();
});