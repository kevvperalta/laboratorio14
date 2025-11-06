function gradosARadianes7(grados7) {
    return grados7 * (Math.PI / 180);
}

function radianesAGrados7(radianes7) {
    return radianes7 * (180 / Math.PI);
}

alert("Ejercicio 7: conversión de ángulos");
let opcion7 = prompt("¿Qué conversión deseas?\n1. Grados a Radianes\n2. Radianes a Grados");

if (opcion7 === "1") {
    let grados7 = parseFloat(prompt("Ingresa los grados:"));
    let radianes7 = gradosARadianes7(grados7);
    let seno7 = Math.sin(radianes7);
    let coseno7 = Math.cos(radianes7);
    
alert("Ejercicio 7: Grados a Radianes\n" +
          "Grados: " + grados7 + "\n" +
          "Radianes: " + radianes7.toFixed(4) + "\n" +
          "Seno: " + seno7.toFixed(4) + "\n" +
          "Coseno: " + coseno7.toFixed(4));
} else if (opcion7 === "2") {
    let radianes7 = parseFloat(prompt("Ingresa los radianes:"));
    let grados7 = radianesAGrados7(radianes7);
    
alert("Ejercicio 7: Radianes a Grados\n" +
          "Radianes: " + radianes7 + "\n" +
          "Grados: " + grados7.toFixed(4));
} else {
    alert("no valido");
}