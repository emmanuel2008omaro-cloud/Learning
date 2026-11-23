
let display = document.getElementById('display');
    let contador = 0;
function contarx() {
        ++contador;
         display.textContent= contador;
    
}

setInterval(contarx, 0,1);
if(contador===18446744073709551616){
        clearInterval(contarx);
        alert("ya ah llegado a x64");
    }
