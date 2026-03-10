

document.addEventListener("DOMContentLoaded", function() {

    // Conectar JS con la navbar HTML
    const navbar = document.querySelector(".navbar");

    if (navbar) {
        // Escuchar el evento de scroll en la ventana
        window.addEventListener("scroll", function() {

            // Si la posición del scroll es mayor que 50px, significa que el usuario bajo un poco
            if (window.scrollY > 50) {

                // Añadir la clase '.navbar-scrolled'
                navbar.classList.add("navbar-scrolled");

            } else {
                // Quitar la clase cuando vuelve arriba
                navbar.classList.remove("navbar-scrolled");
            }
        });
    }
});