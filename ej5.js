function numeroAleatorio5(min5, max5) {
    return Math.floor(Math.random() * (max5 - min5 + 1)) + min5;
}

alert("Ejercicio 5: lanzamiento de dados");
let dado15 = numeroAleatorio5(1, 6);
let dado25 = numeroAleatorio5(1, 6);
let suma5 = dado15 + dado25;

alert("Ejercicio 5: lanzamiento de dados\n" +
      "dado 1: " + dado15 + "\n" +
      "dado 2: " + dado25 + "\n" +
      "suma: " + suma5);