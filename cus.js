var swiper = new Swiper(".swiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  spaceBetween: 40,
  loop: true,
  speed: 700,

  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 140,
    modifier: 3,
    slideShadows: false
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },

  keyboard: {
    enabled: true,
    onlyInViewport: true
  },

  mousewheel: {
    forceToAxis: true,
    sensitivity: 1
  },

  touchRatio: 1.2,

  breakpoints: {
    0: {
      slidesPerView: 1.3
    },
    480: {
      slidesPerView: 1.8
    },
    640: {
      slidesPerView: 2.3
    },
    768: {
      slidesPerView: 3
    },
    1024: {
      slidesPerView: 3.5
    }
  }
});

const btn = document.querySelector(".t-btn");
const sound = document.getElementById("transformSound");

if (btn && sound) {
  btn.addEventListener("click", () => {
    sound.currentTime = 0; // start from beginning
    sound.play();

    // Disable button while sound is playing (optional)
    btn.disabled = true;

    // Navigate to index.html after audio ends
    sound.addEventListener("ended", () => {
      window.location.href = "index.html"; // replace with your target page
    }, { once: true }); // "once: true" ensures it runs only once
  });
}



 
