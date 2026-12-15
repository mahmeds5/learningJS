let x = "";
let text = "";
let para = "";


let ms = Date.now();
const min = 1000 * 60;
const hour = min * 60;
const day = hour * 24;
const year = day * 365;

const currentYear = 1970 + Math.round(ms / year); 
para = currentYear;


document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;





