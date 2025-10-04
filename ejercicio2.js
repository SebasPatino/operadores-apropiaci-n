// Solicita al usuario que ingrese la primera nota y la convierte a número entero
let nota1 = parseInt (prompt ("Ingrese la nota 1:"));
// Solicita al usuario que ingrese la segunda nota y la convierte a número entero
let nota2 = parseInt (prompt ("Ingrese la nota 2:"));
// Solicita al usuario que ingrese la tercera nota y la convierte a número entero
let nota3 = parseInt (prompt ("Ingrese la nota 3:"));

// Calcula el promedio sumando las tres notas y dividiendo entre 3
let promedio = (nota1 + nota2 + nota3) / 3

// Muestra el resultado en una ventana emergente (alerta)
alert (`El promedio es igual a: ${promedio}`)
// Muestra el resultado en la consola del navegador
console.log (`El promedio es igual a: ${promedio}`)