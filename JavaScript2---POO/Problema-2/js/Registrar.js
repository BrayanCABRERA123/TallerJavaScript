let productos = [];

function Registrar(){

    let nombre = document.getElementById("nombre").value;
    let precio = document.getElementById("precio").value;
    let cantidad = document.getElementById("cantidad").value;

    let nuevoProducto = new Producto(nombre, precio, cantidad);

    productos.push(nuevoProducto);


    document.getElementById("resultado").innerText = "Producto registrado: " + nombre;
    document.getElementById("").value = "";
}

function buscarProducto(nombre) {

    for (let producto of productos) {
        if (producto.getNombre() == nombre) {
            return producto;
        }
    }

    return null;
}