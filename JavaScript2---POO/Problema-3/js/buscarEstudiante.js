function buscarEstudiante(nombre) {

    for (let estudiante of estudiantes) {
        if (estudiante.getNombre() == nombre) {
            return estudiante;
        }
    }

    return null;
}

function consultarEstudiante() {

    let nombre = document.getElementById("nombre").value;

    let estudiante = buscarEstudiante(nombre);

    if (!estudiante) {
        document.getElementById("resultado").innerText = "Estudiante no encontrado";
        return;
    }

    document.getElementById("resultado").innerText =
        "Nombre: " + estudiante.getNombre() +
        " | Programa: " + estudiante.getPrograma() +
        " | Nota: " + estudiante.getNota() +
        " | Estado: " + estudiante.estado();


    document.getElementById("nombre").value = "";
    document.getElementById("programa").value = "";
    document.getElementById("nota").value = ""; 
}