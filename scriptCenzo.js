let botonCenzontle = document.getElementById("boton-audio-cenzontle");
let audioCenzontle = new Audio("vozcenzontle.mp3");
let reproduciendo = false;

botonCenzontle.addEventListener("click", function() {
    if (reproduciendo === false) {
        audioCenzontle.play();
        botonCenzontle.textContent = "Pausar";
        reproduciendo = true;
    } else {
        audioCenzontle.pause();
        botonCenzontle.textContent = "Escúchalo";
        reproduciendo = false;
    }
});

