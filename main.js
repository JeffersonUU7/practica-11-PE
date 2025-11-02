

import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})



//Adivinar el numero
const numeroSecreto = Math.floor(Math.random() * 5) +1
let intentos = 3
function Adivinar (){
    if(intentos > 0){
        rl.question(`Intento $(4 - intentos)/3 adivina el numero (1 - 5)`,(respuesta)=>{
            const numero = parseInt(respuesta)
            if(numero === numeroSecreto){
                console.log("Felicidades encontraste el numero")
                rl.close();
            }else if(numero > numeroSecreto){
                console.log("El numero es menor")
             }else{
                    console.log("El numero es mayor")
            }
            intentos--
            Adivinar()
        })
        }else{
            console.log("Perdiste, el numero secreto es: ", numeroSecreto)
            rl.close();
    }
}

Adivinar();