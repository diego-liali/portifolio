const toggle = document.getElementById("toggleTema");
const body = document.body;

toggle.addEventListener("click", () => {
    body.classList.toggle("light-mode");

    const icon = toggle.querySelector("i");
    if (body.classList.contains("light-mode")) {
        icon.classList.replace("fa-moon", "fa-sun");
    } else {
        icon.classList.replace("fa-sun", "fa-moon");
    }
});

// Animação de entrada dos cards quando aparecem na tela
const cards = document.querySelectorAll('.card-projeto');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('mostrar');
        }
    });
}, { threshold: 0.2 });

cards.forEach((card) => observador.observe(card));