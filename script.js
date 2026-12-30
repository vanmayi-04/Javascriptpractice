console.log('helloo');
var a=20
var a=10
console.log(a);
let b=60
// let b=70
b=70
console.log(b);
const c=90
console.log(c);
// var is functional scope
if (a<b){
    var add=a+10
    
}console.log(add);

function test(){
       if (a<b){
        var t=a+10  
       }  
       console.log(t);
}
test();

// let is block scope
function test(){
       if (a<b){
        let t=a+10 
        console.log(t); 
       }  
    //    console.log(t);
}
test();
console.log('printing numbers using loop');
for (let i=0;i<5;i++){
    
    console.log(i);
}

console.log('printing pattern using loop');
for (let i=0;i<5;i++){
    
    console.log('*'.repeat(i));
}

//functions-hoisting
//declaration
// function myFun(a,b){
//     return a+b
// }
// console.log(myFun(4,1))

// function myFun(a,b){
//     return a-b
// }

//expression - anonymous(function without name)
// const myFun2=function(a,b){
//     return a+b
// }
// console.log(myFun2(4,1))

//arrow function-anonymous function
// const myFun3=(a,b)=>{
//     return a+b
// }
// console.log(myFun3(4,1))

const myFun4=(a,b)=>a+b
console.log(myFun4(9,4))
const myFun5=(a,b)=>a*b
console.log(myFun5(9,4))
const myFun6=(a,b)=>a/b
console.log(myFun6(9,4))
const myFun7=(a,b)=>a-b
console.log(myFun7(9,4))
const myFun8=(a)=>'hello '+a
console.log(myFun8(8))


//arrays


// let arr=new Array()
// let arr=[]
const fruits=['apple','banana','orange']
// for (let i=0;i<fruits.length;i++){
//     console.log(fruits[i]);
// }
// for (let fruit of fruits){
//     console.log(fruit);
// }

// array methods


// fruits.push('grapes')
// console.log(fruits);
// fruits.pop()   
// fruits.pop(0)  //removes last element
// console.log(fruits);
// fruits.unshift('grapes')  //adds element at first position
// fruits.shift()  //removes first element
// console.log(fruits);   
fruits.forEach((fruit,v,index)=>{
    console.log(index,v,fruit);
})

let newFruits=fruits.map((fruit=>fruit))
console.log(newFruits);

let newFruits2=fruits.filter((fruit=>fruit.length>5))
console.log(newFruits2);

let newFruits3=[...fruits,'guava','kiwi']
console.log(newFruits3);

fruits.splice(1,1,'grapes')  //removes 1 element from index 1 and adds grapes
console.log(fruits);

// fruits.splice(1,2,'guava')  //removes 2 elements from index 1 and adds guava
// console.log(fruits);

// fruits.sort()  //sorts the array in ascending order
// console.log(fruits);



























