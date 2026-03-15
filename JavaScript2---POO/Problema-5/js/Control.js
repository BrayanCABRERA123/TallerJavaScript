let vehiculos = [];

function registrarVehiculo() {

    let placa = document.getElementById("placa").value;

    let vehiculo = new Vehiculo(placa);

    vehiculos.push(vehiculo);

    document.getElementById("resultado").innerText =
        "Vehículo registrado: " + placa;

    document.getElementById("placa").value = "";
}

function buscarVehiculo(placa) {

    for (let v of vehiculos) {

        if (v.placa == placa) {
            return v;
        }

    }

    return null;
}