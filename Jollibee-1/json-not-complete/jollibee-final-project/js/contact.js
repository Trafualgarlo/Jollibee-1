document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('form-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !message) {
                formMessage.innerHTML = '<div class="error-message">Please fill in all required fields.</div>';
                return;
            }
            
            if (!email.includes('@')) {
                formMessage.innerHTML = '<div class="error-message">Please enter a valid email address.</div>';
                return;
            }
            
            // Simulate form submission
            formMessage.innerHTML = '<div class="success-message"><i class="fas fa-check-circle"></i> Thank you for your message! We\'ll get back to you within 24 hours.</div>';
            
            // Reset form
            contactForm.reset();
            
            // Clear success message after 5 seconds
            setTimeout(() => {
                formMessage.innerHTML = '';
            }, 5000);
        });
    }
});

// Add these styles to style.css
const additionalStyles = `
.error-message {
    background: #ffebee;
    color: #c62828;
    padding: 12px;
    border-radius: 8px;
    text-align: center;
}

.success-message {
    background: #e8f5e9;
    color: #2e7d32;
    padding: 12px;
    border-radius: 8px;
    text-align: center;
}

.success-message i {
    margin-right: 8px;
}

.bundle-card, .promo-card {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: var(--shadow-sm);
    transition: var(--transition);
}

.bundle-card:hover, .promo-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
}

.bundle-badge, .promo-badge {
    position: absolute;
    top: 12px;
    right: 12px;
    background: var(--primary-yellow);
    color: var(--primary-red);
    padding: 4px 12px;
    border-radius: 50px;
    font-size: 12px;
    font-weight: bold;
    z-index: 1;
}

.bundle-card {
    position: relative;
}

.bundle-image, .promo-image {
    height: 250px;
    overflow: hidden;
}

.bundle-image img, .promo-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.bundle-info, .promo-info {
    padding: 20px;
}

.bundle-price {
    margin: 15px 0;
}

.original {
    text-decoration: line-through;
    color: var(--gray-text);
    margin-right: 12px;
}

.discount {
    font-size: 24px;
    font-weight: 700;
    color: var(--primary-red);
}

.promo-code {
    background: #f5f5f5;
    padding: 12px;
    border-radius: 10px;
    margin: 15px 0;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.btn-copy {
    background: var(--primary-red);
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 5px;
    cursor: pointer;
}

.promo-validity {
    color: var(--gray-text);
    font-size: 14px;
    margin-bottom: 15px;
}

.bundles-grid, .promos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 30px;
}

.features-grid, .steps-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
    margin-top: 40px;
}

.feature-card, .step-card {
    text-align: center;
    padding: 30px;
}

.feature-card i, .step-card i {
    font-size: 48px;
    color: var(--primary-red);
    margin-bottom: 20px;
}

.step-number {
    width: 40px;
    height: 40px;
    background: var(--primary-yellow);
    color: var(--primary-red);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    margin: 0 auto 15px;
}

.about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;
    align-items: center;
}

.about-content h2 {
    margin: 30px 0 15px;
    color: var(--primary-red);
}

.values-list {
    list-style: none;
    margin-top: 20px;
}

.values-list li {
    padding: 10px 0;
    display: flex;
    align-items: center;
    gap: 12px;
}

.values-list li i {
    color: var(--primary-yellow);
    font-size: 20px;
}

.about-image {
    position: relative;
}

.about-image img {
    width: 100%;
    border-radius: 20px;
}

.milestone {
    position: absolute;
    bottom: -20px;
    right: -20px;
    background: var(--primary-red);
    color: white;
    padding: 20px;
    border-radius: 20px;
    text-align: center;
    min-width: 150px;
}

.timeline {
    position: relative;
    padding: 20px 0;
}

.timeline::before {
    content: '';
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 100%;
    background: var(--primary-red);
}

.timeline-item {
    display: flex;
    justify-content: space-between;
    margin: 40px 0;
    position: relative;
}

.timeline-year {
    width: 120px;
    background: var(--primary-red);
    color: white;
    padding: 10px;
    border-radius: 10px;
    text-align: center;
    font-weight: bold;
}

.timeline-content {
    width: calc(50% - 30px);
    background: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: var(--shadow-sm);
}

.contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;
}

.info-card {
    text-align: center;
    padding: 30px;
    margin-bottom: 20px;
    background: white;
    border-radius: 15px;
    box-shadow: var(--shadow-sm);
}

.info-card i {
    font-size: 40px;
    color: var(--primary-red);
    margin-bottom: 15px;
}

.form-group {
    margin-bottom: 20px;
}

.form-group input, .form-group textarea {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid var(--border-color);
    border-radius: 10px;
    font-size: 16px;
    transition: var(--transition);
}

.form-group input:focus, .form-group textarea:focus {
    outline: none;
    border-color: var(--primary-red);
}

@media (max-width: 768px) {
    .about-grid, .contact-grid, .timeline::before {
        grid-template-columns: 1fr;
        gap: 30px;
    }
    
    .timeline::before {
        left: 20px;
    }
    
    .timeline-item {
        flex-direction: column;
        margin-left: 40px;
    }
    
    .timeline-content {
        width: 100%;
        margin-top: 10px;
    }
    
    .bundles-grid, .promos-grid {
        grid-template-columns: 1fr;
    }
}
`;

// Add styles to document
const styleSheet = document.createElement("style");
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);