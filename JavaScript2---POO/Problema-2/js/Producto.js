class Producto{
    #nombre;
    #precio;
    #cantidad;

    constructor(nombre, precio, cantidad){
        this.#nombre= nombre;
        this.#precio= precio;
        this.#cantidad= cantidad;
    }

    getNombre() {
        return this.#nombre;
    }

    getPrecio() {
        return this.#precio;
    }

    getCantidad() {
        return this.#cantidad;
    }

    valorInventario() {
        return this.#precio * this.#cantidad;
    }
}