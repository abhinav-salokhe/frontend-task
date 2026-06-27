document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. DYNAMIC SCROLL TRANSITION ENGINE FOR TOP HEADER
     ========================================================================== */
  const headerElement = document.getElementById('dynamicHeader');
  const scrollThreshold = 60;

  function evaluateHeaderState() {
    if (window.scrollY > scrollThreshold) {
      headerElement.classList.add('pse-header--scrolled');
    } else {
      headerElement.classList.remove('pse-header--scrolled');
    }
  }

  // Active performance event throttling tracking user scrolling behavior
  window.addEventListener('scroll', evaluateHeaderState, { passive: true });
  evaluateHeaderState(); // Check viewport initialization parameters on runtime mount

  /* ==========================================================================
     2. MOBILE TOUCH LAYOUT CONVERSION SYSTEM (CHOOSE SCHOOL CARDS)
     ========================================================================== */
  const schoolsTrack = document.getElementById('schoolsTrack');
  const paginationContainer = document.getElementById('schoolsPagination');
  const totalSchoolSlides = 4;
  let activeSchoolIndex = 0;

  // Generate accessible dynamic dot indicators for mobile dimensions
  for (let i = 0; i < totalSchoolSlides; i++) {
    const microDot = document.createElement('div');
    microDot.style.width = '10px';
    microDot.style.height = '10px';
    microDot.style.borderRadius = '50%';
    microDot.style.background = i === 0 ? '#2b0a5d' : '#dcdcdc';
    microDot.style.transition = 'background 0.3s ease';
    paginationContainer.appendChild(microDot);
  }

  const generatedDots = paginationContainer.children;

  function routeMobileSchoolPresentation(index) {
    activeSchoolIndex = index;
    schoolsTrack.style.transform = `translate3d(-${activeSchoolIndex * 25}%, 0, 0)`;
    
    Array.from(generatedDots).forEach((dot, dotIdx) => {
      dot.style.background = dotIdx === activeSchoolIndex ? '#2b0a5d' : '#dcdcdc';
    });
  }

  // Abstract mobile touch navigation captures
  let initTouchX = 0;
  schoolsTrack.addEventListener('touchstart', (e) => {
    initTouchX = e.changedTouches[0].screenX;
  }, { passive: true });

  schoolsTrack.addEventListener('touchend', (e) => {
    if (window.innerWidth > 768) return;
    const endTouchX = e.changedTouches[0].screenX;
    const varianceThreshold = 50;

    if (initTouchX - endTouchX > varianceThreshold && activeSchoolIndex < totalSchoolSlides - 1) {
      routeMobileSchoolPresentation(activeSchoolIndex + 1);
    } else if (endTouchX - initTouchX > varianceThreshold && activeSchoolIndex > 0) {
      routeMobileSchoolPresentation(activeSchoolIndex - 1);
    }
  }, { passive: true });

  /* ==========================================================================
     3. HIGHLIGHT CAROUSEL SLIDER ENGINE (EXHIBITION SECTION)
     ========================================================================== */
  const exhibTrack = document.getElementById('exhibitionTrack');
  const btnPrev = document.getElementById('exhibitionPrev');
  const btnNext = document.getElementById('exhibitionNext');
  let currentExhibIndex = 0;

  function calculateMaxIndex() {
    const width = window.innerWidth;
    if (width <= 768) return 3; // 4 items total, showing 1 visible
    if (width <= 1024) return 2; // Showing 2 visible
    return 0; // Showing all 4 cards simultaneously on large screens
  }

  function renderExhibitionCoordinates() {
    const maxPossibleIndex = calculateMaxIndex();
    if (currentExhibIndex > maxPossibleIndex) currentExhibIndex = maxPossibleIndex;
    
    const cardWidth = exhibTrack.children[0].getBoundingClientRect().width + 24; // Metric includes structural layout grid gap
    exhibTrack.style.transform = `translate3d(-${currentExhibIndex * cardWidth}px, 0, 0)`;
  }

  btnNext.addEventListener('click', () => {
    if (currentExhibIndex < calculateMaxIndex()) {
      currentExhibIndex++;
      renderExhibitionCoordinates();
    }
  });

  btnPrev.addEventListener('click', () => {
    if (currentExhibIndex > 0) {
      currentExhibIndex--;
      renderExhibitionCoordinates();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      schoolsTrack.style.transform = 'none';
    } else {
      routeMobileSchoolPresentation(activeSchoolIndex);
    }
    renderExhibitionCoordinates();
  });
});