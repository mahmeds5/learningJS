let x = 20;
let text = "";

timeShow();
setInterval(timeShow, 1000);

function timeShow () {
    let date = new Date();
    display(date.toLocaleTimeString());
}

function display(a){
    document.getElementById("pane").innerHTML = a;
}








//document.getElementById("pane").innerHTML = x;
document.getElementById("pane1").innerText = text;
document.getElementById("pane2").innerText = typeof(text);





