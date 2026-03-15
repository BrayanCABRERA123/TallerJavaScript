let carrito = [];

function agregarProducto() {

    let nombre = document.getElementById("nombre").value;
    let precio = parseFloat(document.getElementById("precio").value);

    if (nombre === "" || isNaN(precio)) {
        document.getElementById("resultado").innerText =
            "Debe ingresar nombre y precio";
        return;
    }

    let producto = new Producto(nombre, precio);

    carrito.push(producto);


    mostrarCarrito();
    mostrarTotal();

    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
}