function retirar() {

    let numero = document.getElementById("numero").value;
    let cantidad = parseFloat(document.getElementById("cantidad").value);

    let cuenta = buscarCuenta(numero);

    if (!cuenta) {
        document.getElementById("resultado").innerText = "Cuenta no encontrada";
        return;
    }

    let mensaje = cuenta.retirar(cantidad);

    document.getElementById("resultado").innerText = mensaje;

    document.getElementById("cantidad").value = "";
}