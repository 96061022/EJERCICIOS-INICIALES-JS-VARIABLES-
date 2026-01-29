//Pide al usuario un numero y muestra en un alert si el numero es par o impar(condicion)

const num = prompt("escribe un numero");
console.log( num);

const resto =  num % 2;

if ( resto ===1 ){
     console.log("El numero es impar");
     alert(" El numero es Impar");

}else{
    console.log("El numero es Par");
     alert(" El numero es Par");
}


