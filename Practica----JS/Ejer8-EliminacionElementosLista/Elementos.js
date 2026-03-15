function agregarTarea() {

    let input = document.getElementById("tarea");
    let texto = input.value;

    if (texto === "") {
        alert("Escribe una tarea");
        return;
    }

    let li = document.createElement("li");

    li.textContent = texto;

    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";

    botonEliminar.onclick = function () {
        li.remove();
    }

    li.appendChild(botonEliminar);

    document.getElementById("lista").appendChild(li);

    input.value = "";
}
