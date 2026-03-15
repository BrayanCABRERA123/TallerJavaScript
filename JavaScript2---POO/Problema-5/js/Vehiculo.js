class Vehiculo {

    constructor(placa) {
        this.placa = placa;
        this.velocidad = 0;
    }

    acelerar(cantidad) {
        this.velocidad += cantidad;
    }

    frenar(cantidad) {
        this.velocidad -= cantidad;

        if (this.velocidad < 0) {
            this.velocidad = 0;
        }
    }

    estado() {
        return "Vehículo " + this.placa + " velocidad: " + this.velocidad + " km/h";
    }

}