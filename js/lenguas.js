document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
      ELEMENTOS
    =========================================*/
    const buscador = document.getElementById("buscarLengua");
    const filtro = document.getElementById("filtroRegion");
    const btnBuscar = document.getElementById("btnBuscar");
    const btnLimpiar = document.getElementById("btnLimpiar");
    const contador = document.getElementById("contadorLenguas");
    const mensaje = document.getElementById("sinResultados");

    const tarjetas = document.querySelectorAll(".card-lengua");

    /*=========================================
      FUNCIÓN FILTRAR
    =========================================*/
    function filtrarLenguas() {

        const texto = buscador.value.toLowerCase().trim();
        const region = filtro.value.toLowerCase();

        let visibles = 0;

        tarjetas.forEach(card => {

            const nombre = card.dataset.nombre.toLowerCase();
            const zona = card.dataset.region.toLowerCase();

            const coincideNombre = nombre.includes(texto);

            const coincideRegion =
                region === "todas" ||
                region === "" ||
                zona === region;

            if (coincideNombre && coincideRegion) {

                card.parentElement.style.display = "block";

                card.style.opacity = "0";

                card.style.transform = "translateY(20px)";

                setTimeout(() => {

                    card.style.transition = ".4s";

                    card.style.opacity = "1";

                    card.style.transform = "translateY(0)";

                },100);

                visibles++;

            } else {

                card.parentElement.style.display = "none";

            }

        });

        contador.textContent = visibles;

        if(visibles===0){

            mensaje.style.display="block";

        }else{

            mensaje.style.display="none";

        }

    }

    /*=========================================
          EVENTOS
    =========================================*/

    buscador.addEventListener("keyup", filtrarLenguas);

    filtro.addEventListener("change", filtrarLenguas);

    btnBuscar.addEventListener("click", filtrarLenguas);

    btnLimpiar.addEventListener("click",()=>{

        buscador.value="";

        filtro.value="todas";

        filtrarLenguas();

    });

    /*=========================================
       EFECTO BOTÓN APRENDER
    =========================================*/

    const botones=document.querySelectorAll(".btnAprender");

    botones.forEach(btn=>{

        btn.addEventListener("click",function(){

            this.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> Cargando...';

        });

    });

    /*=========================================
        EFECTO HOVER TARJETAS
    =========================================*/

    tarjetas.forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transform="translateY(-12px) scale(1.03)";

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="translateY(0) scale(1)";

        });

    });

    /*=========================================
      CONTADOR ANIMADO
    =========================================*/

    function contadorInicial(){

        let numero=0;

        let intervalo=setInterval(()=>{

            numero++;

            contador.textContent=numero;

            if(numero>=tarjetas.length){

                clearInterval(intervalo);

            }

        },150);

    }

    contadorInicial();

    /*=========================================
      MENÚ RESPONSIVE
    =========================================*/

    const menu=document.querySelector(".navbar-collapse");

    const enlaces=document.querySelectorAll(".navbar-nav .nav-link");

    enlaces.forEach(link=>{

        link.addEventListener("click",()=>{

            if(menu.classList.contains("show")){

                bootstrap.Collapse.getInstance(menu).hide();

            }

        });

    });

});