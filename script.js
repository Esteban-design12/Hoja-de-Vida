// Crear partículas flotantes en el fondo
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    document.body.appendChild(particlesContainer);

    // Crear 8 partículas
    for (let i = 1; i <= 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particlesContainer.appendChild(particle);
    }
}

// Inicializar partículas cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createParticles);
} else {
    createParticles();
}

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        // En un escenario real, aquí alternarías una clase para mostrar/ocultar el menú
        // Por simplicidad, esto es solo el listener
        alert("Aquí se desplegaría el menú en versión móvil.");
    });
}

// Smooth Scroll para los enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animación mejorada al hacer scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar secciones
document.querySelectorAll('.section').forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(40px)';
    observer.observe(section);
});

// Observar tarjetas con delay escalonado
document.querySelectorAll('.card, .card-clean, .timeline-item, .gallery-card-3d').forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
    el.setAttribute('data-index', index);
    observer.observe(el);
});

// Observar footer
const footer = document.querySelector('footer');
if (footer) {
    footer.style.opacity = '0';
    footer.style.transform = 'translateY(30px)';
    observer.observe(footer);
}

// Observar elementos del header
document.querySelectorAll('.section-header').forEach((header) => {
    header.style.opacity = '0';
    header.style.transform = 'translateY(20px)';
    observer.observe(header);
});

// Observar about-box
document.querySelectorAll('.about-box').forEach((box) => {
    box.style.opacity = '0';
    box.style.transform = 'translateY(30px)';
    observer.observe(box);
});

// Observar feature-highlight
document.querySelectorAll('.feature-highlight').forEach((highlight) => {
    highlight.style.opacity = '0';
    highlight.style.transform = 'translateY(20px)';
    observer.observe(highlight);
});

// Observar timeline items con delay
document.querySelectorAll('.timeline-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
    observer.observe(item);
});

// Observar info-cards
document.querySelectorAll('.info-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
    observer.observe(card);
});

// Observar project-images
document.querySelectorAll('.project-image').forEach((img, index) => {
    img.style.opacity = '0';
    img.style.transform = 'translateY(20px)';
    img.style.transition = `all 0.6s ease-out ${index * 0.15}s`;
    observer.observe(img);
});

// Image Modal on Click Functionality
(function() {
    // Wait for DOM to be ready
    function initModal() {
        // Create modal elements
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'image-modal-overlay';
        document.body.appendChild(modalOverlay);

        const modal = document.createElement('div');
        modal.className = 'image-modal';
        const modalImg = document.createElement('img');
        modal.appendChild(modalImg);
        
        // Add close button
        const closeBtn = document.createElement('button');
        closeBtn.className = 'modal-close-btn';
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.setAttribute('aria-label', 'Cerrar modal');
        modal.appendChild(closeBtn);
        
        document.body.appendChild(modal);

        // Function to show modal
        function showModal(imgSrc, imgAlt) {
            modalImg.src = imgSrc;
            modalImg.alt = imgAlt || '';
            modalOverlay.classList.add('active');
            modal.classList.add('active');
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        }

        // Function to hide modal
        function hideModal() {
            modalOverlay.classList.remove('active');
            modal.classList.remove('active');
            // Restore body scroll
            document.body.style.overflow = '';
        }

        // Use event delegation for better reliability
        document.addEventListener('click', function(e) {
            const target = e.target;
            
            // Check if clicked element is "Ver detalle" button in 3D gallery
            if (target.classList.contains('action') || target.closest('.action')) {
                const actionBtn = target.classList.contains('action') ? target : target.closest('.action');
                const card = actionBtn.closest('.gallery-card-3d');
                
                if (card) {
                    const img = card.querySelector('.img-container img');
                    if (img) {
                        e.preventDefault();
                        e.stopPropagation();
                        showModal(img.src, img.alt);
                        return;
                    }
                }
            }
            
            // Check if clicked element is an image inside gallery-img or img-container
            if (target.tagName === 'IMG') {
                const isGalleryImg = target.closest('.gallery-img') !== null;
                const isContainerImg = target.closest('.img-container') !== null;
                
                if (isGalleryImg || isContainerImg) {
                    e.preventDefault();
                    e.stopPropagation();
                    target.style.cursor = 'pointer';
                    showModal(target.src, target.alt);
                }
            }
        });

        // Set cursor pointer on all gallery images
        function setCursorOnImages() {
            document.querySelectorAll('.gallery-img img, .img-container img').forEach(img => {
                img.style.cursor = 'pointer';
            });
        }

        // Set cursor initially and after a short delay (in case images load later)
        setCursorOnImages();
        setTimeout(setCursorOnImages, 500);

        // Hide modal when clicking overlay
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                hideModal();
            }
        });

        // Hide modal when clicking close button
        closeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            hideModal();
        });

        // Hide modal on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                hideModal();
            }
        });

        // Prevent modal from closing when clicking on the image itself
        modalImg.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initModal);
    } else {
        initModal();
    }
})();