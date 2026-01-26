// Image URL handling
const imageInput = document.getElementById('imageInput');
const profileImage = document.getElementById('profileImage');
const placeholderText = document.getElementById('placeholderText');

// Load saved image from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    const defaultImageUrl = 'https://res.cloudinary.com/dwr6mvypn/image/upload/v1769424293/f1689d54-789c-4c8b-b15b-05c8f50605f4_oadzbf.png';
    const savedImageUrl = localStorage.getItem('rajeshProfileImage');
    
    // Load saved image if exists, otherwise load default image
    if (savedImageUrl) {
        loadImage(savedImageUrl);
    } else {
        loadImage(defaultImageUrl);
        localStorage.setItem('rajeshProfileImage', defaultImageUrl);
    }
});

// Handle image input
imageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const imageUrl = imageInput.value.trim();
        if (imageUrl) {
            loadImage(imageUrl);
            // Save to localStorage
            localStorage.setItem('rajeshProfileImage', imageUrl);
        }
    }
});

function loadImage(imageUrl) {
    // Validate if it's a valid image URL
    const img = new Image();
    img.onload = () => {
        profileImage.src = imageUrl;
        profileImage.style.display = 'block';
        placeholderText.style.display = 'none';
        imageInput.value = '';
    };
    img.onerror = () => {
        alert('Invalid image URL. Please check the link and try again.');
        imageInput.focus();
    };
    img.src = imageUrl;
}

// Smooth scrolling for navigation links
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

// Add animation on scroll for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill cards and project cards
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Mobile menu toggle (for future enhancement)
const mobileMenuButton = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Form validation helper (for future contact form)
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Active navigation highlighting
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollPosition >= sectionTop - 100 && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.classList.remove('active');
            });

            const activeLink = document.querySelector(`.nav-menu a[href="#${section.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
                activeLink.style.color = 'var(--primary-color)';
            }
        }
    });
});
