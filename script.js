document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        // Limpiar mensajes previos
        document.querySelectorAll(".error-message").forEach(e => e.remove());

        let valido = true;

        // Obtener valores
        const cedula = document.getElementById("cedula").value.trim();
        const nombre = document.getElementById("nombre").value.trim();
        const apellido = document.getElementById("apellido").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const direccion = document.getElementById("direccion").value.trim();

        // Validaciones
        if (!/^\d{10}$/.test(cedula)) {
            mostrarError("cedula", "La cédula debe tener 10 números.");
            valido = false;
        }

        if (!/^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]+$/.test(nombre)) {
            mostrarError("nombre", "El nombre solo debe contener letras.");
            valido = false;
        }

        if (!/^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]+$/.test(apellido)) {
            mostrarError("apellido", "El apellido solo debe contener letras.");
            valido = false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            mostrarError("email", "Ingrese un correo válido.");
            valido = false;
        }

        if (telefono !== "" && !/^\d{10}$/.test(telefono)) {
            mostrarError("telefono", "El teléfono debe tener 10 números.");
            valido = false;
        }

        if (direccion.length < 5) {
            mostrarError("direccion", "Ingrese una dirección válida.");
            valido = false;
        }

        if (valido) {
            alert("✅ Formulario enviado correctamente");
            form.reset();
        }
    });

    function mostrarError(campo, mensaje) {
        const input = document.getElementById(campo);
        const error = document.createElement("small");
        error.textContent = mensaje;
        error.classList.add("error-message");
        input.insertAdjacentElement("afterend", error);
    }
});
