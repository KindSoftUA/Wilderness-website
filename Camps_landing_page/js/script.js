const burger = document.querySelector(".header__burger");
const nav = document.querySelector(".header__nav");
const navItems = document.querySelectorAll(".nav__item");

burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  nav.classList.toggle("open");
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    burger.classList.remove("open");
    nav.classList.remove("open");
  });
});

const swiperFirst = new Swiper(".swiper-first", {
  slidesPerView: 1,
  slidesPerGroup: 1,
  spaceBetween: 15,
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  speed: 1800,

  pagination: {
    el: ".swiper-pagination",
    type: "custom",
    renderCustom: function (swiper, current, total) {
      const totalPages = Math.ceil(
        swiper.slides.length / swiper.params.slidesPerGroup
      );
      const currentPage =
        Math.ceil(swiper.realIndex / swiper.params.slidesPerGroup) + 1;

      const formatNumber = (num) => (num < 10 ? "0" + num : num);

      return `
       <span class="swiper-pagination-current">${formatNumber(
         currentPage
       )}</span>
       /
       <span class="swiper-pagination-total">${formatNumber(totalPages)}</span>
     `;
    },
  },

  navigation: {
    nextEl: ".custom-prev",
    prevEl: ".custom-next",
  },
  breakpoints: {
    768: {
      slidesPerView: 3,
      slidesPerGroup: 3,
    },
  },

  scrollbar: {
    el: ".swiper-scrollbar",
  },
});
const swiperSecond = new Swiper(".swiper-accommodation", {
  slidesPerView: 1,
  slidesPerGroup: 1,
  spaceBetween: 15,
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  speed: 1800,

  pagination: {
    el: ".swiper-pagination",
    type: "custom",
  },

  navigation: {
    nextEl: ".custom-prev-second",
    prevEl: ".custom-next-second",
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
      slidesPerGroup: 1,
    },
  },

  scrollbar: {
    el: ".swiper-scrollbar",
  },
});

Fancybox.bind("[data-fancybox='gallery']", {
  Toolbar: {
    display: [{ id: "close", position: "right" }],
  },

  Carousel: {
    preload: 0,
  },

  Image: {
    zoom: false,
  },
});

document.addEventListener("DOMContentLoaded", () => {
  const youtubeBox = document.querySelector(".video__youtube");
  const youtubeBtn = document.getElementById("youtube-button");

  if (youtubeBox && youtubeBtn) {
    youtubeBtn.addEventListener("click", () => {
      const videoId = youtubeBox.dataset.id;
      if (videoId) {
        const iframe = document.createElement("iframe");
        iframe.setAttribute(
          "src",
          `https://www.youtube.com/embed/${videoId}?autoplay=1`
        );
        iframe.setAttribute("allowfullscreen", "");
        iframe.setAttribute("frameborder", "0");
        iframe.setAttribute("allow", "autoplay; encrypted-media");
        iframe.style.width = "100%";
        iframe.style.height = "100%";

        youtubeBox.classList.add("active");
        youtubeBox.innerHTML = "";
        youtubeBox.appendChild(iframe);
      }
    });
  }
});
gsap.registerPlugin(ScrollTrigger);

gsap.from(".fade-in", {
  opacity: 0,
  y: -50,
  duration: 1.5,
  ease: "power2.out",
  stagger: 0.3,
  delay: 0.5,
});

gsap.from(".fade-out", {
  opacity: 0,
  y: 50,
  duration: 1.5,
  ease: "power2.out",
  stagger: 0.5,
  delay: 1,
});

gsap.from(".fade-of", {
  opacity: 0,
  x: 50,
  duration: 1.5,
  ease: "power2.out",
  stagger: 0.5,
  delay: 1,
});

gsap.from(".cards__card", {
  scrollTrigger: {
    trigger: ".cards__container",
    start: "top 80%",
  },
  opacity: 0,
  y: 50,
  duration: 0.8,
  stagger: 0.2,
  ease: "power2.out",
});
gsap.from(".cards-foto__left-section .cards-foto__img", {
  scrollTrigger: {
    trigger: ".cards-foto__container",
    start: "top 80%",
  },
  x: -100,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
});

gsap.from(".cards-foto__right-section .cards-foto__img2", {
  scrollTrigger: {
    trigger: ".cards-foto__container",
    start: "top 80%",
  },
  x: 100,
  opacity: 0,
  duration: 1,
  delay: 0.2,
  ease: "power2.out",
});

