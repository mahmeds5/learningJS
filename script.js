let a,b;
let text = "";
let x = findMax(1,2,3,4,4,5,126,7,7,1238);

document.getElementById("pane").innerText = Boolean(a < b);
document.getElementById("pane1").innerText = x;
document.getElementById("pane2").innerText = typeof(Number(true));
//document.getElementById("pane3").innerHTML = evenText;

function findMax(){
    //FIND THE MAXIMUM VALUE
    let max = arguments[0];
    for (let i = 0; i < arguments.length; i++){
        if (arguments[i] > max ) {
            max = arguments[i];
        }
    }
    return max;
}

