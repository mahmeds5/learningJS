let x = "";
let text = "";
let para = "";

// eslint-disable-next-line no-unused-vars
const user = {
    firstName: "Jhon",
    lastName: "Doe",
    addy: "1234 JavaScript Lane",
    phone: "123 456 789",
    yearsWithService: 3
};

text = JSON.stringify(user);




document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerHTML = "Pane Two: " + text;
document.getElementById("pane2").innerHTML = "Pane Three: " + para;





