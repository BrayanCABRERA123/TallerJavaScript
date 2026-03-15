function consultarProducto() {

    let nombre = document.getElementById("nombre").value;

    let producto = buscarProducto(nombre);

    if (!producto) {
        document.getElementById("resultado").innerText = "Producto no encontrado";
        return;
    }

    document.getElementById("resultado").innerText =
        "Producto: " + producto.getNombre() +
        " Precio: " + producto.getPrecio() +
        " Cantidad: " + producto.getCantidad();
}