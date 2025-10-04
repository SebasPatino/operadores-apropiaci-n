// Solicita al usuario que ingrese la base y la convierte a número entero
let base = parseInt (prompt ("Ingrese la base [m]:"));
// Solicita al usuario que ingrese la altura y la convierte a número entero
let altura = parseInt (prompt ("Ingrese la altura [m]:"));

// Calcula el área usando la fórmula: base * altura
let area = base * altura;
// Calcula el perimetro usando la fórmula: 2 * (base + altura)
let perimetro = 2 * (base + altura);

// Muestra el resultado en una ventana emergente (alerta)
alert (`El área es igual a ${area}m y el perímetro es igual a ${perimetro}m`);

// Muestra el resultado en la consola del navegador
console.log (`El área es igual a: ${area} y el perímetro es igual a: ${perimetro}`);