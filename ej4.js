function numeroAleatorio4(min4, max4) {
    return Math.floor(Math.random() * (max4 - min4 + 1)) + min4;
}

alert("Ejercicio 4: numero aleatorio en rango");
let min4 = parseInt(prompt("ingresa el valor mínimo:"));
let max4 = parseInt(prompt("ingresa el valor máximo:"));

let aleatorio4 = numeroAleatorio4(min4, max4);

alert("Ejercicio 4: numero aleatorio\n" +
      "Rango: " + min4 + " a " + max4 + "\n" +
      "Numero aleatorio: " + aleatorio4);