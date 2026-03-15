let libros = [];

function registrarLibro() {

    let titulo = document.getElementById("titulo").value;
    let autor = document.getElementById("autor").value;

    let libro = new Libro(titulo, autor);

    libros.push(libro);

    document.getElementById("resultado").innerText =
        "Libro registrado: " + titulo;

}

function buscarLibro(titulo) {

    for (let libro of libros) {

        if (libro.titulo == titulo) {
            return libro;
        }

    }

    return null;

}

function prestarLibro() {

    let titulo = document.getElementById("titulo").value;

    let libro = buscarLibro(titulo);

    if (!libro) {
        document.getElementById("resultado").innerText =
            "Libro no encontrado";
        return;
    }

    document.getElementById("resultado").innerText =
        libro.prestar();

}

function devolverLibro() {

    let titulo = document.getElementById("titulo").value;

    let libro = buscarLibro(titulo);

    if (!libro) {
        document.getElementById("resultado").innerText =
            "Libro no encontrado";
        return;
    }

    document.getElementById("resultado").innerText =
        libro.devolver();

}

function consultarLibro() {

    let titulo = document.getElementById("titulo").value;

    let libro = buscarLibro(titulo);

    if (!libro) {
        document.getElementById("resultado").innerText =
            "Libro no encontrado";
        return;
    }

    document.getElementById("resultado").innerText =
        "Título: " + libro.titulo +
        " | Autor: " + libro.autor +
        " | Estado: " + libro.estado();

}