gsap.from(".cards-foto__right-section .cards-foto__img", {
  scrollTrigger: {
    trigger: ".cards-foto__right-section .cards-foto__img",
    start: "top 85%",
    toggleActions: "play none none none",
  },
  y: 100,
  opacity: 0,
  duration: 1.5,
  ease: "power2.out",
});

gsap.from(".cards-foto__text", {
  scrollTrigger: {
    trigger: ".cards-foto__text",
    start: "top 85%",
  },
  opacity: 0,
  y: 30,
  duration: 1,
  delay: 0.5,
  ease: "power2.out",
});

gsap.from(".slider__second-title", {
  scrollTrigger: {
    trigger: ".slider__container",
    start: "top 80%",
  },
  x: -100,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
});

gsap.from(".slider__main-title", {
  scrollTrigger: {
    trigger: ".slider__container",
    start: "top 80%",
  },
  x: 100,
  opacity: 0,
  duration: 1,
  delay: 0.2,
  ease: "power2.out",
});

gsap.from(".slider__paragraph", {
  scrollTrigger: {
    trigger: ".slider__container",
    start: "top 80%",
  },
  y: 50,
  opacity: 0,
  duration: 1,
  delay: 0.4,
  ease: "power2.out",
});

gsap.from(".slider__slider-swiper", {
  scrollTrigger: {
    trigger: ".slider__slider-swiper",
    start: "top 85%",
  },
  y: 100,
  opacity: 0,
  duration: 1.2,
  delay: 0.6,
  ease: "power2.out",
});

gsap.from(".features__title", {
  scrollTrigger: {
    trigger: ".features__container",
    start: "top 85%",
  },
  x: -100,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
});

const cards = document.querySelectorAll(".features__card");

cards.forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 90%",
    },
    opacity: 0,
    scale: 0.8,
    duration: 0.8,
    delay: i * 0.2,
    ease: "back.out(1.7)",
    onComplete: () => {
      gsap.to(card, {
        x: 2,
        y: -2,
        duration: 0.08,
        repeat: 3,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.1,
      });
    },
  });
});

gsap.from(".tailored__second-title", {
  scrollTrigger: {
    trigger: ".tailored__title-block",
    start: "top 80%",
  },
  x: -50,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
});

gsap.from(".tailored__main-title", {
  scrollTrigger: {
    trigger: ".tailored__title-block",
    start: "top 80%",
  },
  y: 50,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
  delay: 0.2,
});

gsap.from(".tailored__text", {
  scrollTrigger: {
    trigger: ".tailored__text",
    start: "top 85%",
  },
  y: 30,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
  delay: 0.4,
});

const images = document.querySelectorAll(".tailored__img");

images.forEach((img, i) => {
  gsap.from(img, {
    scrollTrigger: {
      trigger: img,
      start: "top 95%",
    },
    opacity: 0,
    scale: 0.9,
    y: 30,
    duration: 0.6,
    delay: i * 0.15,
    ease: "power2.out",
  });
});

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".map",
    start: "top 80%",
    toggleActions: "play none none reverse",
  },
});

tl.from(".map", {
  x: -100,
  opacity: 0,
  duration: 1.5,
  ease: "power3.out",
});

tl.from(
  ".map__second-title",
  {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  },
  "-=1"
);

tl.from(".map__main-title", {
  y: 40,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
});

tl.from(".map__text", {
  y: 40,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
});

tl.from(".map__price, .map__conditions", {
  y: 30,
  opacity: 0,
  duration: 0.7,
  stagger: 0.3,
  ease: "power3.out",
});

gsap.registerPlugin(ScrollTrigger);

