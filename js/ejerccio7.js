//Pide al usuario un numero de minutos. Convierte ese valor a segundos y tambien a horas. muestra los resultados por consola. 
const min = Number(prompt("Escriba un numero de minutos"));
const seg = min * 60;
const horas = min / 60;
console.log("Este es el resultado en seguntos: ", seg);
console.log("Este es el resultado en horas: ", horas);