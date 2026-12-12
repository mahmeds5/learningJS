let x = 0;
let text = "";
let para = "";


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
    years: 20,
    rank: function () {
        return this.years + " years at the " + this.department; 
    },
    fullName: function () {
        return this.firstName + " " + this.lastName;
    }
});

text = suspect.firstName;
x = suspect.age;

text = captain["department"];

text = suspect.fullName() + " was arrested by " + captain.fullName() + " who has a rank of " + captain.rank();
para = captain.rank();


document.getElementById("pane").innerHTML = x;
document.getElementById("pane1").innerText = text;
document.getElementById("pane2").innerText = para;





