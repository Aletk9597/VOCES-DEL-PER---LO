document.addEventListener("DOMContentLoaded", () => {

    cargarProgreso();

});


function cargarProgreso() {


    // Obtener puntos guardados desde juegos.js

    let puntos =
        localStorage.getItem("puntosVoces");


    if (!puntos) {

        puntos = 0;

    }


    puntos = parseInt(puntos);



    const textoPuntos =
        document.getElementById("puntosUsuario");


    if (textoPuntos) {

        textoPuntos.textContent = puntos;

    }



    let nivel = "Principiante";

    let porcentaje = 0;



    if (puntos >= 50) {

        nivel = "🌱 Aprendiz Cultural";

    }


    if (puntos >= 100) {

        nivel = "📚 Explorador de Lenguas";

    }


    if (puntos >= 150) {

        nivel = "🏆 Guardián de Voces";

    }



    porcentaje =
        Math.min(
            (puntos / 200) * 100,
            100
        );




    const textoNivel =
        document.getElementById("nivelUsuario");


    if (textoNivel) {

        textoNivel.textContent =
            nivel;

    }



    const barra =
        document.getElementById("barraProgreso");


    if (barra) {

        barra.style.width =
            porcentaje + "%";


        barra.textContent =
            Math.round(porcentaje) + "%";

    }



    actualizarLogros(puntos);



}




function actualizarLogros(puntos) {



    const logros =
        document.querySelectorAll(".logroCard");



    if (!logros.length)
        return;



    // Primer logro

    desbloquear(logros[0]);



    // Memoria Activa

    if (puntos >= 20) {

        desbloquear(logros[1]);

    }



    // Escritor Andino

    if (puntos >= 50) {

        desbloquear(logros[2]);

    }



    // Maestro Lingüista

    if (puntos >= 100) {

        desbloquear(logros[3]);

    }



    // Explorador Cultural

    if (puntos >= 150) {

        desbloquear(logros[4]);

    }



    // Jugador Experto

    if (puntos >= 200) {

        desbloquear(logros[5]);

    }


}

function desbloquear(elemento) {


    if (!elemento)
        return;


    elemento.classList.remove(
        "bloqueado"
    );


    elemento.classList.add(
        "desbloqueado"
    );


}