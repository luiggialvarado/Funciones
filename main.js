//EJERCICIO 1: funcion Saludar pide por prompt un tipo de saludo y un nombre.Envialos a la función saludar() para que combine ambos parámetros y los imprima desde dentro de la función. No hace falta returnEj: "hola" y "Andrés" imprimiria desde dentro de la función "hola Andrés".
// con el prompt le pedimos los datos al usuario

function saludar() {
  let saludo = prompt("Escribe un saludo");
  let nombre = prompt("Dime tu nombre");
  // aqui aplicamos en web extrayendo datos del prompt + datos desde HTML
  document.getElementById("resultado").innerHTML = saludo + " " + nombre;
}
//EJERCICIO 2: Pide dos números. Pide si quiere sumar o restar (+/-). Según el caso, llama a la función sumar() o a la función restar() pasándole esos parámetros y muestra el resultado de sumar o restar ambos números. Prueba a realizar esto sin return.+EXTRA: prueba a realizar lo mismo con return
function calculadora() {
  let num1 = parseInt(prompt("Dime un numero"));
  let num2 = parseInt(prompt("Dime otro numero"));
  let operacion = prompt("Quieres sumar o restar? (+/-)");

  if (operacion == "+") {
    document.getElementById("total").innerHTML = num1 + num2;
  } else if (operacion == "-") {
    document.getElementById("total").innerHTML = num1 - num2;
  }
}
function sumar() {
  let num1 = parseInt(prompt("Dime un numero"));
  let num2 = parseInt(prompt("Dime otro numero"));
  let total = num1 + num2;
  document.getElementById("total").innerHTML = total;
}

function restar() {
  let num1 = parseInt(prompt("Dime un numero"));
  let num2 = parseInt(prompt("Dime otro numero"));
  let total = num1 - num2;
  document.getElementById("total").innerHTML = total;
}
