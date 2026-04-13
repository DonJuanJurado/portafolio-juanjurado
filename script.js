document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click' , function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


const formulario = document.querySelector('.formulario-contacto');

formulario.addEventListener('submit', function(event) {
    const nombre = document.querySelector('input[name="nombre"]').value;

    if (nombre.length < 3) {
        alert("Por favor, pon un nombre real de mas de 3 letras");
        event.preventDefault();
    } else {
        console.log("¡Gracias por tu mensaje, " + nombre + "! Se está enviando ahora mismo.");
    }
});

window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.proyecto-card');
    const screenPos = window.innerHeight / 1.2;

    elements.forEach(element => {
        const elementPos = element.getBoundingClientRect().top;
        if (elementPos < screenPos) {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
});