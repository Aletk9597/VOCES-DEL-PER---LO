let idiomaActual = "quechua";
const palabras = {

    quechua: [

        {
            es: "Hola",
            lengua: "Rimaykullayki",
            audio: "hola.mp3"
        },

        {
            es: "Gracias",
            lengua: "Sulpayki",
            audio: "gracias.mp3"
        },

        {
            es: "Buenos días",
            lengua: "Allin P'unchay",
            audio: "buenos dias.mp3"
        },

        {
            es: "Uno",
            lengua: "Huk",
            audio: "uno.mp3"
        },

        {
            es: "Dos",
            lengua: "Iskay",
            audio: "dos.mp3"
        }

    ],



    aymara: [

        {
            es: "Hola",
            lengua: "Kamisaraki",
            audio: "hola.mp3"
        },

        {
            es: "Gracias",
            lengua: "Yuspajarapxsma",
            audio: "gracias.mp3"
        },

        {
            es: "Uno",
            lengua: "Maya",
            audio: "uno.mp3"
        }

    ],



    ashaninka: [

        {
            es: "Hola",
            lengua: "Paba",
            audio: "hola.mp3"
        },

        {
            es: "Gracias",
            lengua: "Arioshi",
            audio: "gracias.mp3"
        }

    ],



    awajun: [

        {
            es: "Hola",
            lengua: "Shiig",
            audio: "hola.mp3"
        },

        {
            es: "Gracias",
            lengua: "Yusig",
            audio: "gracias.mp3"
        }

    ],



    shipibo: [

        {
            es: "Hola",
            lengua: "Jakon",
            audio: "hola.mp3"
        },

        {
            es: "Gracias",
            lengua: "Tanx",
            audio: "gracias.mp3"
        }

    ]


};

function cargarDiccionario() {


    let contenedor =
        document.getElementById("contenedorDiccionario");


    contenedor.innerHTML = "";


    palabras[idiomaActual].forEach(p => {


        contenedor.innerHTML += `


<div class="col-md-4">


<div class="tarjetaDiccionario">


<h3>
${p.lengua}
</h3>


<h5>
${p.es}
</h5>


<button 
class="btn btnAudio"
onclick="escuchar('${p.audio}')">

🔊 Escuchar

</button>


</div>


</div>


`;


    });


}

function cambiarIdioma(idioma) {

    idiomaActual = idioma;

    cargarDiccionario();


    if (typeof palabraAprendida === "function") {

        palabraAprendida();

    }

}

document
    .getElementById("buscador")
    .addEventListener("keyup", function () {


        let texto = this.value.toLowerCase();


        document
            .querySelectorAll(".tarjetaDiccionario")
            .forEach(card => {


                if (card.innerText.toLowerCase().includes(texto)) {

                    card.parentElement.style.display = "block";

                } else {

                    card.parentElement.style.display = "none";

                }


            });


    });

function escuchar(audio) {

    let sonido =
        new Audio("../assets/audios/" + audio);


    sonido.play();
}

document.addEventListener(
    "DOMContentLoaded",
    () => {

        cargarDiccionario();

    });