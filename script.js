let x = "";
let text = "";
let para = "";


function Car (body, color, hp, isRented){
    this.body = body;
    this.color = color;
    this.horsepower = hp;
    this.isRented = isRented;
    this.exists = true; 

}

const toyotaCamry = new Car("sedan", "green", 200, false);
const hondaCRV = new Car("SUV", "Glacier", 160, false);
const fordFreestar = new Car("Van", "White", 193, true);

text = toyotaCamry.exists;
toyotaCamry.exists = false;
Car.prototype.accident = true;
para = toyotaCamry.accident;


document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;





