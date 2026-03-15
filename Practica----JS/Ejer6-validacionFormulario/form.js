document.getElementById("formulario").addEventListener("submit", function (event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let edad = document.getElementById("edad").value;

    if (nombre === "" || correo === "" || edad === "") {
        document.getElementById("mensaje").innerText = "Debe completar todos los campos";
    }else{
        document.getElementById("mensaje").innerText = "Formulario enviado correctamente";

        document.getElementById("formulario").reset();
    }

});