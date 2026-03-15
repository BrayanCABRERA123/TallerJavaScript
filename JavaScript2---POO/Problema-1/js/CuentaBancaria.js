
class CuentaBancaria {
    #titular;
    #numeroCuenta;
    #saldo;

    constructor(titular, numeroCuenta, saldo) {
        this.#titular = titular;
        this.#numeroCuenta = numeroCuenta;
        this.#saldo = saldo;

    }

    getNumeroCuenta() {
        return this.#numeroCuenta;
    }

    getTitular() {
        return this.#titular;
    }

    depositar(cantidad) {
        this.#saldo = this.#saldo + cantidad;
        if (cantidad<0){
            return "Estas ingresando numeros negativos, intenta nuevamente"
        }else{
            return "Depositaste " + cantidad + ". Saldo actual: " + this.#saldo;

        }
        

    }

    retirar(cantidad) {
        if (cantidad > this.#saldo) {
            return ("cantidad insuficiente, tu saldo es de: " + this.#saldo)
        } else {
            this.#saldo = this.#saldo - cantidad;
            return ("Retiraste " + cantidad + " exitosamente, saldo disponible: " + this.#saldo)

        }

    }

    verSaldo() {
        return ("El saldo que tienes es: " + this.#saldo)
    }

}



