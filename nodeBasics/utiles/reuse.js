module.exports = {
myEmployees: function(array){
 console.log(array.length);
},
addNumbers: function(P1,P2){
 console.log(P1 +P2);
},
printArray: function(array){
    for(let i = 0;i < array.length; i++){
        const num = array[i];
        console.log(num);
    }
}
}