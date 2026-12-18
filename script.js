let x = "";
let text = "";
let para = "";

function upper (s) {
    return s.toUpperCase();
}

const inputArray = ["Tim", "Bob", "Jeff", "Willy"]; 
const studentsArray = inputArray.map(upper);
let input = "tim";
let student = input.toUpperCase();
const num = studentsArray.indexOf(student);
if(num == -1) console.log(inputArray[num] + " is not present in given parameters."); else console.log(inputArray[num] + " ==> Index " + num + " ||  Position: " + (num + 1));
console.log(studentsArray);
console.log(num);





{
document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;
}






