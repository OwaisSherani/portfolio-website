// Type definitions
interface HTMLElementDataset {
  active: boolean;
}

// DOM Elements
const hamburger = document.getElementById('hamburger') as HTMLElement | null;
const navMenu = document.getElementById('nav-menu') as HTMLElement | null;
const scrollDownBtn = document.getElementById('scroll-down-btn') as HTMLButtonElement | null;

// Initialize the portfolio
document.addEventListener('DOMContentLoaded', () => {
  // Set up navigation toggle
  setupNavigation();

  // Set up scroll behavior
  setupScrollBehavior();

  // Set up animations
  setupAnimations();

  // Initialize any visual elements
  initializeVisualElements();

  console.log('Portfolio loaded successfully!');
});

// Initialize visual elements
function initializeVisualElements(): void {
  // Add any special visual initialization here
  const aiArtItems = document.querySelectorAll('.ai-art-item');
  aiArtItems.forEach(item => {
    // Add subtle initial animation to AI art items
    (item as HTMLElement).style.opacity = '0';
    setTimeout(() => {
      (item as HTMLElement).style.transition = 'opacity 1s ease-in-out';
      (item as HTMLElement).style.opacity = '1';
    }, 300);
  });
}

// Setup navigation toggle for mobile
function setupNavigation(): void {
  if (!hamburger || !navMenu) {
    console.warn('Navigation elements not found');
    return;
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when clicking on a link
  const navLinks = navMenu.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// Setup smooth scrolling behavior
function setupScrollBehavior(): void {
  // Scroll down button functionality
  if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => {
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  }

  // Add scroll event listener for navbar effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar') as HTMLElement;
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.backgroundColor = 'rgba(10, 10, 18, 0.95)';
      } else {
        navbar.style.padding = '1rem 0';
        navbar.style.backgroundColor = 'rgba(10, 10, 18, 0.8)';
      }
    }
  });
}

// Setup animations for elements when they come into view
function setupAnimations(): void {
  // Intersection Observer for animations
  const observerOptions: IntersectionObserverInit = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');

        // Add staggered animation for skill cards
        if (entry.target.classList.contains('skill-grid')) {
          animateSkillCards(entry.target as HTMLElement);
        }
      }
    });
  }, observerOptions);

  // Observe elements that should animate in
  const animatedElements = document.querySelectorAll(
    '.about-content, .skill-grid, .ai-gallery, .footer'
  );

  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

// Animate skill cards with staggered delay
function animateSkillCards(skillGrid: HTMLElement): void {
  const skillCards = skillGrid.querySelectorAll('.skill-card');

  skillCards.forEach((card: Element, index: number) => {
    setTimeout(() => {
      (card as HTMLElement).classList.add('animate-in');
    }, index * 100); // Stagger each card by 100ms
  });
}

// Utility function to check if element is in viewport
function isInViewport(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Additional animation utilities
class AnimationUtils {
  // Fade in element
  static fadeIn(element: HTMLElement, duration: number = 500): void {
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    
    setTimeout(() => {
      element.style.opacity = '1';
    }, 10);
  }

  // Slide in from left
  static slideInFromLeft(element: HTMLElement, duration: number = 500): void {
    element.style.transform = 'translateX(-100px)';
    element.style.opacity = '0';
    element.style.transition = `all ${duration}ms ease-in-out`;
    
    setTimeout(() => {
      element.style.transform = 'translateX(0)';
      element.style.opacity = '1';
    }, 10);
  }

  // Slide in from right
  static slideInFromRight(element: HTMLElement, duration: number = 500): void {
    element.style.transform = 'translateX(100px)';
    element.style.opacity = '0';
    element.style.transition = `all ${duration}ms ease-in-out`;
    
    setTimeout(() => {
      element.style.transform = 'translateX(0)';
      element.style.opacity = '1';
    }, 10);
  }
}

// For browser compatibility
// Add any global functions here if needed