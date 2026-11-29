'use strict';
// https://preview.uideck.com/items/traveland/

let header = document.querySelector('header')
let headerLi = document.querySelectorAll('.end-header > ul > li')
let headerTexts = document.querySelectorAll('.end-header > ul > li > a')
let hamburgerIconEl = document.querySelector('.hamburger-icon')

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        header.style.backgroundColor = 'white';
        document.querySelector(".start-header > img").classList.add("active")
        document.querySelector(".hamburger-icon").classList.add("active")
        document.querySelector(".hamburger-icon > img").classList.add("color")
        document.querySelector(".go-up").classList.add("show")
        for (let i = 0; i <= headerLi.length; i++) {
            headerTexts[i].style.color = 'black';
            headerLi[i].addEventListener('mouseenter', () => {
                headerTexts[i].classList.add('hover-gold')
            })
            headerLi[i].addEventListener('mouseleave', () => {
                headerTexts[i].classList.remove('hover-gold')
            })
        }
    }
    else {
        document.querySelector(".start-header > img").classList.remove("active")
        document.querySelector(".hamburger-icon").classList.remove("active")
        document.querySelector(".hamburger-icon > img").classList.remove("color")
        document.querySelector(".go-up").classList.remove("show")
        header.style.backgroundColor = ' rgba(0, 0, 0, 0.0)';
        for (let i = 0; i <= headerLi.length; i++) {
            headerTexts[i].style.color = 'white';
            headerLi[i].addEventListener('mouseenter', () => {
                headerTexts[i].classList.remove('hover-gold')
            })

        }
    }
})
const hamburgerIcon = document.querySelector(".hamburger-icon > img")
const megaMenuEl = document.querySelector('.mega-menu')
hamburgerIconEl.addEventListener('click', () => {
    hamburgerIcon.classList.toggle("rotate")
    megaMenuEl.classList.toggle('active')
    document.querySelector('.hamburger-menu').classList.toggle('active')
    if (megaMenuEl.classList.contains('active')) {
        hamburgerIcon.setAttribute('src', 'assets/img/close-del-svgrepo-com.svg')
    } else {
        hamburgerIcon.setAttribute('src', 'assets/img/burger-menu-svgrepo-com.svg')
    }
})

const counters = document.querySelectorAll(".text-counter");
const secendSection = document.querySelector('.secend-section')
let secendSectionHeight = false
const secendSectionBox = document.querySelectorAll('.inner-secend-card-box')
window.addEventListener('scroll', () => {
    if (secendSectionHeight) return;

    if (secendSection.getBoundingClientRect().top <= window.innerHeight - 600) {
        secendSectionBox.forEach(e => {
            e.classList.add('animation')
        })
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const duration = 2000;
            const startTime = performance.now();

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                const value = Math.floor(progress * target);

                counter.textContent = value.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            }

            requestAnimationFrame(update);
            secendSectionHeight = true
        });
    }
})

const gallery = document.querySelectorAll('.hover-image-box > a')
const previewImg = document.querySelectorAll('.exit-box > img')
const previewText = document.querySelector('.preview-detail-box')
const previewBoxEl = document.querySelector('.preview-box')
const exitBtn = document.querySelector('.preview-exit-box ')
console.log(previewImg)
window.onload = (e) => {
    e.preventDefault()
    for (let i = 0; i < gallery.length; i++) {
        let newIndex = i
        gallery[newIndex].addEventListener('click', (e) => {
            e.preventDefault()
            function preview() {
                previewImg[0].setAttribute('src', `assets/img/gallery-${newIndex + 1}.jpg`)
                previewText.textContent = `${newIndex + 1} of 5`
            }
            preview()

            const nextImg = document.querySelector('.preview-image-next')
            const prevImg = document.querySelector('.preview-image-prev')

            nextImg.addEventListener('click', (e) => {
                e.stopPropagation()
                if (newIndex == gallery.length - 1) {
                    newIndex = 0
                } else {
                    newIndex = newIndex + 1
                }
                preview()
                console.log(newIndex)
            })
            prevImg.addEventListener('click', (e) => {
                e.stopPropagation()
                if (newIndex == 0) {
                    newIndex = gallery.length - 1
                } else {
                    newIndex = newIndex - 1
                }
                preview()
                console.log(newIndex)
            })

            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight') {
                    if (newIndex == gallery.length - 1) {
                        newIndex = 0
                    } else {
                        newIndex = newIndex + 1
                    }
                    preview()
                    console.log(newIndex)
                }
                if (e.key === 'ArrowLeft') {

                    if (newIndex == 0) {
                        newIndex = gallery.length - 1
                    } else {
                        newIndex = newIndex - 1
                    }
                    preview()
                    console.log(newIndex)
                }
            })
            previewBoxEl.classList.add('show')
        })
        exitBtn.addEventListener('click', (e) => {
            e.stopPropagation()
            previewBoxEl.classList.remove('show')
        })
        previewBoxEl.addEventListener('click', () => {
            previewBoxEl.classList.remove('show')
        })
        previewImg[0].addEventListener('click', (e) => {
            e.stopPropagation()
        })
    }
}

