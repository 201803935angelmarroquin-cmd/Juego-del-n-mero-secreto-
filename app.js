let numeroSecreto = 0;
let intentos = 0;
let listaNumeroSorteados = [];
let numeroMaximo = 10;


console.log(numeroSecreto);
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numerosDeUsuario = parseInt(document.getElementById(`valorUsuario`).value);
    
    console.log(intentos);
    if (numerosDeUsuario === numeroSecreto){
        asignarTextoElemento(`P`,`Acertaste el Número en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute(`disabled`);
    } else{
        //el usuario no acerto.
        if(numerosDeUsuario > numeroSecreto){
            asignarTextoElemento(`p`,`El numero secreto es menor`);
        } else {
            asignarTextoElemento(`p`,`El numero secreto es mayor`);
        }
        intentos++;
        limpiarCaja();
    }
    return;
}
function limpiarCaja(){
   document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumeroSorteados);
    //si ya sorteamos todos los numeros 
    if(listaNumeroSorteados.length == numeroMaximo) {
        asignarTextoElemento("p","Ya se sortearon todos los numeros posibles");
    } else {
        //si el numero genera esta incluido en la lista 
        if(listaNumeroSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else{
            listaNumeroSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
asignarTextoElemento("h1", "Juego del Numero secreto!");
asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`); 
numeroSecreto = generarNumeroSecreto(); 
intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja 
    limpiarCaja();
    //Indicar mensaje de intervalo de numero 
    //Generar el numero aleatorio
    //Icializar el numero de intentos
    condicionesIniciales();   
    //Deshabilitar de Nuveo Juego
    document.querySelector("#reiniciar").setAttribute("disabled","true");

    
}

condicionesIniciales();