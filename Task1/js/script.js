/* 
   Task 1: Healthcare / Clinic Landing Page
   Course ID: WBINB10726 - iNeuBytes Web Development Internship
   JavaScript: script.js (UI Interactions, Navigation, Smooth Scroll)
*/

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const header = document.querySelector('.header');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const doctorBtns = document.querySelectorAll('.doctor-btn');
  const departmentSelect = document.getElementById('department');

  /* ==========================================================================
     1. Sticky Navigation & Header Shadow on Scroll
     ========================================================================== */
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);

  /* ==========================================================================
     2. Mobile Hamburger Menu Toggle
     ========================================================================== */
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isExpanded = navMenu.classList.contains('active');
      hamburger.setAttribute('aria-expanded', isExpanded);
      hamburger.querySelector('i').className = isExpanded ? 'fas fa-times' : 'fas fa-bars';
    });

    // Close mobile menu when a nav link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          hamburger.querySelector('i').className = 'fas fa-bars';
        }
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.querySelector('i').className = 'fas fa-bars';
      }
    });
  }

  /* ==========================================================================
     3. Active Navigation Link Highlighting on Scroll
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');

  const highlightNavOnScroll = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-menu a[href*="#${sectionId}"]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          navLink.classList.add('active');
        }
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll);

  /* ==========================================================================
     4. Smooth Scroll Handler for Internal Links
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ==========================================================================
     5. Doctor Quick Consultation Action (Pre-select Department in Form)
     ========================================================================== */
  doctorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const dept = btn.getAttribute('data-dept');
      
      if (departmentSelect && dept) {
        departmentSelect.value = dept;
        // Trigger change event for validation update
        departmentSelect.dispatchEvent(new Event('change'));
      }

      // Scroll smoothly to appointment section
      const appointmentSection = document.getElementById('appointment');
      if (appointmentSection) {
        const headerOffset = 80;
        const elementPosition = appointmentSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
