let x = "";
let text = "";
let para = "";


const nextRepair = new Date("2025/12/15");
nextRepair.setDate(nextRepair.getDate() + 5)/31536000000;
para = nextRepair.toDateString();




document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;





