const resultado = document.getElementById("resultado");
const add = document.getElementById("acrescentar");
const sub = document.getElementById("subtrair");
const reset = document.getElementById("resetar");

let valor = 0; 

function atualiazarResultado(){
    resultado.textContent = valor;
    atualiazarResultado();
}

add.addEventListener("click", () =>{
    valor++;
    atualiazarResultado();

}

)
sub.addEventListener("click", () =>{
    valor--;
    atualiazarResultado();

}

)
reset.addEventListener("click", () =>{
    valor = 0;
    atualiazarResultado();

}

)

