
    let lastScroll = 0;
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {

    const currentScroll = window.pageYOffset;

    /* show header after first fold */
    if (currentScroll > window.innerHeight * 0.6) {

    if (currentScroll > lastScroll) {
      /* scrolling down */
      navbar.classList.add("show");
    } 
    
        else {
        /* scrolling up */
        navbar.classList.remove("show");
        }

    } else {
        navbar.classList.remove("show");
    }

    lastScroll = currentScroll;

    });

    const images = [
    "/images/hero1.png",
    "/images/hero2.jpg",
    "/images/hero2.jpg"
    ];

    let index = 0;
    const sliderImage = document.getElementById("sliderImage");

    function showImage(i){
    sliderImage.style.opacity = 0;

    setTimeout(()=>{
        sliderImage.src = images[i];
        sliderImage.style.opacity = 1;
    },200);
    }

    document.querySelector(".next").addEventListener("click",()=>{
    index = (index + 1) % images.length;
    showImage(index);
    });

    document.querySelector(".prev").addEventListener("click",()=>{
    index = (index - 1 + images.length) % images.length;
    showImage(index);
    });

    // FAQ toggle function
    function toggleFAQ(element) {
      const faqItem = element.closest('.faq-item');
      const answer = faqItem.querySelector('.faq-answer');
      const icon = faqItem.querySelector('.faq-icon');

      if (faqItem.classList.contains('active')) {
        answer.style.display = 'none';
        faqItem.classList.remove('active');
        icon.textContent = '+';
      } else {
        answer.style.display = 'block';
        faqItem.classList.add('active');
        icon.textContent = '−';
      }
    }

    // Carousel functionality
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    let slideWidth = slides[0].offsetWidth + 24; // width + gap
    let currentIndex = 0;
    const visibleSlides = 4;
    const maxIndex = slides.length - visibleSlides;

    function updateCarousel() {
      track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= maxIndex;
    }

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      }
    });

    nextBtn.addEventListener('click', () => {
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarousel();
      }
    });

    window.addEventListener('resize', () => {
      slideWidth = slides[0].offsetWidth + 24;
      updateCarousel();
    });

    updateCarousel();
