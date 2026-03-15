class Estudiante {

    #nombre;
    #programa;
    #nota;

    constructor(nombre, programa, nota) {
        this.#nombre = nombre;
        this.#programa = programa;
        this.#nota = nota;
    }

    getNombre() {
        return this.#nombre;
    }

    getPrograma() {
        return this.#programa;
    }

    getNota() {
        return this.#nota;
    }

    estado() {
        if (this.#nota >= 3) {
            return "Aprobó";
        } else {
            return "No aprobó";
        }
    }

}