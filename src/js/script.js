let staffSwiper;
let reviewsSwiper;

function updateDoctorInfo(swiperInstance) {
    const activeIndex = swiperInstance.activeIndex;
    const allContents = document.querySelectorAll('.staff-content');
    
    allContents.forEach(content => {
        content.classList.remove('active');
    });

    if (swiperInstance.slides && swiperInstance.slides.length > activeIndex) {
        const activeSlide = swiperInstance.slides[activeIndex];
        const doctorId = activeSlide.getAttribute('data-doctor');
        const activeContent = document.querySelector(`.staff-content[data-doctor="${doctorId}"]`);
        
        if (activeContent) {
            activeContent.classList.add('active');
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const aboutClinicSwiper = new Swiper('.about-clinic-slider', {
        loop: true,
        speed: 500,
        navigation: {
            nextEl: null,
            prevEl: null
        },
        breakpoints: {
            270: {
                slidesPerView: 1.2,
                spaceBetween: 10
            }
        }
    });

    const aboutClinicNextBtn = document.querySelector('.about-clinic-slider .custom-next-btn');
    const aboutClinicPrevBtn = document.querySelector('.about-clinic-slider .custom-prev-btn');

    if (aboutClinicNextBtn) {
        aboutClinicNextBtn.addEventListener('click', function() {
            aboutClinicSwiper.slideNext();
        });
    }

    if (aboutClinicPrevBtn) {
        aboutClinicPrevBtn.addEventListener('click', function() {
            aboutClinicSwiper.slidePrev();
        });
    }

    const docsSlider = new Swiper('.docs-slider', {
        slidesPerView: 4,
        spaceBetween: 20,
        breakpoints: {
            270: {
                slidesPerView: 1.5,
                spaceBetween: 10
            },
            1200: {
                slidesPerView: 4,
                spaceBetween: 20
            }
        }
    });

    const staffSwiperElement = document.querySelector('.staff-swiper');
    if (staffSwiperElement) {
        staffSwiper = new Swiper('.staff-swiper', {
            slidesPerView: 'auto',
            spaceBetween: 20,
            centeredSlides: false,
            loop: true,
            speed: 500,
            navigation: {
                nextEl: null,
                prevEl: null
            },
            effect: 'slide',
            on: {
                init: function(swiperInstance) {
                    updateDoctorInfo(swiperInstance);
                },
                slideChange: function(swiperInstance) {
                    updateDoctorInfo(swiperInstance);
                }
            }
        });

        const staffNextBtn = document.querySelector('.staff-container .custom-next-btn');
        const staffPrevBtn = document.querySelector('.staff-container .custom-prev-btn');

        if (staffNextBtn) {
            staffNextBtn.addEventListener('click', function() {
                staffSwiper.slideNext();
            });
        }

        if (staffPrevBtn) {
            staffPrevBtn.addEventListener('click', function() {
                staffSwiper.slidePrev();
            });
        }
    }

    const reviewsSwiperElement = document.querySelector('.reviews-swiper');
    if (reviewsSwiperElement) {
        reviewsSwiper = new Swiper('.reviews-swiper', {
            slidesPerView: 2,
            spaceBetween: 20,
            loop: true,
            speed: 500,
            navigation: {
                nextEl: null,
                prevEl: null
            }
        });

        const reviewsNextBtn = document.querySelector('.reviews .custom-next-btn');
        const reviewsPrevBtn = document.querySelector('.reviews .custom-prev-btn');

        if (reviewsNextBtn) {
            reviewsNextBtn.addEventListener('click', function() {
                reviewsSwiper.slideNext();
            });
        }

        if (reviewsPrevBtn) {
            reviewsPrevBtn.addEventListener('click', function() {
                reviewsSwiper.slidePrev();
            });
        }

        const readMoreBtns = document.querySelectorAll('.read-more-btn');
        const modal1 = document.getElementById('reviewModal');
        const modalClose = document.querySelector('.close-btn');
        const modalName = document.querySelector('.modal-name');
        const modalDate = document.querySelector('.modal-date');
        const modalText = document.querySelector('.modal-text');
        const MAX_LENGTH = 500;

        function truncateText() {
            const reviewTexts = document.querySelectorAll('.review-text');

            reviewTexts.forEach(textElement => {
                const fullText = textElement.textContent;

                if (fullText.length > MAX_LENGTH) {
                    textElement.setAttribute('data-full-text', fullText);
                    const truncatedText = fullText.substring(0, MAX_LENGTH) + '...';
                    textElement.textContent = truncatedText;
                    textElement.classList.add('truncated');

                    const btn = textElement.closest('.review-card').querySelector('.read-more-btn');
                    btn.classList.remove('hidden');
                } else {
                    const btn = textElement.closest('.review-card').querySelector('.read-more-btn');
                    btn.classList.add('hidden');
                }
            });
        }

        readMoreBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const reviewCard = this.closest('.review-card');
                const name = reviewCard.querySelector('.review-name').textContent;
                const date = reviewCard.querySelector('.review-date').textContent;
                const reviewText = reviewCard.querySelector('.review-text');
                const fullText = reviewText.getAttribute('data-full-text') || reviewText.textContent;

                modalName.textContent = name;
                modalDate.textContent = date;
                modalText.textContent = fullText;
                modal1.style.display = 'flex';
            });
        });

        modalClose.addEventListener('click', function() {
            modal1.style.display = 'none';
        });

        window.addEventListener('click', function(event) {
            if (event.target === modal1) {
                modal1.style.display = 'none';
            }
        });

        truncateText();
    }

    const accordionHeaders = document.querySelectorAll(".accordion-header");
    accordionHeaders.forEach((header) => {
        header.addEventListener("click", () => {
            const content = header.nextElementSibling;
            const isActive = header.classList.contains("active");

            accordionHeaders.forEach((h) => {
                h.classList.remove("active");
                h.nextElementSibling.classList.remove("active");
            });

            if (!isActive) {
                header.classList.add("active");
                content.classList.add("active");
            }
        });
    });

    const modal = document.getElementById("consultation-modal");
    const openModalBtn = document.querySelector(".open-modal");
    const openModalMobileBtn = document.querySelector(".open-modal-mobile");
    const closeModalBtn = document.querySelector(".close-btn-consult");

    if (openModalBtn && modal) {
        openModalBtn.addEventListener("click", () => {
            modal.style.display = "flex";
        });
    }

    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    if (modal) {
        window.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }

    if (openModalMobileBtn && modal) {
        openModalMobileBtn.addEventListener("click", () => {
            modal.style.display = "flex";
        });
    }

    const customSlides = document.querySelector('.slides');
    if (customSlides) {
        const slideCount = document.querySelectorAll('.slide').length;
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        let currentSlide = 0;

        function goToSlide(index) {
            if (index < 0) {
                currentSlide = slideCount - 1;
            } else if (index >= slideCount) {
                currentSlide = 0;
            } else {
                currentSlide = index;
            }

            customSlides.style.transform = `translateX(-${currentSlide * 100}%)`;
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                goToSlide(currentSlide - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                goToSlide(currentSlide + 1);
            });
        }
    }

    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    
    if (burger && nav) {
        burger.addEventListener('click', function(e) {
            e.stopPropagation();
            burger.classList.toggle('active');
            nav.classList.toggle('active');
        });
        
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                burger.classList.remove('active');
                nav.classList.remove('active');
            });
        });
        
        document.addEventListener('click', function(event) {
            if (!event.target.closest('nav') && !event.target.closest('.burger')) {
                burger.classList.remove('active');
                nav.classList.remove('active');
            }
        });
    }
});