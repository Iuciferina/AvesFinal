let botonGorrion = document.getElementById("boton-audio-gorrion");
let audioGorrion = new Audio("vozgorrion.mp3");
let reproduciendo = false;

botonGorrion.addEventListener("click", function() {
    if (reproduciendo === false) {
        audioGorrion.play();
        botonGorrion.textContent = "Pausar";
        reproduciendo = true;
    } else {
        audioGorrion.pause();
        botonGorrion.textContent = "Escúchalo";
        reproduciendo = false;
    }
});

