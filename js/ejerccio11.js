//tu lista de compras creando un array llamado listaDeCompras con siete cosas que comprarias en tu proxima visita al supermercado. Muestra cada elemento del array en la consola. Ademas luego de definir la lista le van a agregar un elemento al final del array(push) como nuevo producto a comprar. vamos  a tomar el producto en el indice 2 y lo van a reeplazar por nuevo.

const listaDeCompras = [
    "tomate",
    "leche",
    "pollo",
    "galletas",
    "pan",
    "manzanas",
    "arroz"

];



console.log(listaDeCompras);

listaDeCompras.push("mermelada");

listaDeCompras[2] = "carne";

console.log(listaDeCompras);