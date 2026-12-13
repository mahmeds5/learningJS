let x = "";
let text = "";
let para = "";

const jsMethods = {
    textoTry: "Hello world",
    moreText: "Bye World",
    space: " ",
    fullText: function () {
        return (this.textoTry + this.space + this.moreText).toUpperCase();
    }
};

text = jsMethods.fullText();




document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerText = "Pane Two: " + text;
document.getElementById("pane2").innerText = "Pane Three: " + para;





