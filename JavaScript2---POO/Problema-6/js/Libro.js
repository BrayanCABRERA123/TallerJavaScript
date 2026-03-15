class Libro {

    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
        this.disponible = true;
    }

    prestar() {

        if (!this.disponible) {
            return "El libro ya está prestado";
        }

        this.disponible = false;

        return "Libro prestado correctamente";
    }

    devolver() {

        this.disponible = true;

        return "Libro devuelto correctamente";
    }

    estado() {

        if (this.disponible) {
            return "Disponible";
        } else {
            return "Prestado";
        }

    }

}