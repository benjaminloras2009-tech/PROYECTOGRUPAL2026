
// Número de WhatsApp de Lora's Coffe
var NUMERO_WHATSAPP = "59175632445";

const formulario = document.getElementById("form-reserva");

if (formulario) {

    const nombre = document.getElementById("nombre");
    const fecha = document.getElementById("fecha");
    const hora = document.getElementById("hora");
    const personas = document.getElementById("personas");
    const sucursal = document.getElementById("sucursal");

    const MAX_NOMBRE = 30;
    const MIN_NOMBRE = 3;

    // Expresión que permite solamente letras y espacios
    const regexNombre = /^\p{L}+(?:\s+\p{L}+)*$/u;

    nombre.maxLength = MAX_NOMBRE;

    // OBTENER FECHA ACTUAL
    function obtenerFechaActual() {
        const hoy = new Date();

        const año = hoy.getFullYear();
        const mes = String(hoy.getMonth() + 1).padStart(2, "0");
        const dia = String(hoy.getDate()).padStart(2, "0");

        return `${año}-${mes}-${dia}`;
    }

    fecha.min = obtenerFechaActual();

    // VALIDAR NOMBRE
    function validarNombre() {

        const valor = nombre.value.trim();

        if (valor === "") {
            nombre.setCustomValidity("El nombre es obligatorio.");
            return false;
        }

        if (valor.length < MIN_NOMBRE) {
            nombre.setCustomValidity("El nombre debe tener al menos 3 caracteres.");
            return false;
        }

        if (valor.length > MAX_NOMBRE) {
            nombre.setCustomValidity("El nombre no puede superar los 30 caracteres.");
            return false;
        }

        if (!regexNombre.test(valor)) {
            nombre.setCustomValidity("Solo se permiten letras y espacios. No se permiten números ni caracteres especiales.");
            return false;
        }

        nombre.setCustomValidity("");
        return true;
    }

    // BLOQUEAR NÚMEROS Y SÍMBOLOS AL ESCRIBIR O PEGAR
    nombre.addEventListener("input", function() {

        this.value = this.value.replace(/[^\p{L}\s]/gu, "");

        validarNombre();

    });

    // VALIDAR FECHA
    function validarFecha() {

        const valor = fecha.value;

        if (valor === "") {
            fecha.setCustomValidity("La fecha es obligatoria.");
        }
        else if (valor < obtenerFechaActual()) {
            fecha.setCustomValidity("No puedes seleccionar una fecha pasada.");
        }
        else {
            fecha.setCustomValidity("");
        }
    }

    // VALIDAR HORA
    function validarHora() {

        const valor = hora.value;

        if (valor === "") {
            hora.setCustomValidity("La hora es obligatoria.");
        }
        else if (fecha.value === obtenerFechaActual()) {

            const ahora = new Date();

            const horaActual =
                String(ahora.getHours()).padStart(2, "0") + ":" +
                String(ahora.getMinutes()).padStart(2, "0");

            if (valor <= horaActual) {
                hora.setCustomValidity("Selecciona una hora que todavía no haya pasado.");
            } else {
                hora.setCustomValidity("");
            }

        } else {
            hora.setCustomValidity("");
        }
    }

    // VALIDAR PERSONAS
    function validarPersonas() {

        if (personas.value === "") {
            personas.setCustomValidity("Selecciona la cantidad de personas.");
        } else {
            personas.setCustomValidity("");
        }
    }

    // VALIDAR SUCURSAL
    function validarSucursal() {

        if (sucursal.value === "") {
            sucursal.setCustomValidity("Selecciona una sucursal.");
        } else {
            sucursal.setCustomValidity("");
        }
    }

    // EVENTOS
    fecha.addEventListener("change", function() {
        validarFecha();
        validarHora();
    });

    hora.addEventListener("change", validarHora);
    personas.addEventListener("change", validarPersonas);
    sucursal.addEventListener("change", validarSucursal);

    // VALIDAR ANTES DE ENVIAR
    formulario.addEventListener("submit", function(e) {

        e.preventDefault();

        // Comprobar nuevamente todos los campos
        const nombreValido = validarNombre();

        validarFecha();
        validarHora();
        validarPersonas();
        validarSucursal();

        if (!nombreValido || !formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        // OBTENER DATOS
        const nombreValor = nombre.value.trim().replace(/\s+/g, " ");
        const fechaValor = fecha.value;
        const horaValor = hora.value;
        const personasValor = personas.value;
        const sucursalValor = sucursal.value;

        // CREAR MENSAJE
        const mensaje =
            "Hola, quiero reservar una mesa en Lora's Coffe.\n\n" +
            "Nombre: " + nombreValor + "\n" +
            "Fecha: " + fechaValor + "\n" +
            "Hora: " + horaValor + "\n" +
            "Personas: " + personasValor + "\n" +
            "Sucursal: " + sucursalValor;

        // ENVIAR A WHATSAPP
        const enlace =
            "https://wa.me/" + NUMERO_WHATSAPP +
            "?text=" + encodeURIComponent(mensaje);

        window.open(enlace, "_blank", "noopener,noreferrer");

    });

}