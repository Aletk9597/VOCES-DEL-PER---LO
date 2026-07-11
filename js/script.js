// Cambiar color del menú al hacer scroll

window.addEventListener("scroll", function () {

    const menu = document.querySelector(".menuPrincipal");

    if (window.scrollY > 80) {

        menu.classList.add("scrolled");

    } else {

        menu.classList.remove("scrolled");

    }

});


// Botón subir

const btn = document.getElementById("btnArriba");

if (btn) {

    window.addEventListener("scroll", () => {

        btn.style.display = window.scrollY > 400 ? "block" : "none";

    });

    btn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}