function verSaldo() {

    let numero = document.getElementById("numero").value;

    let cuenta = buscarCuenta(numero);

    if (!cuenta) {
        document.getElementById("resultado").innerText = "Cuenta no encontrada";
        return;
    }

    

    document.getElementById("resultado").innerText = cuenta.verSaldo();

    document.getElementById("resultado").innerText =
        "Titular: " + cuenta.getTitular() +
        " | " + cuenta.verSaldo();
}