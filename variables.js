//vypis hodnot promennych
console.log("Tohle je tvoje prvni JavaScript appka");

//promenne
//datove typy umi JavaScript sam rozeznat, protoze ma dynamicky typovy system

let number = 5;
let floatNumber = 5.5;
let message = "Tesime se na vylet do Dukovan";
let isAdmin = true;

//pole je datova struktura, ktera umi ulozit vice hodnot
let fruits = ["mango","pinapple","raspberry","banana","kiwi"];
let numbers = [10,-5,0,-67,56,71,666,420,714];
let mix = [true,3.59,"chleba", 1456,"lama"];


console.log("Number: " + number);
console.log("Float number: " + floatNumber);
console.log("String: " + message);
console.log("Boolean: " + isAdmin);
console.log("Fruits: " + fruits);
console.log("Numbers: " + numbers);
console.log("Mix: " + mix);
console.log(1+5);

//nasceni hodnoty uzivatele
let x = prompt("daj mi cislo kreditky")
let y = prompt("daj mi cislo pojistence")
//vychozi cislo, ktere nacteme od uzivatele je retezec, proto musime hodnotu konvertovat na cislo
console.log(parseInt(x)+parseInt(y));