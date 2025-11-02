//5. Condicionales anidadas
// • Crea un programa que solicite tres números y los ordene de mayor a menor usando
// condicionales anidadas.
// • Implementa un programa que pida el nombre de usuario y contraseña. Si el usuario
// es "admin" y la contraseña es "1234", muestra "Acceso concedido". Si el usuario es
// correcto pero la contraseña incorrecta, pide la contraseña nuevamente (máximo 3
// intentos). Si el usuario es incorrecto, muestra "Usuario no encontrado".

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

// 5.1 Ordenar tres números de mayor a menor
readline.question('Ingresa tres números separados por espacios: ', (entrada) => {
  let [a, b, c] = entrada.split(' ').map(Number);
  if (a < b) [a, b] = [b, a];
  if (a < c) [a, c] = [c, a];
  if (b < c) [b, c] = [c, b];
  console.log(`Orden: ${a}, ${b}, ${c}`);

  // 5.2 Login con 3 intentos
  let intentos = 0;
  const usuarioCorrecto = 'admin';
  const contrasenaCorrecta = '1234';

  function solicitarUsuario() {
    readline.question('Usuario: ', (user) => {
      if (user === usuarioCorrecto) {
        solicitarContrasena();
      } else {
        console.log('Usuario no encontrado.');
        readline.close();
      }
    });
  }

  function solicitarContrasena() {
    readline.question('Contraseña: ', (pass) => {
      if (pass === contrasenaCorrecta) {
        console.log('Acceso concedido.');
        readline.close();
      } else {
        intentos++;
        if (intentos < 3) {
          console.log('Contraseña incorrecta. Intenta de nuevo.');
          solicitarContrasena();
        } else {
          console.log('Máximo de intentos alcanzado.');
          readline.close();
        }
      }
    });
  }

  solicitarUsuario();
});