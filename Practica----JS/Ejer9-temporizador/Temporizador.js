let segundos = 0;
let intervalo = null;

function iniciar() {

    if (intervalo === null) {

        intervalo = setInterval(function () {

            segundos++;
            document.getElementById("tiempo").textContent = segundos;

        }, 1000);

    }

}

function detener() {

    clearInterval(intervalo);
    intervalo = null;

}

function reiniciar() {

    clearInterval(intervalo);
    intervalo = null;

    segundos = 0;

    document.getElementById("tiempo").textContent = segundos;

}