// DOM Content Loaded Event Listener
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initSearch();
    initFilters();
    initScrollAnimations();
    initContactForm();
    initSmoothScrolling();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Active navigation highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    });
}

// Search functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    const bookCards = document.querySelectorAll('.book-card');
    const websiteCards = document.querySelectorAll('.website-card');

    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const allCards = [...bookCards, ...websiteCards];

        allCards.forEach(card => {
            const title = card.querySelector('.book-title, .website-title').textContent.toLowerCase();
            const description = card.querySelector('.book-description, .website-description').textContent.toLowerCase();
            const tags = Array.from(card.querySelectorAll('.tag')).map(tag => tag.textContent.toLowerCase());
            const author = card.querySelector('.book-author')?.textContent.toLowerCase() || '';

            const matchesSearch = searchTerm === '' || 
                title.includes(searchTerm) || 
                description.includes(searchTerm) || 
                author.includes(searchTerm) ||
                tags.some(tag => tag.includes(searchTerm));

            if (matchesSearch) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
                card.classList.remove('fade-in');
            }
        });

        // Show no results message if needed
        showNoResultsMessage(allCards);
    }

    searchInput.addEventListener('input', debounce(performSearch, 300));
    searchBtn.addEventListener('click', performSearch);

    // Enter key search
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Filter functionality
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const bookCards = document.querySelectorAll('.book-card');
    const websiteCards = document.querySelectorAll('.website-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active filter button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');
            const allCards = [...bookCards, ...websiteCards];

            allCards.forEach(card => {
                const categories = card.getAttribute('data-category') || '';
                const cardType = card.classList.contains('book-card') ? 'books' : 'websites';

                let shouldShow = false;

                if (filter === 'all') {
                    shouldShow = true;
                } else if (filter === 'books' && cardType === 'books') {
                    shouldShow = true;
                } else if (filter === 'websites' && cardType === 'websites') {
                    shouldShow = true;
                } else if (categories.includes(filter)) {
                    shouldShow = true;
                }

                if (shouldShow) {
                    card.style.display = 'block';
                    card.classList.add('fade-in');
                } else {
                    card.style.display = 'none';
                    card.classList.remove('fade-in');
                }
            });

            // Show no results message if needed
            showNoResultsMessage(allCards);
        });
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const elementsToObserve = document.querySelectorAll('.book-card, .website-card, .section-title, .hero-content');
    elementsToObserve.forEach(el => observer.observe(el));
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;

            // Basic validation
            if (!name.trim() || !email.trim() || !message.trim()) {
                showNotification('Please fill in all fields.', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate form submission
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            
            // Reset form
            this.reset();
        });
    }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;

    // Add animation keyframes if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.2rem;
                cursor: pointer;
                margin-left: auto;
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => notification.remove());

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function showNoResultsMessage(cards) {
    const visibleCards = Array.from(cards).filter(card => card.style.display !== 'none');
    
    // Remove existing no results message
    const existingMessage = document.querySelector('.no-results-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    if (visibleCards.length === 0) {
        const message = document.createElement('div');
        message.className = 'no-results-message';
        message.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #6b7280;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <h3 style="margin-bottom: 0.5rem;">No results found</h3>
                <p>Try adjusting your search terms or filters</p>
            </div>
        `;

        // Insert after the last grid
        const booksGrid = document.getElementById('booksGrid');
        const websitesGrid = document.getElementById('websitesGrid');
        
        if (booksGrid && websitesGrid) {
            websitesGrid.parentNode.insertBefore(message, websitesGrid.nextSibling);
        }
    }
}

// Add to favorites functionality (localStorage)
function toggleFavorite(element, type, title) {
    const favorites = JSON.parse(localStorage.getItem('pharmFavorites') || '[]');
    const item = { type, title, timestamp: Date.now() };
    
    const existingIndex = favorites.findIndex(fav => fav.title === title && fav.type === type);
    
    if (existingIndex > -1) {
        favorites.splice(existingIndex, 1);
        element.innerHTML = '<i class="far fa-heart"></i> Add to List';
        element.classList.remove('favorited');
        showNotification('Removed from favorites', 'success');
    } else {
        favorites.push(item);
        element.innerHTML = '<i class="fas fa-heart"></i> Added';
        element.classList.add('favorited');
        showNotification('Added to favorites', 'success');
    }
    
    localStorage.setItem('pharmFavorites', JSON.stringify(favorites));
}

// Initialize favorites on page load
function initFavorites() {
    const favorites = JSON.parse(localStorage.getItem('pharmFavorites') || '[]');
    const favoriteButtons = document.querySelectorAll('.btn-outline');
    
    favoriteButtons.forEach(btn => {
        const card = btn.closest('.book-card, .website-card');
        const title = card.querySelector('.book-title, .website-title').textContent;
        const type = card.classList.contains('book-card') ? 'book' : 'website';
        
        const isFavorited = favorites.some(fav => fav.title === title && fav.type === type);
        
        if (isFavorited) {
            btn.innerHTML = '<i class="fas fa-heart"></i> Added';
            btn.classList.add('favorited');
        }
        
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            toggleFavorite(this, type, title);
        });
    });
}

// Initialize favorites when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initFavorites();
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
    
    // Ctrl/Cmd + K to focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('searchInput');
        searchInput.focus();
        searchInput.select();
    }
});

// Add loading states for external links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[target="_blank"]') || e.target.closest('a[target="_blank"]')) {
        const link = e.target.matches('a') ? e.target : e.target.closest('a');
        const originalText = link.innerHTML;
        
        link.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening...';
        link.style.pointerEvents = 'none';
        
        setTimeout(() => {
            link.innerHTML = originalText;
            link.style.pointerEvents = 'auto';
        }, 2000);
    }
});

// Performance optimization: Lazy load images if any are added later
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Call lazy loading initialization
initLazyLoading();