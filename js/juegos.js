const idiomasJuego = {

    quechua: [

        {
            palabra: "Rimaykullayki",
            significado: "Hola"
        },

        {
            palabra: "Sulpayki",
            significado: "Gracias"
        },

        {
            palabra: "Allin P'unchay",
            significado: "Buenos días"
        },

        {
            palabra: "Huk",
            significado: "Uno"
        },

        {
            palabra: "Iskay",
            significado: "Dos"
        },

        {
            palabra: "Puka",
            significado: "Rojo"
        }

    ],


    aymara: [

        {
            palabra: "Kamisaraki",
            significado: "Hola"
        },

        {
            palabra: "Yuspajarapxsma",
            significado: "Gracias"
        },

        {
            palabra: "Aski uru",
            significado: "Buenos días"
        },

        {
            palabra: "Maya",
            significado: "Uno"
        },

        {
            palabra: "Paya",
            significado: "Dos"
        },

        {
            palabra: "Wila",
            significado: "Rojo"
        }

    ],



    ashaninka: [

        {
            palabra: "Paita",
            significado: "Hola"
        },

        {
            palabra: "Pasonki",
            significado: "Gracias"
        },

        {
            palabra: "Kametsa",
            significado: "Bueno"
        },

        {
            palabra: "Aparo",
            significado: "Uno"
        },

        {
            palabra: "Apiteti",
            significado: "Dos"
        },

        {
            palabra: "Kityonkari",
            significado: "Rojo"
        }

    ],



    awajun: [

        {
            palabra: "Shiig",
            significado: "Hola"
        },

        {
            palabra: "Yusparin",
            significado: "Gracias"
        },

        {
            palabra: "Yamai",
            significado: "Buenos días"
        },

        {
            palabra: "Makichik",
            significado: "Uno"
        },

        {
            palabra: "Jimi",
            significado: "Dos"
        },

        {
            palabra: "Puka",
            significado: "Rojo"
        }

    ],




    shipibo: [

        {
            palabra: "Jakon",
            significado: "Hola"
        },

        {
            palabra: "Pasonki",
            significado: "Gracias"
        },

        {
            palabra: "Jakon nete",
            significado: "Buenos días"
        },

        {
            palabra: "Westiora",
            significado: "Uno"
        },

        {
            palabra: "Rabe",
            significado: "Dos"
        },

        {
            palabra: "Joni",
            significado: "Rojo"
        }

    ]

};


let idiomaActual = "quechua";
let puntosJugador =
    parseInt(localStorage.getItem("puntosVoces")) || 0;
let juegosCompletados =
    parseInt(localStorage.getItem("juegosVoces")) || 0;

function actualizarJugador() {


    localStorage.setItem(
        "puntosVoces",
        puntosJugador
    );


    localStorage.setItem(
        "juegosVoces",
        juegosCompletados
    );


}

function sumarPuntos(cantidad) {


    puntosJugador += cantidad;


    actualizarJugador();


}


function cambiarIdiomaJuego(idioma) {


    if (idiomasJuego[idioma]) {


        idiomaActual = idioma;



        let nombre =
            idioma.charAt(0).toUpperCase()
            +
            idioma.slice(1);



        const texto =
            document.getElementById(
                "lenguaSeleccionada"
            );



        if (texto) {

            texto.textContent =
                nombre;

        }



        mostrarMensajeJuego(

            "🌎 Lengua seleccionada: "
            + nombre

        );


    }


}


function mostrarMensajeJuego(texto) {


    const zona =
        document.getElementById("zonaJuego");


    const mensaje =
        document.createElement("div");


    mensaje.className =
        "alert alert-info mt-3";


    mensaje.innerHTML = texto;


    zona.prepend(mensaje);


}


