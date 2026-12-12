//Building a JS Countdown
let text = "";

let startInt = 10;
display(startInt);
let int  = setInterval(countDown, 1000);

function display(a){
    document.getElementById("pane").innerHTML = a;
}


function countDown(){
    startInt--;
    display(startInt);
    if (startInt == 0){
        clearInterval(int);
    }
}














//document.getElementById("pane").innerHTML = x;
//document.getElementById("pane1").innerText = text;
//document.getElementById("pane2").innerText = typeof(text);





