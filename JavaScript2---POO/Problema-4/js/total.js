function mostrarTotal() {

    let total = 0;

    for (let producto of carrito) {
        total += producto.getPrecio();
    }

    document.getElementById("total").innerText =
        "Total: $" + total;
}