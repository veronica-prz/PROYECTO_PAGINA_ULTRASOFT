
document.addEventListener("DOMContentLoaded", function() {
    
    const formulario = document.getElementById("formularioContacto");

    if(formulario) {
        formulario.addEventListener("submit", function(evento) {
            
            // Evitamos que la página se recargue
            evento.preventDefault(); 

            // Capturamos los campos obligatorios
            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const mensaje = document.getElementById("mensaje").value.trim();
            
            // Expresión Regular para verificar el formato del correo
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Validación 1: Campos vacíos
            if (nombre === "" || correo === "" || mensaje === "") {
                mostrarAlerta("Por favor, completa los campos obligatorios (Nombre, Correo y Mensaje).", "danger");
                return;
            }

            // Validación 2: Correo falso
            if (!regexEmail.test(correo)) {
                mostrarAlerta("Por favor, ingresa un correo electrónico válido.", "warning");
                return;
            }

            // Éxito
            mostrarAlerta("¡Mensaje enviado con éxito! Un representante de UltraSoft te contactará lo más pronto posible.", "success");            
            // Limpia el formulario
            formulario.reset(); 
        });
    }

    // Función para mostrar las alertas
    function mostrarAlerta(texto, tipoColor) {
        const cajaAlerta = document.getElementById("mensajeAlerta");
        cajaAlerta.innerHTML = `
            <div class="alert alert-${tipoColor} alert-dismissible fade show shadow-sm" role="alert">
                <strong>${tipoColor === 'success' ? '¡Excelente!' : 'Atención:'}</strong> ${texto}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
            </div>
        `;
    }
});