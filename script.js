let a,b;
let text = "";
let x = sumOf(1,2,3,5,5,3,2,3,3,4,2,24,5,2,3);

document.getElementById("pane").innerText = Boolean(a < b);
document.getElementById("pane1").innerText = x;
document.getElementById("pane2").innerText = typeof(Number(true));
//document.getElementById("pane3").innerHTML = evenText;

function sumOf(){
    let sum  = 0;
    let t = "";
    for (let i = 0; i < arguments.length; i++){
        sum += arguments[i];
    }

    if (sum == 67){
        t = "😝😝😝😝😝😝😝😝😝😝";
    }

    return sum + t; 
}


