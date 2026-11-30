const loginLink = document.querySelector('#login-link');

function atualizarLinkDeLogin() {
    const usuario = localStorage.getItem('usuario');
    const titulo = loginLink.querySelector('h3');

    if (usuario) {
        titulo.textContent = 'Deslogar';
        loginLink.href = '#';
        loginLink.onclick = (event) => {
            event.preventDefault();
            localStorage.removeItem('usuario');
            atualizarLinkDeLogin();
        };
    } else {
        titulo.textContent = 'Login';
        loginLink.href = 'login_index.html';
        loginLink.onclick = null;
    }
}

atualizarLinkDeLogin();

const slides = document.querySelectorAll('.slide');

let currentIndex = 0;
let interval;

function goToSlide(index) {
    slides[currentIndex].classList.remove('active');
    currentIndex = (index + slides.length) % slides.length;
    slides[currentIndex].classList.add('active');
}

function nextSlide() {
    goToSlide(currentIndex + 1);
}

// Autoplay
function startAutoplay() {
    interval = setInterval(nextSlide, 3000);
}

function stopAutoplay() {
    clearInterval(interval);
}

// Pausar ao passar o mouse
//const carousel = document.querySelector('.carousel');
//carousel.addEventListener('mouseenter', stopAutoplay);
//carousel.addEventListener('mouseleave', startAutoplay);

// Iniciar
startAutoplay();
