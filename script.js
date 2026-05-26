function mostrarMensaje() {
    document.getElementById("mensaje").textContent =
        "Bienvenido a Libertad Tech. Usa la tecnología para aprender y crear nuevas oportunidades.";
}
function validarFormulario() {
    var nombre = document.getElementById("nombre").value;
    var email = document.getElementById("email").value;
    var mensaje = document.getElementById("mensajeContacto").value;
    var resultado = document.getElementById("resultadoFormulario");

    if (nombre === "" || email === "" || mensaje === "") {
        resultado.textContent = "Por favor completa todos los campos.";
    } else {
        resultado.textContent = "Gracias por comunicarte con Libertad Tech.";
    }
}