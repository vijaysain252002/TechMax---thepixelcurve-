$(document).ready(function () {
    $('.slider').slick({
        dots: false,
        arrows: true,
        infinite: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        responsive: [
            {
                breakpoint: 1024, // large tablets & laptops
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 768, // tablets
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });
});


// IT technology and technical fields professional staff

const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let index = 0;

nextBtn.addEventListener('click', () => {
    if (index < track.children.length - 1) {
        index++;
        track.style.transform = `translateX(-${index * 320}px)`;
    }
});
prevBtn.addEventListener('click', () => {
    if (index > 0) {
        index--;
        track.style.transform = `translateX(-${index * 320}px)`;
    }
});
// IT technology and technical fields professional staff




window.addEventListener("load", function () {
    document.body.classList.add("loaded");
});