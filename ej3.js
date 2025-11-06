alert("Ejercicio 3: redondeo de precios");
let precio3 = parseFloat(prompt("Ingresa un precio decimal:"));

let redondeoAbajo3 = Math.floor(precio3);
let redondeoArriba3 = Math.ceil(precio3);
let redondeoNormal= Math.round(precio3);

alert("Ejercicio 3: Redondeo de precios\n" +
      "Precio original: " + precio3 + "\n" +
      "redondeo hacia abajo: " + redondeoAbajo3 + "\n" +
      "redondeo hacia arriba: " + redondeoArriba3 + "\n" +
      "redondeo normal: " + redondeoNormal);