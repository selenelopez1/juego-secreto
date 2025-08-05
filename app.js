let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 100; 

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
   let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);

   console.log (intentos)
  if (numeroDeUsuario === numeroSecreto){
    asignarTextoElemento ('p',`Acertaste el numero en ${intentos} ${(intentos === 1) ? "vez" : "veces" }`)
    document.getElementById("reiniciar").removeAttribute("disabled")
  } else {
    // El usuario no acertó
    if(numeroDeUsuario > numeroSecreto){
    asignarTextoElemento ('p','El numero secreto es menor')    
    } else {
        asignarTextoElemento ('p','El numero secreto es mayor')
    }
    intentos++;

      if (intentos > 10) {
           asignarTextoElemento('p', `¡Perdiste! Se acabaron los 10 intentos. El número era ${numeroSecreto}.`);
           document.getElementById("reiniciar").removeAttribute("disabled");
       }

    limpiarCaja();
  }
   return
}

function limpiarCaja (){
   document.querySelector("#valorUsuario").value= "";

}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
   
// si ya sorteamos todos lso numeros CONDICION DE SALIDA
    if (listaNumerosSorteados.length == numeroMaximo) {
    asignarTextoElemento ("p","Ya se sortearon todos los números posibles")
    } else {
 // Si el numero generado esta incluido en la lista hacemos una operacion sino otra
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return numeroSecreto()
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;

        }
    }
}

function condicionesIniciales (){
    asignarTextoElemento ("h1", "Juego del número secreto");
    asignarTextoElemento ("p", `Indica un número del 1 al ${numeroMaximo}.`);
    numeroSecreto = generarNumeroSecreto()
    intentos = 1
}

function reiniciarJuego() {
    // limpiar caja
    limpiarCaja();
    // indicar msj de num de intervalos
    // generar el num aleatorio
     // reiniciar el numero de intentos
     condicionesIniciales()
    // deshabilitar el boton
document.querySelector("#reiniciar").setAttribute("disabled","true");
   
}


condicionesIniciales();