//6. Ejercicios combinados
// • Crea un programa que simule un sistema de autenticación bancaria. Solicita
// número de cuenta (4 dígitos), PIN (4 dígitos) y monto a retirar. Valida que la cuenta
// exista, el PIN sea correcto y haya saldo suficiente (saldo inicial: 1000). Usa
// condicionales anidadas y operadores lógicos.
// • Implementa un programa que calcule el precio de un boleto de cine. Solicita la
// edad del usuario y el día de la semana. Aplicar las siguientes reglas: precio base 10
// dólares, menores de 12 años y mayores de 65 tienen 40% de descuento, los
// miércoles hay 25% de descuento para todos. Los descuentos no son acumulables;
// aplica el mayor.

// const readline = require('readline').createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// // 6.1 Autenticación bancaria
// const cuenta = '1234';
// const pin = '4321';
// let saldo = 1000;

// readline.question('Número de cuenta (4 dígitos): ', (cuentaIngresada) => {
//   if (cuentaIngresada === cuenta) {
//     readline.question('PIN (4 dígitos): ', (pinIngresado) => {
//       if (pinIngresado === pin) {
//         readline.question('Monto a retirar: ', (monto) => {
//           monto = Number(monto);
//           if (monto <= saldo) {
//             saldo -= monto;
//             console.log(`Retiro exitoso. Saldo restante: $${saldo}`);
//           } else {
//             console.log('Saldo insuficiente.');
//           }
//           readline.close();
//         });
//       } else {
//         console.log('PIN incorrecto.');
//         readline.close();
//       }
//     });
//   } else {
//     console.log('Cuenta no encontrada.');
//     readline.close();
//   }
// });

// 6.2 Precio del boleto de cine

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

const precioBase = 10;

readline.question('Edad: ', (edad) => {
  edad = Number(edad);
  readline.question('Día de la semana: ', (dia) => {
    dia = dia.toLowerCase();
    let descuento = 0;

    if (edad < 12 || edad >= 65) descuento = 0.4;
    if (dia === 'miércoles') descuento = Math.max(descuento, 0.25);

    let precioFinal = precioBase * (1 - descuento);
    console.log(`Precio final del boleto: $${precioFinal.toFixed(2)}`);
    readline.close();
  });
});
