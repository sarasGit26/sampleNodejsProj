// const { TIMEOUT } = require("node:dns");
// const { promiseHooks } = require("node:v8");

// function flash(){
//     console.log("Flash will wakup and go to star labs at 7 am");//first this will run 

//     setTimeout( // third this will run
//         () =>{
//             //call back function , it will be called after 5 seconds 
//             console.log("Batman will come at 9am and collect the key from home");
//     },5000);//time out for 5 seconds

//     console.log("Flash has reached the labs and will come back after 8pm");// second this will run
// }

// flash();


// //Promise function 

// const timerFun = (ms) => { new Promise(resolve =>setTimeout(resolve,ms));}

// // wrapper function which embeds the promise inside and handle the function

// const callbackfn = () =>{
//     //once the promise funcion triggered , we get the promise function handler

//   return timerFun(5000).then( () =>{
//         console.log("Waiting is over");
//   })

// }
//  const testMyCode = async () =>{ //async await funciton for synchronous calls
//     console.log("First trigger");

//     await callbackfn();

//     console.log("Last trigger");
//  }

//  testMyCode();

//  //Call back function

 function myCallBackfn(){
    console.log("first trigger");
     setTimeout(() =>{
        console.log("waited for 5 sec");
     },5000);

     console.log("last trigger");
}

myCallBackfn();

//Promise fn

 var testFn = (ms) => new Promise(resolve => (setTimeout(resolve,ms)));

 var callbackPromise = () =>{
   return testFn(5000,() =>{
    console.log("Trigger after waiting")
   });
 }

 const fnTestpromise = async () =>{

    console.log("Trigger this first");

    await callbackPromise();

    console.log("last one");
 }


 fnTestpromise();
