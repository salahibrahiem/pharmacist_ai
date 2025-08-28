// Book Database
const booksDatabase = {
    'goodman-gilman': {
        title: "Goodman & Gilman's The Pharmacological Basis of Therapeutics",
        author: "Laurence Brunton, Björn Knollmann, Randa Hilal-Dandan",
        edition: "14th Edition",
        publisher: "McGraw-Hill Education",
        year: "2023",
        pages: "1440",
        language: "English",
        rating: "4.8/5",
        icon: "fas fa-book-medical",
        description: "Goodman & Gilman's The Pharmacological Basis of Therapeutics, Fourteenth Edition is widely accepted as the world's most accurate and authoritative source of pharmacology information. This comprehensive guide provides the scientific basis for drug therapy and the application of pharmacokinetics to rational prescribing. The fourteenth edition has been completely updated to include the most recent developments in pharmacology, including new drugs, drug targets, and therapeutic approaches.",
        contents: [
            { chapter: 1, title: "Pharmacokinetics: The Dynamics of Drug Absorption, Distribution, and Elimination" },
            { chapter: 2, title: "Pharmacodynamics: Molecular Mechanisms of Drug Action" },
            { chapter: 3, title: "The Science of Drug Therapy" },
            { chapter: 4, title: "Principles of Toxicology" },
            { chapter: 5, title: "Membrane Transporters and Drug Response" },
            { chapter: 6, title: "Drug Metabolism" },
            { chapter: 7, title: "Pharmacogenetics" },
            { chapter: 8, title: "Neurotransmission and the Central Nervous System" },
            { chapter: 9, title: "Muscarinic Receptor Agonists and Antagonists" },
            { chapter: 10, title: "Anticholinesterase Agents" }
        ],
        preview: {
            title: "Chapter 1: Pharmacokinetics",
            content: "Pharmacokinetics is the study of drug absorption, distribution, metabolism, and excretion (ADME). Understanding these processes is fundamental to rational drug therapy. The goal of pharmacokinetics is to describe quantitatively the time course of drug concentrations in different parts of the body.\n\nDrug absorption involves the movement of drug from the site of administration into the systemic circulation. The rate and extent of absorption depend on the drug's physicochemical properties and the route of administration..."
        }
    },
    'clinical-pharmacy': {
        title: "Clinical Pharmacy and Therapeutics",
        author: "Roger Walker, Cate Whittlesea",
        edition: "6th Edition",
        publisher: "Elsevier",
        year: "2022",
        pages: "896",
        language: "English",
        rating: "4.6/5",
        icon: "fas fa-stethoscope",
        description: "Clinical Pharmacy and Therapeutics is an essential guide for pharmacy students and practicing pharmacists. This comprehensive textbook covers the fundamental principles of clinical pharmacy practice, including patient assessment, drug therapy optimization, and pharmaceutical care. The sixth edition features updated content on evidence-based medicine, pharmacoeconomics, and emerging therapeutic areas.",
        contents: [
            { chapter: 1, title: "Introduction to Clinical Pharmacy" },
            { chapter: 2, title: "Patient Assessment and Consultation" },
            { chapter: 3, title: "Drug Therapy Monitoring" },
            { chapter: 4, title: "Adverse Drug Reactions" },
            { chapter: 5, title: "Drug Interactions" },
            { chapter: 6, title: "Pharmacoeconomics" },
            { chapter: 7, title: "Evidence-Based Medicine" },
            { chapter: 8, title: "Cardiovascular Disorders" },
            { chapter: 9, title: "Respiratory Disorders" },
            { chapter: 10, title: "Infectious Diseases" }
        ],
        preview: {
            title: "Chapter 1: Introduction to Clinical Pharmacy",
            content: "Clinical pharmacy is a health science discipline in which pharmacists provide patient care that optimizes medication therapy and promotes health, wellness, and disease prevention. Clinical pharmacists work directly with physicians, other health professionals, and patients to ensure optimal drug therapy outcomes.\n\nThe scope of clinical pharmacy practice includes medication therapy management, patient education, drug information services, and participation in multidisciplinary healthcare teams..."
        }
    },
    'rang-dale': {
        title: "Rang & Dale's Pharmacology",
        author: "Humphrey P. Rang, Maureen M. Dale",
        edition: "9th Edition",
        publisher: "Elsevier",
        year: "2023",
        pages: "792",
        language: "English",
        rating: "4.7/5",
        icon: "fas fa-microscope",
        description: "Rang & Dale's Pharmacology provides comprehensive coverage of the fundamental principles of pharmacology. This internationally renowned textbook offers an accessible introduction to the subject, covering drug action at the molecular, cellular, and systems levels. The ninth edition includes the latest developments in drug discovery, personalized medicine, and therapeutic applications.",
        contents: [
            { chapter: 1, title: "What is Pharmacology?" },
            { chapter: 2, title: "How Drugs Act: General Principles" },
            { chapter: 3, title: "How Drugs Act: Molecular Aspects" },
            { chapter: 4, title: "How Drugs Act: Cellular Aspects" },
            { chapter: 5, title: "Cell Proliferation, Apoptosis, and Repair" },
            { chapter: 6, title: "Method and Measurement in Pharmacology" },
            { chapter: 7, title: "Drug Absorption and Distribution" },
            { chapter: 8, title: "Drug Metabolism and Elimination" },
            { chapter: 9, title: "Pharmacokinetics" },
            { chapter: 10, title: "Individual Variation and Drug Interaction" }
        ],
        preview: {
            title: "Chapter 1: What is Pharmacology?",
            content: "Pharmacology is the science of drugs and their effects on living systems. It encompasses the study of how drugs interact with biological targets to produce therapeutic effects, as well as their adverse effects and mechanisms of action.\n\nThe term 'drug' in its broadest sense refers to any chemical substance that affects living processes. In medicine, drugs are used to prevent, diagnose, or treat disease, or to modify physiological functions..."
        }
    },
    'clinical-handbook': {
        title: "Handbook of Clinical Pharmacy",
        author: "Various Authors",
        edition: "2nd Edition",
        publisher: "Pharmaceutical Press",
        year: "2022",
        pages: "624",
        language: "English",
        rating: "4.5/5",
        icon: "fas fa-pills",
        description: "The Handbook of Clinical Pharmacy is a practical guide for pharmacists working in clinical settings. This comprehensive resource covers essential topics in clinical pharmacy practice, including patient counseling, medication management, and therapeutic decision-making. The handbook provides evidence-based guidance for optimizing patient care and medication outcomes.",
        contents: [
            { chapter: 1, title: "Fundamentals of Clinical Pharmacy" },
            { chapter: 2, title: "Patient Communication and Counseling" },
            { chapter: 3, title: "Medication History Taking" },
            { chapter: 4, title: "Clinical Assessment Skills" },
            { chapter: 5, title: "Therapeutic Drug Monitoring" },
            { chapter: 6, title: "Medication Safety" },
            { chapter: 7, title: "Clinical Governance" },
            { chapter: 8, title: "Prescribing and Medicines Management" },
            { chapter: 9, title: "Pharmaceutical Care Planning" },
            { chapter: 10, title: "Quality Improvement in Pharmacy" }
        ],
        preview: {
            title: "Chapter 1: Fundamentals of Clinical Pharmacy",
            content: "Clinical pharmacy practice has evolved significantly over the past few decades, with pharmacists taking on expanded roles in patient care. The modern clinical pharmacist is an integral member of the healthcare team, contributing expertise in medication management and therapeutic optimization.\n\nThis chapter introduces the core concepts and principles that underpin clinical pharmacy practice, including pharmaceutical care, medication therapy management, and patient-centered care approaches..."
        }
    },
    'research-methods': {
        title: "Pharmaceutical Research Methods",
        author: "Various Research Authors",
        edition: "1st Edition",
        publisher: "Academic Press",
        year: "2023",
        pages: "512",
        language: "English",
        rating: "4.4/5",
        icon: "fas fa-flask",
        description: "Pharmaceutical Research Methods provides comprehensive coverage of research methodologies used in pharmaceutical sciences. This textbook covers experimental design, data analysis, regulatory requirements, and emerging research technologies. It serves as an essential resource for researchers, graduate students, and professionals in pharmaceutical development.",
        contents: [
            { chapter: 1, title: "Introduction to Pharmaceutical Research" },
            { chapter: 2, title: "Research Design and Methodology" },
            { chapter: 3, title: "Preclinical Research Methods" },
            { chapter: 4, title: "Clinical Trial Design" },
            { chapter: 5, title: "Biostatistics and Data Analysis" },
            { chapter: 6, title: "Regulatory Science" },
            { chapter: 7, title: "Drug Discovery Technologies" },
            { chapter: 8, title: "Pharmacokinetic Studies" },
            { chapter: 9, title: "Safety Assessment" },
            { chapter: 10, title: "Research Ethics and Good Practice" }
        ],
        preview: {
            title: "Chapter 1: Introduction to Pharmaceutical Research",
            content: "Pharmaceutical research is a multidisciplinary field that encompasses the discovery, development, and evaluation of new medicines. The research process involves multiple stages, from initial target identification through clinical development to regulatory approval.\n\nThis comprehensive approach requires integration of knowledge from chemistry, biology, pharmacology, toxicology, and clinical medicine. Understanding research methodologies is crucial for developing safe and effective therapeutics..."
        }
    },
    'molecular-pharmacology': {
        title: "Molecular Pharmacology",
        author: "Terry Kenakin",
        edition: "4th Edition",
        publisher: "CRC Press",
        year: "2023",
        pages: "448",
        language: "English",
        rating: "4.6/5",
        icon: "fas fa-dna",
        description: "Molecular Pharmacology provides an in-depth exploration of drug action at the molecular level. This advanced textbook covers receptor theory, signal transduction, and molecular mechanisms of drug action. The fourth edition includes updated content on computational pharmacology, systems biology, and precision medicine approaches.",
        contents: [
            { chapter: 1, title: "Molecular Basis of Drug Action" },
            { chapter: 2, title: "Receptor Theory and Drug-Receptor Interactions" },
            { chapter: 3, title: "Signal Transduction Mechanisms" },
            { chapter: 4, title: "Enzyme Kinetics and Drug Action" },
            { chapter: 5, title: "Ion Channels and Transporters" },
            { chapter: 6, title: "G-Protein Coupled Receptors" },
            { chapter: 7, title: "Nuclear Receptors" },
            { chapter: 8, title: "Allosteric Modulation" },
            { chapter: 9, title: "Systems Pharmacology" },
            { chapter: 10, title: "Computational Approaches" }
        ],
        preview: {
            title: "Chapter 1: Molecular Basis of Drug Action",
            content: "Understanding drug action at the molecular level is fundamental to modern pharmacology. Drugs exert their effects by interacting with specific molecular targets, typically proteins such as receptors, enzymes, ion channels, or transporters.\n\nThe molecular theory of drug action provides a framework for understanding how chemical structure relates to biological activity. This relationship forms the basis for rational drug design and development of more effective and selective therapeutics..."
        }
    }
};

