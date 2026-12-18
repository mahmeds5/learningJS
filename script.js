let x = "";
let text = "";
let para = "";


const myObj = {
    val1: 10,
    val2: 2,
    val3: 3
}
const s = " ";
const sC = {
    w1: "Hello" + s,
    w2: "World" + s,
    w3: "We" + s,
    w4: "come" + s,
    w5: "in" + s,
    w6: "peace" + s,
    space: " " + s,
    period: "." + " "
}

console.log(sC.period);
console.log(sC.w1+sC.w2+sC.w3+sC.w4+sC.w5+sC.w6+sC.period);


const a1 = [1,2,3];
const a2 = a1.flatMap(function doubleNum (x){
    return [x, x*2];
});



console.log(a2);





{
document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;
}






