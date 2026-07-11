const selectorLenguas = document.querySelectorAll(".seleccionarLengua");

const titulo = document.querySelector(".bannerAprender h1");

const descripcion = document.querySelector(".bannerAprender p");

const barra = document.getElementById("barraAprendizaje");

const btnCompletar = document.getElementById("btnCompletar");

const tarjetas = document.querySelectorAll(".tarjetaAprendizaje");

const insignia = document.querySelector(".insigniaRapida");

const datosLenguas = {

    quechua: {
        titulo: "Aprende Quechua",
        descripcion: "La lengua originaria con mayor número de hablantes del Perú."
    },

    aimara: {
        titulo: "Aprende Aimara",
        descripcion: "Lengua ancestral del altiplano peruano."
    },

    ashaninka: {
        titulo: "Aprende Asháninka",
        descripcion: "Una de las lenguas amazónicas más importantes."
    },

    awajun: {
        titulo: "Aprende Awajún",
        descripcion: "Conoce la cultura y tradición Awajún."
    },

    shipibo: {
        titulo: "Aprende Shipibo-Konibo",
        descripcion: "Aprende palabras básicas de la Amazonía peruana."
    }

};

selectorLenguas.forEach(card => {

    card.addEventListener("click", () => {

        selectorLenguas.forEach(c => {

            c.classList.remove("lenguaActiva");

        });

        card.classList.add("lenguaActiva");

        const idioma = card.dataset.lengua;

        titulo.textContent = datosLenguas[idioma].titulo;

        descripcion.textContent = datosLenguas[idioma].descripcion;

    });

});

document.querySelectorAll(".btnAudio").forEach(boton => {

    boton.addEventListener("click", () => {

        boton.innerHTML = "<i class='fa-solid fa-volume-high'></i> Reproduciendo...";

        setTimeout(() => {

            boton.innerHTML = "<i class='fa-solid fa-check'></i> Escuchado";

        }, 1800);

        setTimeout(() => {

            boton.innerHTML = "<i class='fa-solid fa-volume-high'></i> Escuchar";

        }, 3000);

    });

});

let progreso = 15;

tarjetas.forEach(tarjeta => {

    tarjeta.addEventListener("click", () => {

        if (!tarjeta.classList.contains("aprendida")) {

            tarjeta.classList.add("aprendida");

            progreso += 5;

            if (progreso > 100) {

                progreso = 100;

            }

            barra.style.width = progreso + "%";

            barra.innerHTML = progreso + "%";

        }

    });

});
btnCompletar.addEventListener("click", () => {

    insignia.innerHTML = "🏆 Reto completado";

    barra.style.width = "100%";

    barra.innerHTML = "100%";

    localStorage.setItem("retoAprendido", "SI");

});
window.addEventListener("load", () => {

    const reto = localStorage.getItem("retoAprendido");

    if (reto === "SI") {

        barra.style.width = "100%";

        barra.innerHTML = "100%";

        insignia.innerHTML = "🏆 Reto completado";

    }

});
tarjetas.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});