// DOM Content Loaded Event Listener
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initSearch();
    initFilters();
    initScrollAnimations();
    initContactForm();
    initSmoothScrolling();
    initBookModals();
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

// Book Modal Functionality
function initBookModals() {
    const modal = document.getElementById('bookModal');
    const closeBtn = document.querySelector('.close');
    const viewDetailsButtons = document.querySelectorAll('.view-details-btn');

    // Add click handlers to all View Details buttons
    viewDetailsButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const bookId = this.getAttribute('data-book');
            showBookDetails(bookId);
        });
    });

    // Close modal when clicking the X
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Download button handlers
    setupDownloadHandlers();
}

function showBookDetails(bookId) {
    const book = booksDatabase[bookId];
    if (!book) {
        console.error('Book not found:', bookId);
        return;
    }

    const modal = document.getElementById('bookModal');
    
    // Populate modal content
    document.getElementById('modalBookTitle').textContent = book.title;
    document.getElementById('modalBookAuthor').textContent = book.author;
    document.getElementById('modalBookEdition').textContent = book.edition;
    document.getElementById('modalBookPublisher').textContent = book.publisher;
    document.getElementById('modalBookYear').textContent = book.year;
    document.getElementById('modalBookPages').textContent = book.pages;
    document.getElementById('modalBookLanguage').textContent = book.language;
    document.getElementById('modalBookRating').textContent = book.rating;
    document.getElementById('modalBookDescription').textContent = book.description;
    
    // Update book icon
    const iconElement = document.getElementById('modalBookIcon');
    iconElement.className = book.icon;
    
    // Populate table of contents
    const contentsContainer = document.getElementById('modalBookContents');
    contentsContainer.innerHTML = '';
    
    const contentsList = document.createElement('ul');
    contentsList.className = 'contents-list';
    
    book.contents.forEach(item => {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${item.title}</span>
            <span class="chapter-number">Ch. ${item.chapter}</span>
        `;
        contentsList.appendChild(listItem);
    });
    
    contentsContainer.appendChild(contentsList);
    
    // Populate preview
    const previewContainer = document.getElementById('modalBookPreview');
    previewContainer.innerHTML = `
        <div class="preview-content">
            <h5>${book.preview.title}</h5>
            <p>${book.preview.content}</p>
        </div>
    `;
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Store current book ID for download handlers
    modal.setAttribute('data-current-book', bookId);
}

function setupDownloadHandlers() {
    const downloadPDF = document.getElementById('downloadPDF');
    const downloadEPUB = document.getElementById('downloadEPUB');
    const readOnline = document.getElementById('readOnline');
    
    downloadPDF.addEventListener('click', function() {
        const modal = document.getElementById('bookModal');
        const bookId = modal.getAttribute('data-current-book');
        const book = booksDatabase[bookId];
        
        if (book) {
            // Create a downloadable PDF (simulated)
            downloadBook(book, 'pdf');
        }
    });
    
    downloadEPUB.addEventListener('click', function() {
        const modal = document.getElementById('bookModal');
        const bookId = modal.getAttribute('data-current-book');
        const book = booksDatabase[bookId];
        
        if (book) {
            // Create a downloadable EPUB (simulated)
            downloadBook(book, 'epub');
        }
    });
    
    readOnline.addEventListener('click', function() {
        const modal = document.getElementById('bookModal');
        const bookId = modal.getAttribute('data-current-book');
        const book = booksDatabase[bookId];
        
        if (book) {
            // Open online reader (simulated)
            openOnlineReader(book);
        }
    });
}

function downloadBook(book, format) {
    // Create a text file with book content
    const content = generateBookContent(book, format);
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `${book.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification(`${book.title} downloaded as ${format.toUpperCase()}!`, 'success');
}

function generateBookContent(book, format) {
    let content = '';
    
    if (format === 'pdf') {
        content = `
${book.title}
${book.author}
${book.edition} - ${book.publisher} (${book.year})

ABOUT THIS BOOK
${book.description}

TABLE OF CONTENTS
${book.contents.map(item => `Chapter ${item.chapter}: ${item.title}`).join('\n')}

PREVIEW CHAPTER
${book.preview.title}
${book.preview.content}

---
This is a sample download from PharmResource Hub.
For the complete book, please visit the official publisher or authorized retailers.
        `;
    } else if (format === 'epub') {
        content = `
<?xml version="1.0" encoding="UTF-8"?>
<book>
    <title>${book.title}</title>
    <author>${book.author}</author>
    <edition>${book.edition}</edition>
    <publisher>${book.publisher}</publisher>
    <year>${book.year}</year>
    
    <description>
        ${book.description}
    </description>
    
    <contents>
        ${book.contents.map(item => `<chapter number="${item.chapter}">${item.title}</chapter>`).join('\n        ')}
    </contents>
    
    <preview>
        <title>${book.preview.title}</title>
        <content>${book.preview.content}</content>
    </preview>
</book>
        `;
    }
    
    return content.trim();
}

function openOnlineReader(book) {
    // Create a new window/tab with book reader
    const readerWindow = window.open('', '_blank', 'width=1000,height=700');
    
    const readerHTML = `
<!DOCTYPE html>
<html>
<head>
    <title>${book.title} - Online Reader</title>
    <meta charset="UTF-8">
    <style>
        body {
            font-family: 'Georgia', serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 2rem;
            background: #f9f9f9;
        }
        .book-header {
            text-align: center;
            border-bottom: 2px solid #2563eb;
            padding-bottom: 2rem;
            margin-bottom: 2rem;
        }
        .book-title {
            font-size: 2rem;
            color: #2563eb;
            margin-bottom: 0.5rem;
        }
        .book-meta {
            color: #6b7280;
            font-style: italic;
        }
        .chapter {
            background: white;
            padding: 2rem;
            margin-bottom: 2rem;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .chapter h3 {
            color: #2563eb;
            border-bottom: 1px solid #e1e5e9;
            padding-bottom: 0.5rem;
            margin-bottom: 1rem;
        }
        .notice {
            background: #fef2f2;
            border: 2px solid #fecaca;
            border-radius: 8px;
            padding: 1rem;
            margin: 2rem 0;
            text-align: center;
            color: #7f1d1d;
        }
    </style>
</head>
<body>
    <div class="book-header">
        <h1 class="book-title">${book.title}</h1>
        <p class="book-meta">by ${book.author} | ${book.edition} | ${book.publisher} (${book.year})</p>
    </div>
    
    <div class="chapter">
        <h3>About This Book</h3>
        <p>${book.description}</p>
    </div>
    
    <div class="chapter">
        <h3>${book.preview.title}</h3>
        <p>${book.preview.content}</p>
    </div>
    
    <div class="notice">
        <strong>Sample Content Only</strong><br>
        This is a preview from PharmResource Hub. For the complete book, please visit the official publisher.
    </div>
</body>
</html>
    `;
    
    readerWindow.document.write(readerHTML);
    readerWindow.document.close();
    
    showNotification(`${book.title} opened in online reader!`, 'success');
}

// Call lazy loading initialization
initLazyLoading();