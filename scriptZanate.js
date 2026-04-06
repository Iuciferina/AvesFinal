let botonZanate = document.getElementById("boton-audio-zanate");
let audioZanate = new Audio("sonidozanate.mp3");
let reproduciendo = false;

botonZanate.addEventListener("click", function() {
    if (reproduciendo === false) {
        audioZanate.play();
        botonZanate.textContent = "Pausar";
        reproduciendo = true;
    } else {
        audioZanate.pause();
        botonZanate.textContent = "Escúchalo";
        reproduciendo = false;
    }
});