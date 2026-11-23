let player = document.getElementById("player");

let x,y;




let maxX = window.innerWidth - player.offsetWidth;
let maxY = window.innerHeight - player.offsetHeight;

window.addEventListener("keydown", ()=>{

  if(event.key==="ArrowRight")








  x= Math.max(0, Math.min(x,maxX));
  y= Math.max(0, Math.min(y, maxY));
});