function color(){
    document.getElementById("rojo").addEventListener("click", function () {
        document.body.style.backgroundColor = "red";
        document.body.style.color ="white";
    });

    document.getElementById("azul").addEventListener("click", function () {
        document.body.style.backgroundColor = "blue";
    });

    document.getElementById("verde").addEventListener("click", function () {
        document.body.style.backgroundColor = "green";
    });

}