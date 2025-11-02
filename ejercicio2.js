//2. Condicionales con operadores lógicos
// • Crea un programa que solicite un año y determine si es bisiesto. Un año es bisiesto
// si es divisible entre 4, excepto los años divisibles entre 100, a menos que también
// sean divisibles entre 400
// • Escribe un programa que pida una calificación numérica (0-100) y determine la letra
// correspondiente: A (90-100), B (80-89), C (70-79), D (60-69), F (menor a 60).

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

// 2.1 Año bisiesto
readline.question('Ingresa un año: ', (anio) => {
  anio = Number(anio);
  if ((anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0)
    console.log('El año es bisiesto.');
  else
    console.log('El año no es bisiesto.');

  // 2.2 Calificación numérica a letra
  readline.question('Ingresa tu calificación (0-100): ', (nota) => {
    nota = Number(nota);
    let letra;
    if (nota >= 90) letra = 'A';
    else if (nota >= 80) letra = 'B';
    else if (nota >= 70) letra = 'C';
    else if (nota >= 60) letra = 'D';
    else letra = 'F';
    console.log(`Tu calificación es: ${letra}`);
    readline.close();
  });
});