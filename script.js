let x = "";
let text = "";
let para = "";


const oilChange = new Date();
text = oilChange.toDateString();
oilChange.setMonth(oilChange.getMonth() + 6);
para = oilChange.toDateString();


document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;





