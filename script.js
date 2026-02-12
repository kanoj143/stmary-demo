// ===== script.js – external JavaScript file =====
// Handle mobile navbar toggle, interactive stats, dynamic year, active link

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ---------- 1. NAVBAR TOGGLE (HAMBURGER) ----------
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      // aria-expanded optional 
      const expanded = navMenu.classList.contains('active');
      hamburger.setAttribute('aria-expanded', expanded);
    });

    // close navbar when clicking outside (optional, better ux)
    document.addEventListener('click', function(event) {
      if (!navMenu.contains(event.target) && !hamburger.contains(event.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    // close menu when any nav-link is clicked (smooth)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- 2. INTERACTIVE STATISTICS (dynamic numbers) ----------
  // actual college data – can be fetched but we simulate
  const collegeStats = {
    students: 8450,
    faculty: 620,
    programs: 148,
    alumni: 42   // in thousands
  };

  const studentEl = document.getElementById('studentCount');
  const facultyEl = document.getElementById('facultyCount');
  const programEl = document.getElementById('programCount');
  const alumniEl = document.getElementById('alumniCount');
  const statsNote = document.getElementById('statsNote');
  const refreshBtn = document.getElementById('refreshStatsBtn');

  // function to update stats with optional animation / just set values
  function updateStats(animated = true) {
    if (!studentEl || !facultyEl || !programEl || !alumniEl) return;

    if (animated) {
      // smooth count-up effect (simple)
      animateNumber(studentEl, 0, collegeStats.students, 1200);
      animateNumber(facultyEl, 0, collegeStats.faculty, 1200);
      animateNumber(programEl, 0, collegeStats.programs, 1200);
      animateNumber(alumniEl, 0, collegeStats.alumni, 1200);
    } else {
      studentEl.textContent = collegeStats.students.toLocaleString();
      facultyEl.textContent = collegeStats.faculty;
      programEl.textContent = collegeStats.programs;
      alumniEl.textContent = collegeStats.alumni;
    }

    if (statsNote) {
      statsNote.innerHTML = `<i class="fas fa-check-circle"></i> Updated: Aurora College ${new Date().getFullYear()} data`;
    }
  }

  // simple number animation 
  function animateNumber(el, start, end, duration) {
    if (!el) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = Math.floor(progress * (end - start) + start);
      el.textContent = current.toLocaleString();
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = end.toLocaleString(); // ensure final value
      }
    };
    window.requestAnimationFrame(step);
  }

  // load stats on page load with animation
  updateStats(true);

  // refresh button click -> reload stats (maybe slight change? keep same but animation again)
  if (refreshBtn) {
    refreshBtn.addEventListener('click', function() {
      // subtle: we can randomize a little to show interactivity, but keep realistic.
      // small variation to show it's not static (still within plausible range)
      collegeStats.students = Math.floor(Math.random() * 300 + 8350);  // 8350-8650
      collegeStats.faculty = Math.floor(Math.random() * 20 + 610);    // 610-630
      collegeStats.programs = Math.floor(Math.random() * 6 + 145);    // 145-151
      collegeStats.alumni = Math.floor(Math.random() * 3 + 41);       // 41-44
      updateStats(true);
    });
  }

  // ---------- 3. SET ACTIVE NAV LINK BASED ON SCROLL (enhancement) ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinksArray = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinksArray.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && (href.includes(current) || (current === '' && href === 'index.html'))) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveLink);
  window.addEventListener('load', setActiveLink);

  // ---------- 4. FOOTER YEAR ----------
  const footerYearSpan = document.querySelector('.footer .container p:first-child');
  if (footerYearSpan) {
    const currentYear = new Date().getFullYear();
    footerYearSpan.innerHTML = `© ${currentYear} Aurora College · Developed with HTML, CSS, JavaScript (external files)`;
  }

  // ---------- 5. small extra: brand / prevent empty hash -------
  const allHashLinks = document.querySelectorAll('a[href="#"]');
  allHashLinks.forEach(link => {
    link.addEventListener('click', (e) => e.preventDefault());
  });

}); // end DOMContentLoaded