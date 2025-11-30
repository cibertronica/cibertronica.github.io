document.addEventListener("DOMContentLoaded", function () {
    const mensajeDiv = document.getElementById('mensaje-bienvenida');

    function obtenerMensaje() {
        const hora = new Date().getHours();
        let mensaje = "";

        if (hora < 12) {
            mensaje = "🌅 Buenos días, bienvenido a Sabores de Corea!";
        } else if (hora < 18) {
            mensaje = "🌞 Buenas tardes, disfruta explorando nuestra cultura gastronómica.";
        } else {
            mensaje = "🌙 Buenas noches, gracias por visitar nuestro sitio.";
        }

        mensajeDiv.textContent = mensaje;
    }

    obtenerMensaje();
});

document.addEventListener("DOMContentLoaded", function () {
    // --- MENSAJE DE BIENVENIDA ---
    const mensajeDiv = document.getElementById('mensaje-bienvenida');

    function obtenerMensaje() {
        const hora = new Date().getHours();
        let mensaje = "";

        if (hora < 12) {
            mensaje = "🌅 Buenos días, bienvenido a Sabores de Corea!";
        } else if (hora < 18) {
            mensaje = "🌞 Buenas tardes, disfruta explorando nuestra cultura gastronómica.";
        } else {
            mensaje = "🌙 Buenas noches, gracias por visitar nuestro sitio.";
        }

        mensajeDiv.textContent = mensaje;
    }
    obtenerMensaje();

    // --- MENÚ DESPLEGABLE ---
    const menuItem = document.querySelector('.menu-item');
    const submenu = document.querySelector('.submenu');

    menuItem.addEventListener('mouseover', function () {
        submenu.style.display = 'block';
    });

    menuItem.addEventListener('mouseout', function () {
        submenu.style.display = 'none';
    });
});

// --- SLIDER DE IMÁGENES ---
let index = 0;
const images = document.querySelectorAll('.slides img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

function mostrarImagen(i) {
    images.forEach(img => img.classList.remove('active'));
    images[i].classList.add('active');
}

function siguienteImagen() {
    index = (index + 1) % images.length;
    mostrarImagen(index);
}

function anteriorImagen() {
    index = (index - 1 + images.length) % images.length;
    mostrarImagen(index);
}

// Eventos para botones
nextBtn.addEventListener('click', siguienteImagen);
prevBtn.addEventListener('click', anteriorImagen);

// Cambio automático cada 4 segundos
setInterval(siguienteImagen, 4000);

// Mostrar la primera imagen
mostrarImagen(index);
