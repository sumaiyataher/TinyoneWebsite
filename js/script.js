// Example starter JavaScript for disabling form submissions if there are invalid fields

  
    // 1. Sticky Header Scroll Effect + Active Nav Highlighting
    const header = document.getElementById('mainHeader');
    const navLinks = document.querySelectorAll('.menu .nav-link');
    const sections = document.querySelectorAll('section[id], footer[id]');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      // Highlight active navigation item on scroll
      let currentId = '';
      sections.forEach(sec => {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) {
          currentId = sec.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        }
      });
    });

    // Close mobile navbar automatically after clicking a link
    const navCollapse = document.getElementById('nav_custom');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });

    // 2. Custom Toast Notification Helper
    let toastTimer;
    function showToast(message) {
      const toast = document.getElementById('tinyToast');
      const toastMsg = document.getElementById('toastMessage');
      toastMsg.textContent = message;
      toast.classList.add('show');

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove('show');
      }, 3200);
    }

    // 3. Newsletter Form Validation & Feedback
    const subscribeForm = document.getElementById('subscribeForm');
    const emailInput = document.getElementById('emailInput');

    subscribeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const emailVal = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(emailVal)) {
        emailInput.focus();
        showToast('Please enter a valid email address.');
        return;
      }

      showToast(`Thanks! Updates will be sent to ${emailVal}`);
      emailInput.value = '';
    });
  