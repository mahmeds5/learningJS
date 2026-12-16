let x = "";
let text = "";
let para = "";


const myArray = [10,20,30,40,50];

myArray.forEach(addTwo);
console.log(myArray);

//VIA - Value, Index, Array
function addTwo (v, i, a) {
    a[i] = v + 2;
}


{
document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;
}






