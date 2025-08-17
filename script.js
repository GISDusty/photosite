// Image list - all images from the images folder
const imageList = [
    'DJI_20250412162651_0129_D-Pano.jpg',
    'DJI_20250530175205_0002_D.jpg',
    'DJI_20250629063455_0007_D.jpg',
    'DJI_20250629064043_0012_D.jpg',
    'DJI_20250713203131_0038_D.jpg',
    'DSC_1179.jpg',
    'DSC_4039.jpg',
    'DSC_4097.jpg',
    'DSC_4245.jpg',
    'DSC_4255.jpg',
    'DSC_4906.jpg',
    'DSC_4910.jpg',
    'DSC_5007.jpg',
    'DSC_5754.jpg',
    'DSC_5805.jpg',
    'DSC_5907.jpg',
    'DSC_5960.jpg',
    'DSC_7412.jpg',
    'DSC_7452-Enhanced-NR.jpg',
    'DSC_7452.jpg',
    'DSC_8416.jpg',
    'DSC_8795.jpg',
    'DSC_8832.jpg',
    'DSC_9157-2.jpg',
    'DSC_9157.jpg',
    'DSC_9189.jpg',
    'PANO_0001-Pano_Strom.jpg'
];

// Global variables
let currentImageIndex = 0;
let galleryImages = [];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    
    // Initialize page-specific functionality
    if (document.getElementById('galleryGrid')) {
        initGallery();
    }
    
    if (document.getElementById('lightbox')) {
        initLightbox();
    }
    
    if (document.getElementById('contactForm')) {
        initContactForm();
    }
    
    // Initialize scroll animations for landing page
    if (document.getElementById('scrollTrack')) {
        initScrollAnimations();
    }
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Gallery functionality
function initGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    
    // Dynamically load all images
    imageList.forEach((imageName, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.dataset.index = index;
        
        const img = document.createElement('img');
        img.src = `images/${imageName}`;
        img.alt = `Landscape photo ${index + 1}`;
        img.loading = 'lazy';
        
        // Add click event to open lightbox
        galleryItem.addEventListener('click', function() {
            openLightbox(index);
        });
        
        galleryItem.appendChild(img);
        galleryGrid.appendChild(galleryItem);
    });
    
    galleryImages = imageList;
}

// Lightbox functionality
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    // Close lightbox events
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Navigation events
    lightboxPrev.addEventListener('click', function(e) {
        e.stopPropagation();
        navigateLightbox(-1);
    });
    
    lightboxNext.addEventListener('click', function(e) {
        e.stopPropagation();
        navigateLightbox(1);
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightbox.style.display === 'block') {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                navigateLightbox(-1);
            } else if (e.key === 'ArrowRight') {
                navigateLightbox(1);
            }
        }
    });
}

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    currentImageIndex = index;
    lightboxImage.src = `images/${imageList[index]}`;
    lightboxImage.alt = `Landscape photo ${index + 1}`;
    lightbox.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
}

function navigateLightbox(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = imageList.length - 1;
    } else if (currentImageIndex >= imageList.length) {
        currentImageIndex = 0;
    }
    
    const lightboxImage = document.getElementById('lightboxImage');
    lightboxImage.src = `images/${imageList[currentImageIndex]}`;
    lightboxImage.alt = `Landscape photo ${currentImageIndex + 1}`;
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Basic validation
        if (name && email && message) {
            // Since this is a static site, we'll just show a success message
            // In a real application, you would send this data to a server
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';
            
            // Log the form data (for demonstration purposes)
            console.log('Form submitted:', { name, email, message });
            
            // Reset form after a delay
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                formSuccess.style.display = 'none';
            }, 5000);
        }
    });
}

// Scroll animations for landing page
function initScrollAnimations() {
    const scrollTrack = document.getElementById('scrollTrack');
    
    // Duplicate images for seamless scroll on desktop
    if (window.innerWidth > 768) {
        const originalImages = scrollTrack.innerHTML;
        scrollTrack.innerHTML = originalImages + originalImages;
    }
    
    // Handle resize to switch between horizontal and vertical scroll
    window.addEventListener('resize', function() {
        location.reload(); // Simple solution to handle layout changes
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Lazy loading optimization
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);