function iniciarMemoria() {


    const zona =
        document.getElementById("zonaJuego");


    zona.innerHTML = "";



    let palabras =
        [...idiomasJuego[idiomaActual]]
            .sort(() => Math.random() - 0.5)
            .slice(0, 4);



    zona.innerHTML = `

        <div class="juegoActivo">

            <h3>
            🧠 Memoria de palabras
            </h3>


            <p>
            Une la palabra con su significado
            </p>


            <div class="row g-3" id="tableroMemoria">

            </div>


            <h5 class="mt-4">
            ⭐ Puntos:
            <span id="puntosJuego">
            ${puntosJugador}
            </span>
            </h5>


        </div>

    `;



    let tablero =
        document.getElementById(
            "tableroMemoria"
        );



    let cartas = [];



    palabras.forEach(p => {


        cartas.push({
            texto: p.palabra,
            tipo: "palabra"
        });



        cartas.push({
            texto: p.significado,
            tipo: "significado"
        });


    });



    cartas.sort(
        () => Math.random() - 0.5
    );

    let primera = null;
    let bloqueo = false;
    let parejasEncontradas = 0;

    cartas.forEach(carta => {


        let div =
            document.createElement("div");

        div.className =
            "col-md-3";

        div.innerHTML = `

            <div class="cartaJuego">

                ?

            </div>

        `;

        div.onclick = function () {

            if (bloqueo) return;

            this.innerHTML =
                carta.texto;

            if (!primera) {

                primera = {
                    elemento: this,
                    carta: carta
                };
            }

            else {

                bloqueo = true;



                if (

                    primera.carta.tipo
                    !==
                    carta.tipo

                    &&

                    primera.carta.texto
                    ===
                    buscarPareja(
                        primera.carta
                    )

                ) {

                    sumarPuntos(10);
                    actualizarJugador();
                    mostrarMensajeJuego(
                        "✅ Pareja correcta +10 puntos"
                    );

                }
                parejasEncontradas++;


                if (parejasEncontradas === palabras.length) {


                    juegosCompletados++;


                    actualizarJugador();


                    mostrarMensajeJuego(
                        "🏆 ¡Completaste Memoria!"
                    );


                }

                else {


                    setTimeout(() => {


                        primera.elemento.innerHTML = "?";

                        div.innerHTML = "?";


                        bloqueo = false;


                    }, 800);



                }



                primera = null;


            }



        };


        tablero.appendChild(div);



    });



}

function buscarPareja(carta) {


    let lista =
        idiomasJuego[idiomaActual];



    let encontrado =
        lista.find(p =>

            p.palabra === carta.texto

            ||

            p.significado === carta.texto

        );


    if (!encontrado)
        return "";



    return carta.tipo === "palabra"

        ?

        encontrado.palabra

        :

        encontrado.significado;


}

function iniciarCompletar() {


    const zona =
        document.getElementById("zonaJuego");


    zona.innerHTML = "";



    let lista =
        [...idiomasJuego[idiomaActual]]
            .sort(() => Math.random() - 0.5);



    let palabra =
        lista[0];



    let palabraOculta =
        ocultarPalabra(
            palabra.palabra
        );



    zona.innerHTML = `

    <div class="juegoActivo">

        <h3>
        ✍ Completa la palabra
        </h3>


        <p>
        Idioma: 
        <strong>
        ${idiomaActual}
        </strong>
        </p>


        <h2 class="mt-4">
        ${palabraOculta}
        </h2>



        <input 
        type="text"
        id="respuestaPalabra"
        class="form-control mt-3"
        placeholder="Escribe la palabra completa">


        <button 
        class="btn btnOpcion mt-3"
        onclick="verificarPalabra('${palabra.palabra}')">

        Verificar

        </button>


        <div id="resultadoJuego"
        class="mt-3">

        </div>


    </div>

    `;



}

function ocultarPalabra(texto) {


    let letras =
        texto.split("");



    for (let i = 0; i < letras.length; i++) {


        if (i % 2 === 0
            &&
            letras[i] !== " ") {


            letras[i] = "_";


        }


    }


    return letras.join("");

}

