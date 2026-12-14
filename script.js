let x = "";
let text = "";
let para = "";


function Car (body, color, hp, isRented){
    this.body = body;
    this.color = color;
    this.horsepower = hp;
    this.isRented = isRented;
    this.exists = true; 
    this.returnInfo = function(){
        return this.color + " " + this.body;
    }

}

const toyotaCamry = new Car("sedan", "green", 200, false);
const hondaCRV = new Car("SUV", "Glacier", 160, false);
const fordFreestar = new Car("Van", "White", 193, true);

{
    let test = 0;
}

text = toyotaCamry.exists;
toyotaCamry.exists = false;
Car.prototype.accident;
para = toyotaCamry.accident;
x = toyotaCamry.returnInfo();


document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;





