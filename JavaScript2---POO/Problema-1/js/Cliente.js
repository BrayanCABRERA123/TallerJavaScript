let cuentas = [];

function crearCuenta() {

    let titular = document.getElementById("titular").value;
    let numero = document.getElementById("numero").value;
    let saldo = parseFloat(document.getElementById("saldo").value);

    let nuevaCuenta = new CuentaBancaria(titular, numero, saldo);

    cuentas.push(nuevaCuenta);

    document.getElementById("resultado").innerText =
        "Cuenta creada para " + titular;

    if (saldo < 0) {
        document.getElementById("resultado").innerText =
            "No se puede crear una cuenta con saldo negativo";
        return;
    }

    document.getElementById("titular").value = "";
    document.getElementById("numero").value = "";
    document.getElementById("saldo").value = "";

    
}


function buscarCuenta(numero) {

    for (let cuenta of cuentas) {
        if (cuenta.getNumeroCuenta() == numero) {
            return cuenta;
        }
    }

    return null;
}