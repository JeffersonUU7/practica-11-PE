//3. Switch case
// Programacion Estructurada
// • Implementa un programa que solicite un número del 1 al 7 y muestre el día de la
// semana correspondiente (1 = Lunes, 2 = Martes, etc.). Si el número está fuera del
// rango, muestra un mensaje de error.
// • Crea un programa que pida un número del 1 al 12 y muestre el mes correspondiente
// y la cantidad de días que tiene ese mes.
// • Escribe un programa tipo calculadora que solicite dos números y una operación (+,
// -, *, /, %) y muestre el resultado usando switch


const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

// 3.1 Día de la semana
readline.question('Ingresa un número del 1 al 7: ', (num) => {
  num = Number(num);
  switch (num) {
    case 1: console.log('Lunes'); break;
    case 2: console.log('Martes'); break;
    case 3: console.log('Miércoles'); break;
    case 4: console.log('Jueves'); break;
    case 5: console.log('Viernes'); break;
    case 6: console.log('Sábado'); break;
    case 7: console.log('Domingo'); break;
    default: console.log('Número fuera de rango.');
  }

  // 3.2 Mes y días
  readline.question('Ingresa un número del 1 al 12: ', (mes) => {
    mes = Number(mes);
    let nombre, dias;
    switch (mes) {
      case 1: nombre = 'Enero'; dias = 31; break;
      case 2: nombre = 'Febrero'; dias = 28; break;
      case 3: nombre = 'Marzo'; dias = 31; break;
      case 4: nombre = 'Abril'; dias = 30; break;
      case 5: nombre = 'Mayo'; dias = 31; break;
      case 6: nombre = 'Junio'; dias = 30; break;
      case 7: nombre = 'Julio'; dias = 31; break;
      case 8: nombre = 'Agosto'; dias = 31; break;
      case 9: nombre = 'Septiembre'; dias = 30; break;
      case 10: nombre = 'Octubre'; dias = 31; break;
      case 11: nombre = 'Noviembre'; dias = 30; break;
      case 12: nombre = 'Diciembre'; dias = 31; break;
      default: console.log('Número fuera de rango.'); readline.close(); return;
    }
    console.log(`${nombre} tiene ${dias} días.`);

    // 3.3 Calculadora con switch
    readline.question('Ingresa dos números separados por espacio: ', (nums) => {
      const [a, b] = nums.split(' ').map(Number);
      readline.question('Ingresa la operación (+, -, *, /, %): ', (op) => {
        let resultado;
        switch (op) {
          case '+': resultado = a + b; break;
          case '-': resultado = a - b; break;
          case '*': resultado = a * b; break;
          case '/': resultado = b !== 0 ? a / b : 'Error: división por cero'; break;
          case '%': resultado = a % b; break;
          default: resultado = 'Operación no válida';
        }
        console.log(`Resultado: ${resultado}`);
        readline.close();
      });
    });
  });
});