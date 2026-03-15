function mostrarCarrito() {

    let lista = document.getElementById("listaProductos");

    lista.innerHTML = "";

    let total = 0;

    carrito.forEach((producto, index) => {

        total += producto.precio;

        let item = document.createElement("li");

        item.innerHTML =
            producto.getNombre() + " - $" + producto.getPrecio() +
            " <button onclick='eliminarProducto(" + index + ")'>Eliminar</button>";

        lista.appendChild(item);

    });

    document.getElementById("total").innerText =
        "Total: $" + total;
}       