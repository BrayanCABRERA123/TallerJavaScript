function acelerarVehiculo() {

    let placa = document.getElementById("placa").value;
    let cantidad = parseInt(document.getElementById("velocidad").value);

    let vehiculo = buscarVehiculo(placa);

    if (!vehiculo) {
        document.getElementById("resultado").innerText =
            "Vehículo no encontrado";
        return;
    }

    vehiculo.acelerar(cantidad);

    document.getElementById("resultado").innerText =
        vehiculo.estado();
}