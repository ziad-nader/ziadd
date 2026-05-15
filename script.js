const images = [
    'images/photo1.jpg',
    'images/photo2.jpg',
    'images/photo3.jpg'
];

let currentIndex = 0;
const imgElement = document.getElementById('slideshow-img');

function changeImage() {
    imgElement.classList.remove('drawing');
    
    setTimeout(() => {
        currentIndex = (currentIndex + 1) % images.length;
        imgElement.src = images[currentIndex];
        
        setTimeout(() => {
            imgElement.classList.add('drawing');
        }, 100); 
    }, 1000);
}

window.addEventListener('DOMContentLoaded', () => {
    imgElement.src = images[0];
    setTimeout(() => {
        imgElement.classList.add('drawing');
    }, 200);
});

setInterval(changeImage, 5000);

const textElement = document.getElementById('typewriter-text');
const yearsElement = document.getElementById('typewriter-years');

new Typewriter(textElement, {
    strings: ['I love you bro ❤️'],
    autoStart: true,
    loop: true,
    delay: 100,
    deleteSpeed: 50,
    cursor: ''
});

new Typewriter(yearsElement, {
    strings: ['( 10 Years Together )'],
    autoStart: true,
    loop: true,
    delay: 70,
    deleteSpeed: 30,
    cursor: ''
});