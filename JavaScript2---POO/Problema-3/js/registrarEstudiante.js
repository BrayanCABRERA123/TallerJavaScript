let estudiantes =[];

function registrarEstudiante() {

    let nombre = document.getElementById("nombre").value;
    let programa = document.getElementById("programa").value;
    let nota = parseFloat(document.getElementById("nota").value);

    let nuevoEstudiante = new Estudiante(nombre, programa, nota);

    estudiantes.push(nuevoEstudiante);

    document.getElementById("resultado").innerText =
        "Estudiante registrado: " + nombre;

    document.getElementById("nombre")

    document.getElementById("nombre").value = "";
    document.getElementById("programa").value = "";
    document.getElementById("nota").value = "";
}