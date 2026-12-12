let x = 0;
let text = "";

//Create an Object
const suspect = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "Blue",
    fullName: function () { 
        return this.firstName + " " + this.lastName + " ";
    }
}

//Create another Object
const officer = {}; 

//Create with the new keyword
const captain = new Object({
    firstName: "General",
    lastName: "Swartz",
    department: "GSP",
    years: 20
});

text = suspect.firstName;
x = suspect.age;

text = captain["department"];

text = suspect.fullName();


document.getElementById("pane").innerHTML = x;
document.getElementById("pane1").innerText = text;
document.getElementById("pane2").innerText = typeof(text);





