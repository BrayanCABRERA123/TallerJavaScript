function mostrarSuma(){
    var nume1 = document.getElementById("num1").value;
    var nume2 = document.getElementById("num2").value;

    var suma =Number(nume1) + Number (nume2);

    document.getElementById("resultado").innerText = "Resultado: " + suma;
}