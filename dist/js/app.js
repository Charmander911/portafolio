document.addEventListener('DOMContentLoaded', function (){
    scrollNavBar();
});
const cards = [
    document.querySelector('.card1'),
    document.querySelector('.card2'),
    document.querySelector('.card3')
]
const rightside = document.querySelector('.rightside');
const leftside = document.querySelector('.leftside');

const skills = document.querySelectorAll('.skill');
console.log(skills)

const slideRight = {
    distance: '10%',
    origin: 'right',
    delay: 300,
    easing: 'ease-in',
    mobile: false,
    viewFactor: 0.5,
    destroy: true
}
const slideLeft = {
    distance: '10%',
    origin: 'left',
    delay: 300,
    easing: 'ease-in',
    mobile: false,
    viewFactor: 0.5,
    destroy: true
}


const slideUp = {
    distance: '100%',
    origin: 'bottom',
    delay: 90,
    interval: 150,
    opacity: null,
    mobile: false,
    destroy: true
};

const slideKills = {
    distance: '20%',
    origin: 'bottom',
    easing: 'ease-out',
    delay: 90,
    opacity: 0,
    interval: 120,
    opacity: null,
    mobile: true,
    destroy: true
}


ScrollReveal().reveal(rightside, slideLeft);
ScrollReveal().reveal(leftside, slideRight);
ScrollReveal().reveal(cards, slideUp);
ScrollReveal().reveal(skills, slideKills);


// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    menuToggle.setAttribute('aria-expanded', !isHidden);
});

// Cerrar menú móvil al hacer clic en un enlace
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
    });
});


function scrollNavBar(){
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', function (e){
            e.preventDefault();
            const section = document.querySelector(e.target.attributes.href.value);
            section.scrollIntoView({behavior: 'smooth'});
        })
    });
}
