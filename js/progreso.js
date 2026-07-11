//================================
// SISTEMA DE PROGRESO
// VOCES DEL PERÚ
//================================


let progreso = {

    puntos: 0,

    audios: 0,

    juegosGanados: 0,

    palabras: 0,

    logros: []

};



// cargar datos guardados

function cargarProgreso() {


    let datos = localStorage.getItem("progresoVoces");


    if (datos) {

        progreso = JSON.parse(datos);

    }


}



function guardarProgreso() {

    localStorage.setItem(
        "progresoVoces",
        JSON.stringify(progreso)
    );

}



//================================
// SUMAR PUNTOS
//================================


function sumarPuntos(cantidad) {


    progreso.puntos += cantidad;


    guardarProgreso();


    actualizarLogros();


}



//================================
// AUDIO ESCUCHADO
//================================


function audioEscuchado() {


    progreso.audios++;


    sumarPuntos(5);


}



//================================
// PALABRA APRENDIDA
//================================


function palabraAprendida() {


    progreso.palabras++;


    sumarPuntos(3);


}



//================================
// JUEGO COMPLETADO
//================================


function juegoGanado() {


    progreso.juegosGanados++;


    sumarPuntos(20);


}



//================================
// LOGROS
//================================


function actualizarLogros() {


    if (
        progreso.audios >= 3 &&
        !progreso.logros.includes("Primer Paso")
    ) {

        progreso.logros.push("Primer Paso");

    }



    if (
        progreso.juegosGanados >= 1 &&
        !progreso.logros.includes("Memoria Activa")
    ) {

        progreso.logros.push("Memoria Activa");

    }



    if (
        progreso.palabras >= 10 &&
        !progreso.logros.includes("Explorador Cultural")
    ) {

        progreso.logros.push("Explorador Cultural");

    }



    guardarProgreso();


}



//================================
// NIVEL
//================================


function obtenerNivel() {


    if (progreso.puntos >= 100) {

        return "Maestro Lingüista";

    }


    if (progreso.puntos >= 50) {

        return "Explorador Cultural";

    }


    return "Principiante";


}



document.addEventListener(
    "DOMContentLoaded",
    () => {

        cargarProgreso();

    });