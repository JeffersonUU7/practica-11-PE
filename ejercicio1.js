//1. Condicionales básicas (if, else if, else)
// • Crea un programa que solicite un número y determine si es positivo, negativo o
// cero. Muestra el resultado en consola.
// • Escribe un programa que pida la edad de una persona y determine si es: menor de
// edad (menor de 18), adulto (18-64) o adulto mayor (65 o más).
// • Implementa un programa que solicite tres números y determine cuál es el mayor de
// los tres.

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

// 1.1 Determinar si un número es positivo, negativo o cero
readline.question('Ingresa un número: ', (num) => {
  num = Number(num);
  if (num > 0) console.log('El número es positivo.');
  else if (num < 0) console.log('El número es negativo.');
  else console.log('El número es cero.');

  // 1.2 Determinar tipo de edad
  readline.question('Ingresa tu edad: ', (edad) => {
    edad = Number(edad);
    if (edad < 18) console.log('Eres menor de edad.');
    else if (edad < 65) console.log('Eres adulto.');
    else console.log('Eres adulto mayor.');

    // 1.3 Determinar el mayor de tres números
    readline.question('Ingresa tres números separados por espacios: ', (entrada) => {
      const [a, b, c] = entrada.split(' ').map(Number);
      let mayor;
      if (a >= b && a >= c) mayor = a;
      else if (b >= a && b >= c) mayor = b;
      else mayor = c;
      console.log(`El mayor es: ${mayor}`);
      readline.close();
    });
  });
});