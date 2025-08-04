
   let isMenuOpen = false;

  function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.querySelector('.hamburger');

    isMenuOpen = !isMenuOpen;

    if (isMenuOpen) {
      navLinks.classList.add('show');
      hamburger.textContent = "×"; // يغيّر العلامة
    } else {
      navLinks.classList.remove('show');
      hamburger.textContent = "☰";
    }
  }


 


  const swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: false,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    992: {
      slidesPerView: 3,
    },
  },
});
