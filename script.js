let a,b;
let text = "";
let x = multiply(10);

document.getElementById("pane").innerText = Boolean(a < b);
document.getElementById("pane1").innerText = x;
document.getElementById("pane2").innerText = typeof(Number(true));
//document.getElementById("pane3").innerHTML = evenText;

function multiply(a,b = 5) {
    return a * b;  
}

