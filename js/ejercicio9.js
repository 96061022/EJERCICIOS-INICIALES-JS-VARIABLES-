//Solicita al usuario que ingrese dos numeros e ingrese un simbolo de operacion (+, -, *, /) usando prompt. Muestra el resultado de la operacion en un alert.

let numerUno = prompt("ingrese un numero");
let numerDos = prompt("ingrese otro numero");
let simb = prompt("ingrese un simbolo de operacion(+,-,*,/)");
let resultado;

numerUno = Number(numerUno);
numerDos = Number(numerDos);

if (simb ==="+"){
    resultado = numerUno + numerDos;
}

else if (simb ==="-"){
    resultado = numerUno - numerDos;
}
else if ( simb === "*"){
    resultado = numerUno * numerDos;

}
else if ( simb ==="/") {
    resultado = numerUno / numerDos;
}

else{
    alert("No es valido");
}

if (resultado !== undefined){
    alert(" El resultado de la operacion es: " + resultado);
}

