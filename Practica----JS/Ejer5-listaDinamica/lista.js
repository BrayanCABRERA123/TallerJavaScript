function lista(){
    const texto = document.getElementById("Escribir").value;

    const nuevoElemento = document.createElement("li");

    nuevoElemento.innerText = texto;

    document.getElementById("lista").appendChild(nuevoElemento);
}