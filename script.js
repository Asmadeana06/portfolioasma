// Mobile menu toggle and all other functionality
document.addEventListener('DOMContentLoaded', function() {
    // ======================
    // 1. MOBILE MENU TOGGLE
    // ======================
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Change icon
            const icon = this.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close menu when clicking on a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
    
    // ======================
    // 2. SMOOTH SCROLLING
    // ======================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ======================
    // 3. ANIMATE SKILL BARS
    // ======================
    const observerOptions = {
        threshold: 0.3
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBars = entry.target.querySelectorAll('.level-bar');
                skillBars.forEach(bar => {
                    // Reset and animate
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                        bar.style.transition = 'width 1.5s ease';
                    }, 100);
                });
            }
        });
    }, observerOptions);
    
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
    
    // ======================
    // 4. PDF VIEWER FUNCTIONALITY
    // ======================
    const pdfModal = document.getElementById('pdfModal');
    const pdfViewer = document.getElementById('pdfViewer');
    const pdfModalTitle = document.getElementById('pdfModalTitle');
    const pdfDownload = document.getElementById('pdfDownload');
    const pdfLoading = document.querySelector('.pdf-loading');
    
    // Open PDF Modal
    document.querySelectorAll('.btn-pdf-view').forEach(button => {
        button.addEventListener('click', function() {
            const pdfUrl = this.getAttribute('data-pdf');
            const pdfTitle = this.getAttribute('data-title');
            
            // Show modal
            pdfModal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
            
            // Set title and loading state
            pdfModalTitle.textContent = pdfTitle;
            pdfViewer.src = pdfUrl + '#view=FitH';
            pdfViewer.classList.remove('loaded');
            pdfLoading.style.display = 'flex';
            
            // Set download link
            pdfDownload.href = pdfUrl;
            pdfDownload.download = pdfUrl.split('/').pop();
            
            // When PDF is loaded
            pdfViewer.onload = function() {
                pdfLoading.style.display = 'none';
                pdfViewer.classList.add('loaded');
            };
            
            // Error handling
            pdfViewer.onerror = function() {
                pdfLoading.innerHTML = '<i class="fas fa-exclamation-triangle"></i><span>Failed to load PDF</span>';
            };
        });
    });
    
    // Close PDF Modal function
    const closeModal = function() {
        pdfModal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Restore scrolling
        pdfViewer.src = '';
        pdfViewer.classList.remove('loaded');
    };
    
    // Close modal buttons
    document.querySelector('.pdf-modal-close')?.addEventListener('click', closeModal);
    document.querySelector('.pdf-close-btn')?.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    pdfModal?.addEventListener('click', function(e) {
        if (e.target === pdfModal) {
            closeModal();
        }
    });
    
    // Print PDF
    document.querySelector('.pdf-print')?.addEventListener('click', function() {
        if (pdfViewer.contentWindow) {
            pdfViewer.contentWindow.print();
        }
    });
    
    // ======================
    // 5. GALLERY HOVER EFFECTS
    // ======================
    const galleryImages = document.querySelectorAll('.project-screenshot');
    galleryImages.forEach(img => {
        const parent = img.parentElement;
        if (parent) {
            parent.addEventListener('mouseenter', function() {
                this.querySelector('.project-screenshot').style.transform = 'scale(1.05)';
                const label = this.querySelector('.screenshot-label');
                if (label) {
                    label.style.backgroundColor = 'rgba(41, 128, 185, 0.95)';
                }
            });
            
            parent.addEventListener('mouseleave', function() {
                this.querySelector('.project-screenshot').style.transform = 'scale(1)';
                const label = this.querySelector('.screenshot-label');
                if (label) {
                    label.style.backgroundColor = 'rgba(52, 152, 219, 0.95)';
                }
            });
        }
    });
    
    // ======================
    // 6. SCROLL ANIMATIONS
    // ======================
    
    // Animate transcript cards on scroll
    const transcriptObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    const transcriptCards = document.querySelectorAll('.transcript-card, .certificate-card');
    transcriptCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        transcriptObserver.observe(card);
    });
    
    // Animate gallery items
    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        galleryObserver.observe(item);
    });
    
    // ======================
    // 7. NAVBAR ON SCROLL
    // ======================
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            } else {
                navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
                navbar.style.background = 'white';
            }
        }
    });
    
    // ======================
    // 8. ANIMATE GRADE ITEMS
    // ======================
    const gradeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const gradeItems = entry.target.querySelectorAll('.grade-item');
                gradeItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                    }, index * 50);
                });
            }
        });
    }, { threshold: 0.2 });
    
    const semesterGrades = document.querySelectorAll('.semester-grades');
    semesterGrades.forEach(grades => {
        const gradeItems = grades.querySelectorAll('.grade-item');
        gradeItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        });
        gradeObserver.observe(grades);
    });
    
    // ======================
    // 9. ESCAPE KEY TO CLOSE MODAL
    // ======================
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && pdfModal && pdfModal.classList.contains('show')) {
            closeModal();
        }
    });
    
    // ======================
    // 10. BACK TO TOP BUTTON (Optional Enhancement)
    // ======================
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTopButton.className = 'back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        z-index: 999;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(backToTopButton);
    
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'flex';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
    
    // ======================
    // 11. ACTIVE NAV LINK ON SCROLL
    // ======================
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active-link');
            } else {
                navLink?.classList.remove('active-link');
            }
        });
    });
});