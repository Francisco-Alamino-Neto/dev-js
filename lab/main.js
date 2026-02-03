let fullName = "Cleo de Jesus";
console.log(fullName.split(" "))

let arrayString = fullName.split(" ");
console.table(arrayString);

let arrayCount = arrayString.length;
console.log(arrayCount);

let name = arrayString[0]
let lastName = arrayString[arrayCount - 1]

function Welcome() {
    console.log("Hello World! Dentro da função");
}

Welcome()

function WelcomeComParams(name) {
    console.log(`Olá, ${name}`);
}
WelcomeComParams("Chocolate")

function Welcome2(fullName) {
    let arrayString = fullName.split(" ")
    let firstName = arrayString[0]
    let lastName = arrayString[arrayString.length - 1]
    
    console.table(`Olá, ${firstName} ${lastName}`);
}
Welcome2("Cleo Santos de Jesus Silva Machado")
Welcome2("Lucas Espirito Santo")