import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function entrarFiesta(){
    rl.question("Ingrese su edad", (edad)=>{
        if(edad.trim() !== ''){
            let parseEdad = parseInt(edad)
            let puedePasar = parseEdad >= 18
            ? 'permitido puede pasar'
            : 'Es menor de edad no puede pasar'
            //esto puede ser descrito en ternaria
            if (parseEdad >= 21) {
                console.log(puedePasar, "puede tomar")
            } else {
                console.log(puedePasar, "pero solo puede tomar jugo de uva")
            }
            rl.close();
        }else{
            console.log("DEBES INGRESAR TU EDAD!!!")
            entrarFiesta();
        }
    })
}

entrarFiesta();