gsap.from(".airport__left-card", {
  scrollTrigger: {
    trigger: ".airport__cards",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: -150,
  opacity: 0,
  duration: 1.5,
  ease: "power3.out",
});

gsap.from(".card-animanion-rigth", {
  scrollTrigger: {
    trigger: ".airport__cards",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: 150,
  opacity: 0,
  duration: 1.7,
  ease: "power3.out",
  delay: 0.3,
});

gsap.from(".card-animation", {
  scrollTrigger: {
    trigger: ".airport__cards",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: 150,
  opacity: 0,
  duration: 2,
  ease: "power3.out",
  delay: 1.5,
});

gsap.from(".recognition__second-title", {
  scrollTrigger: {
    trigger: ".recognition__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: -40,
  opacity: 0,
  duration: 0.8,
  ease: "power2.out",
});

gsap.from(".recognition__main-title", {
  scrollTrigger: {
    trigger: ".recognition__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: -50,
  opacity: 0,
  duration: 0.8,
  delay: 0.4,
  ease: "power2.out",
});

gsap.from(".recognition__item", {
  scrollTrigger: {
    trigger: ".recognition__items",
    start: "top 85%",
    toggleActions: "play none none none",
  },
  scale: 0.5,
  opacity: 0,
  duration: 0.8,
  ease: "back.out(1.7)",
  stagger: 0.2,
});

gsap.from(".receive__img", {
  scrollTrigger: {
    trigger: ".receive",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: -100,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
});

gsap.from(".receive__second-title", {
  scrollTrigger: {
    trigger: ".receive__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: -40,
  opacity: 0,
  duration: 0.8,
  ease: "power2.out",
});

gsap.from(".receive__main-title", {
  scrollTrigger: {
    trigger: ".receive__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: -40,
  opacity: 0,
  duration: 0.8,
  delay: 0.2,
  ease: "power2.out",
});

gsap.from(".receive__text", {
  scrollTrigger: {
    trigger: ".receive__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: 30,
  opacity: 0,
  duration: 0.8,
  delay: 0.4,
  ease: "power2.out",
});

gsap.from(".receive__item", {
  scrollTrigger: {
    trigger: ".receive__list",
    start: "top 85%",
    toggleActions: "play none none none",
  },
  y: 20,
  opacity: 0,
  duration: 0.6,
  stagger: 0.2,
  delay: 0.6,
  ease: "power2.out",
});

gsap.from(".receive__bitton", {
  scrollTrigger: {
    trigger: ".receive__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  scale: 0.8,
  opacity: 0,
  duration: 0.8,
  delay: 1.2,
  ease: "back.out(1.7)",
});

gsap.from(".question__second-title", {
  scrollTrigger: {
    trigger: ".question__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: -40,
  opacity: 0,
  duration: 0.8,
  ease: "power2.out",
});

gsap.from(".question__first-title", {
  scrollTrigger: {
    trigger: ".question__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: -40,
  opacity: 0,
  duration: 0.8,
  delay: 0.2,
  ease: "power2.out",
});

gsap.from(".question__question-block", {
  scrollTrigger: {
    trigger: ".question__container",
    start: "top 75%",
    toggleActions: "play none none none",
  },
  y: 30,
  opacity: 0,
  duration: 0.8,
  delay: 0.4,
  stagger: 0.2,
  ease: "power2.out",
});

gsap.from(".senses__text-block", {
  scrollTrigger: {
    trigger: ".senses__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
});

document.querySelectorAll(".senses__card").forEach((card, index) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 90%",
      toggleActions: "play none none none",
    },
    x: index % 2 === 0 ? -80 : 80,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
  });
});

gsap.from(".usps__card", {
  scrollTrigger: {
    trigger: ".usps__container",
    start: "top 85%",
    toggleActions: "play none none none",
  },
  y: 60,
  opacity: 0,
  duration: 0.8,
  stagger: 0.3,
  ease: "power2.out",
});

gsap.from(".video__text-block", {
  scrollTrigger: {
    trigger: ".video__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: -100,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
});

gsap.from(".video__youtube", {
  scrollTrigger: {
    trigger: ".video__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: 100,
  opacity: 0,
  duration: 1,
  delay: 0.7,
  ease: "power2.out",
});

gsap.from(".testimonials__block-title", {
  scrollTrigger: {
    trigger: ".testimonials__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: -50,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
});

gsap.from(".testimonials__block-text", {
  scrollTrigger: {
    trigger: ".testimonials__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  y: -80,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
  stagger: 0.6,
});

gsap.from(".conversation__img", {
  scrollTrigger: {
    trigger: ".conversation__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: -80,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
});

gsap.from(".conversation__text-block", {
  scrollTrigger: {
    trigger: ".conversation__container",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: 80,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
  delay: 0.4,
});
gsap.from(".cta__img", {
  scrollTrigger: {
    trigger: ".cta",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: -100,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
});

gsap.from(".cta__text-block", {
  scrollTrigger: {
    trigger: ".cta",
    start: "top 80%",
    toggleActions: "play none none none",
  },
  x: 100,
  opacity: 0,
  duration: 1.2,
  ease: "power2.out",
  delay: 0.4,
});
gsap.from(".footer__container > *", {
  scrollTrigger: {
    trigger: ".footer",
    start: "top 90%",
    toggleActions: "play none none none",
  },
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power2.out",
});
