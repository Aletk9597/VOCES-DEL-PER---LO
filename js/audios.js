//======================================
// VARIABLES
//======================================

let audioActual = null;
let botonActual = null;
let escuchados = 0;

//======================================
// PALABRAS POR IDIOMA
//======================================

const idiomas = {

    quechua: [
        ["Rimaykullayki", "Hola", "hola.mp3"],
        ["Allin P'unchay", "Buenos días", "buenos dias.mp3"],
        ["Sulpayki", "Gracias", "gracias.mp3"],
        ["Huk", "Uno", "uno.mp3"],
        ["Iskay", "Dos", "dos.mp3"],
        ["Kimsa", "Tres", "tres.mp3"]
    ],

    aymara: [
        ["Kamisaraki", "Hola", "kamisaraki.mp3"],
        ["Waliki", "Buenos días", "Waliki.mp3"],
        ["Yuspajarapxsma", "Gracias", "Yuspajarapxsma.mp3"],
        ["Maya", "Uno", "Maya.mp3"],
        ["Paya", "Dos", "Paya.mp3"],
        ["Kimsa", "Tres", "Kimsa.mp3"]
    ],

    ashaninka: [
        ["Paba", "Hola", "Paba.mp3"],
        ["Kameetsa", "Buenos días", "Kameetsa.mp3"],
        ["Arioshi", "Gracias", "Arioshi.mp3"],
        ["Aparo", "Uno", "Aparo.mp3"],
        ["Apite", "Dos", "Apite.mp3"],
        ["Maba", "Tres", "Maba.mp3"]
    ],

    awajun: [
        ["Shiig", "Hola", "Shiig.mp3"],
        ["Bakita", "Buenos días", "Bakita.mp3"],
        ["Yusig", "Gracias", "Yusig.mp3"],
        ["Makichik", "Uno", "Makichik.mp3"],
        ["Jimi", "Dos", "Jimi.mp3"],
        ["Kampatum", "Tres", "Kampatum.mp3"]
    ],

    shipibo: [
        ["Jakon", "Hola", "Jakon.mp3"],
        ["Jakon Nete", "Buenos días", "Jakon Nete.mp3"],
        ["Tanx", "Gracias", "Tanx.mp3"],
        ["Westiora", "Uno", "Westiora.mp3"],
        ["Rabé", "Dos", "Rabé.mp3"],
        ["Kimisha", "Tres", "Kimisha.mp3"]
    ]

};

//======================================
// INICIO
//======================================

document.addEventListener("DOMContentLoaded", () => {

    cargarDatos();

    iniciarAudios();

    seleccionarIdioma();

    cargarIdioma("quechua");

});

//======================================
// BOTONES
//======================================

function iniciarAudios() {

    const tarjetas = document.querySelectorAll(".cardAudio");

    tarjetas.forEach((tarjeta) => {

        const boton = tarjeta.querySelector("button");

        boton.addEventListener("click", () => {

            reproducirAudio(tarjeta, boton);

        });

    });

}

//======================================
// REPRODUCIR
//======================================

function reproducirAudio(tarjeta, boton) {

    const audio = tarjeta.querySelector("audio");

    if (audioActual && audioActual !== audio) {

        audioActual.pause();
        audioActual.currentTime = 0;

    }

    if (botonActual && botonActual !== boton) {

        botonActual.innerHTML =
            '<i class="fa-solid fa-play"></i> Escuchar';

        botonActual.closest(".cardAudio")
            .classList.remove("reproduciendo");

    }

    audio.load();

    audio.play();

    audioActual = audio;

    botonActual = boton;

    boton.innerHTML =
        '<i class="fa-solid fa-pause"></i> Reproduciendo';

    tarjeta.classList.add("reproduciendo");

    aumentarContador();

    audio.onended = () => {

        boton.innerHTML =
            '<i class="fa-solid fa-play"></i> Escuchar';

        tarjeta.classList.remove("reproduciendo");

    };

}

//======================================
// CAMBIAR IDIOMA
//======================================

function seleccionarIdioma() {

    const botones = document.querySelectorAll(".lenguaAudio");

    botones.forEach((boton) => {

        boton.addEventListener("click", () => {

            botones.forEach(b => b.classList.remove("activa"));

            boton.classList.add("activa");

            cargarIdioma(boton.dataset.lengua);

        });

    });

}

//======================================
// CARGAR TARJETAS
//======================================

function cargarIdioma(idioma) {

    const datos = idiomas[idioma];

    if (!datos) return;

    const tarjetas = document.querySelectorAll(".cardAudio");

    tarjetas.forEach((tarjeta, i) => {

        tarjeta.querySelector("h3").textContent = datos[i][0];

        tarjeta.querySelector(".traduccion").textContent = datos[i][1];

        tarjeta.querySelector(".idioma").textContent =
            idioma.charAt(0).toUpperCase() + idioma.slice(1);

        const audio = tarjeta.querySelector("audio");

        audio.src = "../assets/audios/" + datos[i][2];

        audio.load();

    });

}

function aumentarContador(){

    escuchados++;

    document.getElementById("contadorAudios").textContent = escuchados;


    if(typeof audioEscuchado === "function"){

        audioEscuchado();

    }


}

function guardarDatos() {

    localStorage.setItem("audiosEscuchados", escuchados);

}

function cargarDatos() {

    const dato = localStorage.getItem("audiosEscuchados");

    if (dato) {

        escuchados = parseInt(dato);

        document.getElementById("contadorAudios").textContent = escuchados;

    }

}