const slider = document.querySelector(".five-section-slider-dives");
const slides = document.querySelectorAll(".five-section-slider-div");
const dots = document.querySelectorAll(".slider-dots span");

let currentIndex = 0;

let isDragging = false;
let startX = 0;
let currentTranslate = 0;
let prevTranslate = 0;

function updateSlider() {
    const gap = parseFloat(getComputedStyle(slider).gap);
    const moveAmount =
        slides[0].offsetWidth + gap;
    currentTranslate =
        -(currentIndex * moveAmount);
    prevTranslate = currentTranslate;
    slider.style.transform =
        `translateX(${currentTranslate}px)`;
    dots.forEach(dot =>
        dot.classList.remove("active")
    );
    dots[currentIndex].classList.add("active");
}
dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        currentIndex = index;
        updateSlider();
    });
});

slider.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.clientX;
    slider.style.transition = "none";
    slider.style.cursor = "pointer";
});

slider.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const currentX = e.clientX;
    const walk = currentX - startX;
    slider.style.transform =
        `translateX(${prevTranslate + walk}px)`;
});

function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    const movedBy = e.clientX - startX;
    const threshold = 100;
    if (movedBy < -threshold) {
        currentIndex++;
        if (currentIndex >= dots.length) {
            currentIndex = 0;
        }
    }
    if (movedBy > threshold) {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = dots.length - 1;
        }
    }
    slider.style.transition =
        "transform .4s ease";
    slider.style.cursor = "pointer";
    updateSlider();
}

slider.addEventListener("mouseup", endDrag);
slider.addEventListener("mouseleave", endDrag);
slider.addEventListener("touchstart", (e) => {
    isDragging = true;

    startX = e.touches[0].clientX;

    slider.style.transition = "none";
});
slider.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const currentX =
        e.touches[0].clientX;
    const walk = currentX - startX;
    slider.style.transform =
        `translateX(${prevTranslate + walk}px)`;
});
slider.addEventListener("touchend", (e) => {
    if (!isDragging) return;
    isDragging = false;
    const endX =
        e.changedTouches[0].clientX;
    const movedBy = endX - startX;
    const threshold = 70;
    if (movedBy < -threshold) {
        currentIndex++;
        if (currentIndex >= dots.length) {
            currentIndex = 0;
        }
    }
    if (movedBy > threshold) {
        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = dots.length - 1;
        }
    }
    slider.style.transition =
        "transform .4s ease";

    updateSlider();
});
window.addEventListener(
    "resize",
    updateSlider
);
slider.style.cursor = "pointer";
updateSlider();

const videoBox = document.querySelectorAll('.video-box > ul > li')
videoBox.forEach((e, index) => {
    e.addEventListener('click', () => {
        document.querySelector('.video-slider').src = `assets/video/video${index + 1}.mp4`
    })
})

const skewedEl = document.querySelector('.video-box > span')

window.addEventListener("scroll", () => {
    const top = skewedEl.getBoundingClientRect().top;
    let progress = (800 - top) / 500;
    if (top < 800) {
        let skewSetting = -10 + (progress * 10);
        skewedEl.style.transform = `skewY(${skewSetting}deg)`;
    }

});

// کار میکنه VPN با 
(async () => {
    try {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(res => res.json())
            .then(data => {
                data.forEach((e, index) => {
                    const fetchBox = document.querySelector('.section-six-cards')
                    if (index < 4) {
                        console.log(index)
                        fetchBox.innerHTML +=
                            `<div class="profile-card ">
            <img
              src="assets/img/team-${index + 1}.jpg"
              alt="teamProfile"
              title="teamProfile"
            />
            <div>
              <span>${e.name.slice(0, 10)}</span>
              <p>${e.address.city.slice(0, 10)}</p>
              <div>
                <a href=""><i class="fab fa-facebook"></i></a>
                <a href=""><i class="fab fa-twitter"></i></a>
                <a href=""><i class="fab fa-instagram"></i></a>
              </div>
            </div>
          </div>
          `
                    }
                });

            })
    } catch (error) {
        console.log(error)
    }
})()

// let currentElement;
// let sectionsEl = document.querySelectorAll('section')
// console.log(sectionsEl)
// window.addEventListener('scroll', () => {
//     sectionsEl.forEach(e => {
//         const sectionTop = e.offsetTop
//         const sectionHeight = e.clientHeight
//         if (pageYOffset >= sectionTop) {
//             currentElement = e.getAttribute('id')
//         }
//     })
//     headerTexts.forEach(item => {
//         item.classList.remove('current')
//         if (item.classList.contains(currentElement)) {
//             item.classList.add('current')
//         }
//     })
//     console.log(currentElement)
// })

document.querySelector('.first-section a').addEventListener('click', (e) => {
    e.preventDefault()
})
document.querySelector('.secend-section a').addEventListener('click', (e) => {
    e.preventDefault()
})