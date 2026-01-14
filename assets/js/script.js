const inputCiudad = document.querySelector(".search-bar input");
const botonBuscar = document.querySelector(".search-bar button");
const icon = document.querySelector(".icon");
const temp = document.querySelector(".temp");
const ciudad = document.querySelector(".city");
const humedad = document.querySelector(".humedad");
const viento = document.querySelector(".viento");
const cardImg = document.querySelector(".card-img");

const climas = [
    {
        ciudad: "Santiago",
        temperatura: 26,
        humedad: 40,
        viento: 15,
        icono: "soleado.png"
    },
    {
        ciudad: "Valparaiso",
        temperatura: 18,
        humedad: 60,
        viento: 20,
        icono: "tormenta.png"
    },

    {
        ciudad: "Concepción",
        temperatura: 22,
        humedad: 55,
        viento: 25,
        icono: "parcialnublado.png"
    },

    {
        ciudad: "Curacaví",
        temperatura: 38, 
        humedad: 15,    
        viento: 5,      
        icono: "soleado.png" 
    },
    {
        ciudad: "Coyhaique",
        temperatura: -3, 
        humedad: 90,
        viento: 80,
        icono: "nieve.png"
    },
];

function buscarClima(ciudadIngresada) {
    return climas.find(
        clima => clima.ciudad.toLowerCase() === ciudadIngresada.toLowerCase()
    );
}

botonBuscar.addEventListener("click", () => {
    const ciudadIngresada = inputCiudad.value.trim();
    const resultado = buscarClima(ciudadIngresada);

    if (!resultado) {
        alert("Ciudad no encontrada");
        return; // Detener la función aquí
    }

    ciudad.textContent = resultado.ciudad;
    temp.innerHTML = `${resultado.temperatura} &deg;C`;
    humedad.textContent = `${resultado.humedad}%`;
    viento.textContent = `${resultado.viento} km/h`;
    cardImg.src = `assets/img/${resultado.icono}`;
});

