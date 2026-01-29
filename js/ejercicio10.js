// Define un objeto auto donde se especifiquen al menos 6 propiedades que lo conformen, si se les ocurren mas propiedades del numero solicitado colocarlas, mostrando el resultado en un console.log. Hacer un document.write para mostrar un mensaje dinamico en base a 2 propiedades que hayan elegido, ejemplo: document.write(`El auto objeto.propiedad1 es uno de los autos mas potentes en el mercado alcanzando una velocidad de object.propiedad2 por hora`)

const auto = {

    modelo: " Jeep Wrangler Rubicon 2025 " ,
    transmisión: "Automática de 8 velocidades" ,
    asientos: "Ajuste eléctrico y calefaccionados en la versión Rubicon",
    seguridad: "Incluye control de crucero adaptativo, luces altas automáticas, alerta de punto ciego, y frenado autónomo de emergencia",
    garantía: "3 años o 100.000 km",
    precioEstimado: "USD 147.000",
    velocidad: "180km/h",

}
console.log(auto);

document.write(`El auto ${auto.modelo} es uno de los autos mas potentes en el mercado alcanzando una velocidad  de ${auto.velocidad} por hora`);  