function verificarPalabra(correcta) {


    let respuesta =
        document.getElementById(
            "respuestaPalabra"
        ).value;

    let resultado =
        document.getElementById(
            "resultadoJuego"
        );

    if (
        respuesta.toLowerCase()
        ===
        correcta.toLowerCase()

    ) {


        sumarPuntos(15);


        resultado.innerHTML = `

        <div class="alert alert-success">

        🎉 Correcto +15 puntos

        </div>

        `;


        juegosCompletados++;

        actualizarJugador();



    }


    else {


        resultado.innerHTML = `

        <div class="alert alert-danger">

        ❌ Incorrecto.
        La respuesta era:
        <strong>
        ${correcta}
        </strong>

        </div>

        `;


    }



    actualizarProgreso();



}


function iniciarTrivia() {


    const zona =
        document.getElementById(
            "zonaJuego"
        );



    zona.innerHTML = "";



    let preguntas = [


        {

            pregunta:
                "¿Cuál es una lengua originaria del Perú?",

            opciones: [
                "Quechua",
                "Francés",
                "Inglés"
            ],

            correcta:
                "Quechua"

        },


        {

            pregunta:
                "¿Qué significa Sulpayki?",

            opciones: [
                "Gracias",
                "Hola",
                "Casa"
            ],

            correcta:
                "Gracias"

        },


        {

            pregunta:
                "¿En qué región tiene gran presencia el Aimara?",

            opciones: [
                "Puno",
                "Piura",
                "Loreto"
            ],

            correcta:
                "Puno"

        },


        {

            pregunta:
                "¿Cuántas lenguas originarias existen aproximadamente en Perú?",

            opciones: [
                "Más de 40",
                "Solo 5",
                "Ninguna"
            ],

            correcta:
                "Más de 40"

        }


    ];

    let posicion = 0;
    let puntosTrivia = 0;

    mostrarPregunta();

    function mostrarPregunta() {



        if (posicion >= preguntas.length) {



            sumarPuntos(puntosTrivia);



            juegosCompletados++;


            actualizarJugador();



            zona.innerHTML = `

            <div class="alert alert-success">

            🏆 Trivia terminada


            <br>

            Puntos obtenidos:
            ${puntosTrivia}


            </div>


            `;


            actualizarProgreso();


            return;


        }


        let p =
            preguntas[posicion];



        zona.innerHTML = `


        <div class="juegoActivo">


            <h3>
            🏆 Trivia Cultural
            </h3>


            <h4 class="mt-4">

            ${p.pregunta}

            </h4>



            <div class="mt-4">


            ${p.opciones.map(opcion => `

                <button 
                class="btn btnOpcion w-100 mt-2"
                onclick="responderTrivia(
                '${opcion}',
                '${p.correcta}'
                )">

                ${opcion}

                </button>


                `).join("")
            }


            </div>


        </div>

        `;



    }

    window.responderTrivia =
        function (respuesta, correcta) {



            if (
                respuesta === correcta
            ) {


                puntosTrivia += 10;


                mostrarMensajeJuego(
                    "✅ Respuesta correcta +10"
                );


            }

            else {


                mostrarMensajeJuego(
                    "❌ Respuesta incorrecta"
                );


            }



            posicion++;


            setTimeout(
                mostrarPregunta,
                700
            );



        }



}

function actualizarProgreso() {


    let nivel =
        document.getElementById(
            "nivelJugador"
        );



    let barra =
        document.getElementById(
            "barraJuego"
        );



    let porcentaje =
        puntosJugador;



    if (barra) {


        if (porcentaje > 100)
            porcentaje = 100;



        barra.style.width =
            porcentaje + "%";


        barra.innerHTML =
            porcentaje + "%";


    }




    if (nivel) {



        if (puntosJugador < 50) {


            nivel.innerHTML =
                "🌱 Aprendiz de palabras";


        }


        else if (
            puntosJugador < 150) {


            nivel.innerHTML =
                "📚 Explorador cultural";


        }


        else {


            nivel.innerHTML =
                "🏆 Guardián de lenguas";


        }


    }



}

document.addEventListener(
    "DOMContentLoaded",
    () => {


        actualizarProgreso();


    });