let x = "";
let text = "";
let para = "";


const time = new Date();
let currentTime = time.getUTCHours();
let offset = time.getTimezoneOffset() / 60;
let calculatedTime = currentTime - offset; 

 x = currentTime;
 text = offset;
 para = calculatedTime;


document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;





