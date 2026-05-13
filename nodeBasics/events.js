// const event = require("events");

// const utiles = require("util");

// var saras = new event.EventEmitter();

// saras.on("click",function(){
//     console.log("Event is triggered");
// })
// saras.on("Click", () =>{
//     console.log("event is triggered");
// })

// saras.emit("click");
// saras.emit("Click");


// var batman =  function(name){  // created a new class named batman
//  this.name = name;
// }
// utiles.inherits(batman,event.EventEmitter); // using Util 

// var oJoker = new batman("joker"); //objects
// var oLex = new batman("lex");// objects
 
// var aHeroes = [oJoker, oLex];

// aHeroes.forEach(element => {
//    element.on("fly",(length) =>{
//         console.log(element.name + " is flying " + length + " KM.");
//    });
// });

// oJoker.emit("fly", 6);
// oLex.emit("fly",55);

//practice 

const event =  require("events");

const utiles = require("util");
const { startupSnapshot } = require("v8");

var testEventfn = new event.EventEmitter();

testEventfn.on("click",() =>{
    console.log("first trigger");
});

testEventfn.emit("click");

//creating class
//  const myClass = (name) =>{
//     this.name = name;
//  }
 const myClass  = function(name){
    this.name = name
 }

utiles.inherits(myClass, event.EventEmitter);//inheriting event properties/capabilities to myclass

// const aFlash = () =>{
//     console.log("fastest");
// }
// const aArrow = () =>{
//     console.log("Arrow is pointy");
// }
const aFlash = new myClass("flash");
const aArrow = new myClass("Arrow");
const aBat = new myClass("Batman");

const aDC = [aFlash,aArrow,aBat];

aDC.forEach(element =>{
    element.on("speed",(character) =>{
        console.log(element.name + " is a Justice league member and he is the " + character + " one.");
    });
});

aFlash.emit("speed","Fastest");
aArrow.emit("speed","Brutal");
aBat.emit("speed", "smart");