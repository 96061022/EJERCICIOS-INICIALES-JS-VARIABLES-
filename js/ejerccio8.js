//calcular el iva de un producto solicita al usuario el precio de un producto en dolares y su precio final a pesos (1dolar=$1530), ademas tenemos que sumarle el iva (21% ) y ademas le vamos a sumar la ganancia de la tienda que es un 30%. Muestra el precio total en un alert.

let productDolar = Number(prompt("Ingresar el precio de un producto en Dolares"));
let cambio = 1530;

let precioPeso = productDolar * cambio;

let precioIva = precioPeso * 1.21; 

let precioFinal = precioIva *  1.30;

alert("El precio final del producto es: $" + precioFinal.toFixed(2) + " pesos");

