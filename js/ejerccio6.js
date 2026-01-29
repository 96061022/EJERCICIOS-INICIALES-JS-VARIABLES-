//Solicita al usuario el radio de un circulo y calcula el perimetro usando la formula P=2πr y tambien calcula su area. Muestra el resultado en la consola

const radio = Number(prompt("ingrese el valor del radio de un circulo"));

const perimetro = (2 * Math.PI * radio);

console.log( "El perimetro del circulo es: ", perimetro );

const area = Math.PI * (radio **2);

console.log( "El area del circulo es: ", area );
 