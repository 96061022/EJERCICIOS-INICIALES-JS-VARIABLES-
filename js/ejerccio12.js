//peliculas o series para ver define un array miListaDePendientes con titulos de cuatro peliculas o series que quieres ver.Pide al usuario que ingrese una nueva pelicula y usa el  metodo push para agregar la pelicula al final del array. modifica el nombre de la 4ta pelicula del array por una nueva. muestra el array actualizado por consola

const miListaDePendientes = [
    "Peaky Blinders",
    "The bridgerton",
    "Vengadores: Doomsday ",
    "Emily en Paris"  

];




let nuevaPelicula = (prompt("Escribe el nombre de una pelicula"));

miListaDePendientes.push(nuevaPelicula);
miListaDePendientes[3] = "Moana";
console.log("lista actualizada de pendientes: ");
console.log(miListaDePendientes);

