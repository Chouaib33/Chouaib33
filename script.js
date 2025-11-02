let currentSlide = 1;
const totalSlides = 7;

// Initialize presentation
document.addEventListener('DOMContentLoaded', function() {
    createDots();
    updateSlideCounter();
    updateNavButtons();
});

// Create indicator dots
function createDots() {
    const indicator = document.getElementById('slideIndicator');
    for (let i = 1; i <= totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        if (i === 1) dot.classList.add('active');
        dot.onclick = () => goToSlide(i);
        indicator.appendChild(dot);
    }
}

// Change slide
function changeSlide(direction) {
    const newSlide = currentSlide + direction;
    if (newSlide >= 1 && newSlide <= totalSlides) {
        goToSlide(newSlide);
    }
}

// Go to specific slide
function goToSlide(slideNumber) {
    if (slideNumber < 1 || slideNumber > totalSlides) return;

    // Remove active class from current slide
    const currentSlideElement = document.getElementById(`slide${currentSlide}`);
    currentSlideElement.classList.remove('active');
    
    // Add prev class for animation
    if (slideNumber < currentSlide) {
        currentSlideElement.classList.add('prev');
    }

    // Update current slide
    currentSlide = slideNumber;

    // Add active class to new slide
    const newSlideElement = document.getElementById(`slide${currentSlide}`);
    newSlideElement.classList.remove('prev');
    newSlideElement.classList.add('active');

    // Update dots
    updateDots();
    
    // Update counter
    updateSlideCounter();
    
    // Update navigation buttons
    updateNavButtons();
}

// Update indicator dots
function updateDots() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index + 1 === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Update slide counter
function updateSlideCounter() {
    const counter = document.getElementById('slideCounter');
    counter.textContent = `${currentSlide} / ${totalSlides}`;
}

// Update navigation buttons
function updateNavButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.style.opacity = currentSlide === 1 ? '0.5' : '1';
    prevBtn.style.cursor = currentSlide === 1 ? 'not-allowed' : 'pointer';
    
    nextBtn.style.opacity = currentSlide === totalSlides ? '0.5' : '1';
    nextBtn.style.cursor = currentSlide === totalSlides ? 'not-allowed' : 'pointer';
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        changeSlide(1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        changeSlide(-1);
    } else if (event.key === 'Home') {
        goToSlide(1);
    } else if (event.key === 'End') {
        goToSlide(totalSlides);
    }
});

// Touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swipe left (next slide in RTL)
        changeSlide(-1);
    }
    if (touchEndX > touchStartX + 50) {
        // Swipe right (previous slide in RTL)
        changeSlide(1);
    }
}
