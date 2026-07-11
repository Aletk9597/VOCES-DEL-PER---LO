const mapa = L.map("mapa").setView(
    [-9.19, -75.01],
    5
);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {

        attribution:
            "© OpenStreetMap"

    }

).addTo(mapa);

const lenguasPeru = [


    {

        nombre: "Quechua",

        region: "Cusco - Andes",

        pueblo: "Pueblos andinos",

        descripcion:
            "Una de las lenguas originarias más habladas del Perú. Tiene presencia principalmente en la zona andina.",

        ubicacion:
            [-13.5319, -71.9675],

        icono: "🏔️"

    },


    {

        nombre: "Aimara",

        region: "Puno",

        pueblo: "Pueblo aimara",

        descripcion:
            "Lengua originaria del altiplano peruano con gran presencia en la región de Puno.",

        ubicacion:
            [-15.8402, -70.0219],

        icono: "🌅"

    },


    {

        nombre: "Asháninka",

        region: "Junín - Selva Central",

        pueblo: "Pueblo Asháninka",

        descripcion:
            "Una de las lenguas amazónicas más importantes del Perú, hablada en la selva central.",

        ubicacion:
            [-11.1589, -75.9930],

        icono: "🌳"

    },


    {

        nombre: "Awajún",

        region: "Amazonas",

        pueblo: "Pueblo Awajún",

        descripcion:
            "Lengua amazónica hablada principalmente en comunidades indígenas del norte peruano.",

        ubicacion:
            [-5.0430, -78.0370],

        icono: "🌿"

    },


    {

        nombre: "Shipibo-Konibo",

        region: "Ucayali",

        pueblo: "Pueblo Shipibo",

        descripcion:
            "Lengua amazónica reconocida por su tradición cultural y artística.",

        ubicacion:
            [-8.3791, -74.5539],

        icono: "🎨"

    }


];


const iconoLengua = L.divIcon({

    className: "iconoMapa",

    html:
        `
    <div style="
        font-size:30px;
    ">
    📍
    </div>
    `,


    iconSize: [40, 40]


});

lenguasPeru.forEach(lengua => {


    let marcador = L.marker(

        lengua.ubicacion,

        {
            icon: iconoLengua
        }

    )
        .addTo(mapa);




    marcador.bindPopup(`


        <div class="popupLengua">


            <h4>

            ${lengua.icono}
            ${lengua.nombre}

            </h4>


            <p>
            📍 <strong>Región:</strong>
            ${lengua.region}
            </p>


            <p>
            👥 <strong>Pueblo:</strong>
            ${lengua.pueblo}
            </p>


            <p>

            ${lengua.descripcion}

            </p>



        </div>


    `);
});