import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

 function validarNombre(){
     rl.question("ingrese su nombre", (nombre)=>{
         if(nombre.trim() == ''){
             console.log("El nombre esta vacio, Ingrese de nuevo")
             validarNombre()
         }else{
             console.log("Bienvenido:", nombre)
         }
     })
 }

 validarNombre()