let x;
let text;
let para;


//Create an Object
const suspect = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "Blue",
    fullName: function () { 
        return this.firstName + " " + this.lastName + " ";
    },
    statement: "Aw Man",
    searchResults: {
        wasSearched: false,  
        rightPocket: "Phone",
        leftPocket: "Wallet",
        backPocket: "Gift Card",
        elsewhere: "None",
        officersSearching: {
            officerOne: {
                name: "Deputy Don",
                department: "FSP",
            },
            officerTwo: "Deputy Bob",
        },
        totalFindings: function () {
            if (this.wasSearched) return this.rightPocket + ", " + this.leftPocket + ", " + this.backPocket  + ", " + this.elsewhere; 
            return "Subject Not Searched.";
        }
    }
}

//Create another Object
// eslint-disable-next-line no-unused-vars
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



text = suspect.fullName() + " was arrested by " + captain.fullName() + " who has a rank of " + captain.rank() + ". " + suspect.firstName + ' made the following statement: "' + suspect.statement + '."';
captain.years = 10;
captain.hobby = "football";
delete captain.hobby; 

x = suspect.searchResults.officersSearching.officerOne.name;
para = suspect.searchResults.totalFindings();



document.getElementById("pane").innerHTML = "Pane One: " + x;
document.getElementById("pane1").innerText = "Pane Two: " + suspect.fullName();
document.getElementById("pane2").innerText = "Pane Three: " + para;





