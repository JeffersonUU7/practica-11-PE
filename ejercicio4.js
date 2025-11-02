//4. Operador ternario
// • Convierte el siguiente código if-else a operador ternario: verifica si un número es
// par o impar y asigna el mensaje correspondiente a una variable.
// • Crea una función que reciba la edad de una persona y use el operador ternario para
// devolver si puede votar (18 años o más) o no.
// • Implementa una función que reciba un precio y un booleano indicando si el usuario
// es miembro. Usa el operador ternario para aplicar un descuento del 20% si es
// miembro, o 0% si no lo es. Devuelve el precio final.

let numero = 7;
let mensaje = (numero % 2 === 0) ? 'El número es par' : 'El número es impar';
console.log(mensaje);

// 4.2 Puede votar
function puedeVotar(edad) {
  return (edad >= 18) ? 'Puede votar' : 'No puede votar';
}
console.log(puedeVotar(20));

// 4.3 Precio con descuento
function precioFinal(precio, esMiembro) {
  return esMiembro ? precio * 0.8 : precio;
}
console.log(`Precio final: $${precioFinal(100, true)}`);