// Se realiza una operación compuesta con varias sumas, multiplicaciones, divisiones y restas
let operacion = ((20 + 10) / 5 + 3 * 2 - 4 * (20 + 10) / 5 + 3 * 2 - 4 * (20 + 10) / 5 + 3 * 2 - 4)
// Paso 1: Se resuelven los paréntesis (20 + 10) = 30
    operacion = 30 / 5 + 3 * 2 - 4 * 30 / 5 + 3 * 2 - 4 * 30 / 5 + 3 * 2 - 4
// Paso 2: Se resuelven las divisiones    
    operacion = 6 + 3 * 2 - 4 * 6 + 3 * 2 - 4 * 6 + 3 * 2 - 4
// Paso 3: Se resuelven las multiplicaciones    
    operacion = 6 + 6 - 24 + 6 - 24 + 6 - 4
// Paso 4: Se resuelven las sumas y restas de izquierda a derecha    
    operacion = -28

// Muestra el resultado en una ventana emergente (alerta)    
alert (operacion)
// Muestra el resultado en la consola del navegador
console.log (operacion)