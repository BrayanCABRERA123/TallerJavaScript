function calcularInventario() {

    let total = 0;

    for (let producto of productos) {
        total += producto.valorInventario();
    }

    document.getElementById("resultado").innerText =
        "Valor total del inventario: " + total;
}